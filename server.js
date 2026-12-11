const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");
const { execFileSync } = require("child_process");

const ROOT_DIR = __dirname;
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const PORT = Number(process.env.PORT) || 3000;
const VALID_OPS = new Set([
  "union",
  "intersection",
  "difference",
  "complement",
  "membership",
  "compare",
]);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
};

function resolveEngineBinary() {
  const prebuilt = path.join(
    ROOT_DIR,
    process.platform === "win32" ? "engine.exe" : "engine"
  );
  if (fs.existsSync(prebuilt)) {
    return prebuilt;
  }

  const outBin = path.join(
    os.tmpdir(),
    process.platform === "win32" ? "cs104-set-engine.exe" : "cs104-set-engine"
  );
  const srcTime = Math.max(
    fs.statSync(path.join(ROOT_DIR, "engine.cpp")).mtimeMs,
    fs.statSync(path.join(ROOT_DIR, "set_operations.h")).mtimeMs
  );

  if (!fs.existsSync(outBin) || fs.statSync(outBin).mtimeMs < srcTime) {
    execFileSync(
      "g++",
      ["-std=c++17", "-O2", "engine.cpp", "-o", outBin],
      { cwd: ROOT_DIR, stdio: "pipe" }
    );
  }

  return outBin;
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
}

function validateIntList(arr, label) {
  if (!Array.isArray(arr)) {
    throw new Error(`${label} must be an array of integers.`);
  }
  if (arr.length > 50) {
    throw new Error(`${label} supports up to 50 elements.`);
  }
  return arr.map((val) => {
    if (typeof val !== "number" || !Number.isInteger(val) || val < -1000000 || val > 1000000) {
      throw new Error(`${label} must contain integers between -1,000,000 and 1,000,000.`);
    }
    return val;
  });
}

function readRequestJson(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    let size = 0;

    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > 32 * 1024) {
        reject(new Error("Request body too large."));
        req.destroy();
        return;
      }
      body += chunk.toString("utf8");
    });

    req.on("end", () => {
      try {
        resolve(JSON.parse(body || "{}"));
      } catch {
        reject(new Error("Invalid JSON body."));
      }
    });

    req.on("error", () => reject(new Error("Failed to read request.")));
  });
}

function runCppEngine(payload) {
  const op = String(payload.op || "");
  if (!VALID_OPS.has(op)) {
    throw new Error("Unsupported operation.");
  }

  const setA = validateIntList(payload.setA, "Set A");
  const setB = validateIntList(payload.setB, "Set B");

  const lines = [
    op,
    `${setA.length} ${setA.join(" ")}`.trim(),
    `${setB.length} ${setB.join(" ")}`.trim(),
  ];

  if (op === "complement") {
    const setU = validateIntList(payload.setU, "Universal Set U");
    lines.push(`${setU.length} ${setU.join(" ")}`.trim());
  } else if (op === "membership") {
    const x = payload.x;
    if (typeof x !== "number" || !Number.isInteger(x) || x < -1000000 || x > 1000000) {
      throw new Error("Element x must be an integer between -1,000,000 and 1,000,000.");
    }
    lines.push(String(x));
  }

  const binPath = resolveEngineBinary();
  const stdout = execFileSync(binPath, [], {
    input: lines.join("\n") + "\n",
    encoding: "utf8",
    timeout: 5000,
  });

  return JSON.parse(stdout);
}

function serveStatic(req, res) {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  const relPath = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  const filePath = path.resolve(PUBLIC_DIR, relPath);

  if (!filePath.startsWith(PUBLIC_DIR + path.sep) && filePath !== path.join(PUBLIC_DIR, "index.html")) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  if (req.method === "GET" && urlPath === "/api/health") {
    sendJson(res, 200, { ok: true, engine: "cpp" });
    return;
  }

  if (req.method === "POST" && urlPath === "/api/compute") {
    try {
      const payload = await readRequestJson(req);
      const result = runCppEngine(payload);
      sendJson(res, 200, result);
    } catch (err) {
      sendJson(res, 400, { error: err.message || "Computation failed." });
    }
    return;
  }

  if (req.method === "GET" || req.method === "HEAD") {
    serveStatic(req, res);
    return;
  }

  res.writeHead(405);
  res.end("Method Not Allowed");
});

process.on("SIGTERM", () => {
  server.close(() => process.exit(0));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`CS104 Set Operations server running at http://localhost:${PORT}`);
});
