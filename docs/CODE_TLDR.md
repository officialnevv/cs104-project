# Code Architecture TL;DR — CS104 Set Operations Project

This document walks through the complete codebase of the **Set Operations Calculator & Visualizer**, from the pure C++17 Set Theory header to the Node.js auto-compile bridge and Dockerized Vercel deployment.

---

## 1. Architecture at a Glance

```text
Browser (public/index.html + style.css)
   │  POST /api/compute  { op, setA, setB, setU, x }
   ▼
Node.js Server (server.js)
   │  Auto-compiles engine.cpp once via g++ (locally) or uses Dockerfile binary (Vercel)
   │  execFileSync(engineBin)  ── stdin: op + cardinalities + integer elements
   ▼
C++ Web Wrapper (engine.cpp)
   │  #include "set_operations.h"
   ▼
Pure C++17 Set Theory Core (set_operations.h — 8 syllabus functions, zero console clutter)
```

---

## 2. File-by-File Breakdown

### [`set_operations.h`](../set_operations.h) — Pure C++17 Set Theory Library (8 Functions)

No `<set>`, `<algorithm>`, or console I/O clutter lives inside the header; every Discrete Structures rule is explicit:

1. `contains(vector<int>& s, int value)` — Linear membership check ($x \in S$). Passed by reference (`&`) to avoid copying vectors on every call, with early `return true` on match.
2. `setUnion(vector<int>& a, vector<int>& b)` — Initializes `result = a`, then appends each `num` from `b` not already in `result`.
3. `setIntersection(vector<int>& a, vector<int>& b)` — Keeps every `num` in `a` that satisfies `contains(b, num)`.
4. `setDifference(vector<int>& a, vector<int>& b)` — Keeps every `num` in `a` where `!contains(b, num)`.
5. `setComplement(vector<int>& u, vector<int>& s)` — Computes $U - S$ cleanly by delegating directly to `setDifference(u, s)`.
6. `isSubset(vector<int>& a, vector<int>& b)` — Returns `false` immediately if any `num` in `a` is missing from `b`; otherwise `true`.
7. `areEqual(vector<int>& a, vector<int>& b)` — Order-independent equality using short-circuit evaluation: `a.size() == b.size() && isSubset(a, b)`. (Valid because sets contain distinct elements.)
8. `isProperSubset(vector<int>& a, vector<int>& b)` — Strict subset check: `a.size() < b.size() && isSubset(a, b)`.

---

### [`engine.cpp`](../engine.cpp) — C++ JSON Engine Wrapper

- `readUnique(int n)` reads `n` integers from `stdin` and removes any duplicate using `!contains(s, num)` before calling the set operations.
- `printJsonArray(vector<int>& s)` formats result vectors as JSON arrays.
- `main()` reads the requested operation (`union`, `intersection`, `difference`, `complement`, `membership`, `compare`), invokes the matching functions in `set_operations.h`, and prints a JSON payload containing both operation results and `"venn": { "onlyA", "both", "onlyB" }` (plus `"outside"` for `complement`).

---

### [`server.js`](../server.js) — Zero-Dependency Node.js Bridge

- Serves static assets from [`public/`](../public/) (`index.html`, `style.css`, `fonts/`).
- Exposes `GET /api/health` and `POST /api/compute`.
- `resolveEngineBinary()` uses a prebuilt `./engine` binary when running inside the Docker container on Vercel, or automatically compiles `engine.cpp` into the system temp folder via `g++ -std=c++17 -O2` when you run `node server.js` locally.
- Validates that incoming arrays contain safe integers (`<= 50` items, `[-1,000,000, 1,000,000]`) and executes the C++ binary via `execFileSync`.

---

### [`Dockerfile.vercel`](../Dockerfile.vercel) — Container Deployment Recipe

- Based on `node:22-alpine`.
- Installs `g++`, compiles `engine.cpp` with `-std=c++17 -O2 -o engine`, and starts `node server.js` on port `80` in Vercel's container runtime.

---

### [`public/index.html`](../public/index.html) & [`public/style.css`](../public/style.css) — Retro Pixel Frontend

- **Theme**: Dark graphite cards (`#2b2d31`) with **Phosphor Yellow (`#f5e642`)** accents, `Pixel Operator` crisp bitmap fonts, hard `3px` pixel borders, and custom 16×16 SVG robot mascot **Set**.
- **4-Step Guided Flow**:
  1. **Step 1**: Enter integers for Set A & Set B (live deduplication + `|A|` / `|B|` badges + quick **Section 6 Example** preset).
  2. **Step 2**: Choose an operation (Union, Intersection, Difference, Complement, Membership, Compare).
  3. **Step 3** *(shown only when Complement or Membership is chosen)*: Enter Universal Set `U` (`|U|`) or element `x`.
  4. **Step 4**: Displays C++ Engine Output beside an interactive **SVG Venn Diagram** shading active regions in Phosphor Yellow.
