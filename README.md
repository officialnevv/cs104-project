<div align="center">

<table>
  <tr>
    <td align="center" valign="middle">
      <img src="docs/assets/hue_ai_logo.png" alt="Faculty of Artificial Intelligence — Horus University" width="110" />
    </td>
    <td align="center" valign="middle">
      <h3>HORUS UNIVERSITY – EGYPT (HUE)</h3>
      <strong>Faculty of Artificial Intelligence</strong><br/>
      Course: <code>CS104 – Discrete Structure</code> · Academic Year: <code>2026 / 2027</code>
    </td>
    <td align="center" valign="middle">
      <img src="docs/assets/hue_logo.png" alt="Horus University – Egypt" width="145" />
    </td>
  </tr>
</table>

# Set Operations Calculator & Visualizer

**A minimal, human-readable C++17 Set Theory Engine paired with a Phosphor Yellow retro pixel web visualizer deployed live on Vercel.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-cs104--project.vercel.app-f5e642?style=for-the-badge&logo=vercel&logoColor=0f1012&labelColor=2b2d31)](https://cs104-project.vercel.app)

| Student Name | Student ID | Submission Type | Live Deployment |
| :--- | :--- | :--- | :--- |
| **Mohamed Islam Amin Eltranesy** | `8261771` | Solo Project | [cs104-project.vercel.app](https://cs104-project.vercel.app) |

</div>

---

## Project Overview & Problem Solved

Sets are the foundation of Discrete Structures (Kenneth H. Rosen, *Discrete Mathematics and Its Applications*, 8th Ed., Chapter 2 & **HUE Section 6**). Manually comparing collections of discrete IDs, course rosters, or tags often leads to duplicate entries, swapped difference directions ($A - B$ vs. $B - A$), or confusing equal sets ($A = B$) with proper subsets ($A \subset B$).

This project implements every Section 6 set operation from scratch in plain C++ (`std::vector<int>`, without black-box `std::set` helpers) inside [`set_operations.h`](set_operations.h), and exposes that compiled C++ engine through a lightweight Node.js bridge ([`server.js`](server.js)) + retro pixel web UI ([`public/index.html`](public/index.html)) that runs seamlessly both **locally** (`node server.js`) and **live on Vercel** via [`Dockerfile.vercel`](Dockerfile.vercel).

---

## Section 6 Discrete Structure Concepts Implemented

Every operation in [`set_operations.h`](set_operations.h) corresponds directly to a slide in **HUE Section 6**:

| Section 6 Slide | Concept | Mathematical Definition | C++ Implementation |
| :--- | :--- | :--- | :--- |
| Slide 2 & 3 | **Membership & Distinctness** | $x \in S$ or $x \notin S$; duplicates ignored | `contains(s, value)` & `readUnique(n)` |
| Slide 5 | **Cardinality** | $\lvert A \rvert = \text{count of distinct elements in } A$ | `s.size()` after deduplication |
| Slide 7 | **Union** | $A \cup B = \{ x \mid x \in A \lor x \in B \}$ | `setUnion(a, b)` |
| Slide 8 | **Intersection** | $A \cap B = \{ x \mid x \in A \land x \in B \}$ | `setIntersection(a, b)` |
| Slide 9 | **Difference** | $A - B = \{ x \mid x \in A \land x \notin B \}$ | `setDifference(a, b)` |
| Slide 10 | **Complement** | $A' = U - A = \{ x \in U \mid x \notin A \}$ | `setComplement(u, s)` |
| Slide 4 | **Subset** | $A \subseteq B \iff \forall x (x \in A \rightarrow x \in B)$ | `isSubset(a, b)` |
| Slide 3 | **Equal Sets** | $A = B \iff \lvert A \rvert = \lvert B \rvert \land A \subseteq B$ | `areEqual(a, b)` |
| Slide 4 | **Proper Subset** | $A \subset B \iff \lvert A \rvert < \lvert B \rvert \land A \subseteq B$ | `isProperSubset(a, b)` |

### Core Set Identities Enforced in C++

```math
A \cup B = \{ x \mid x \in A \lor x \in B \}, \qquad A \cap B = \{ x \mid x \in A \land x \in B \}
```

```math
A - B = \{ x \mid x \in A \land x \notin B \}, \qquad A' = U - A = \text{setDifference}(U, A)
```

```math
A = B \iff (\lvert A \rvert = \lvert B \rvert) \land (A \subseteq B), \qquad A \subset B \iff (\lvert A \rvert < \lvert B \rvert) \land (A \subseteq B)
```

---

## Screenshots (Live Vercel Deployment)

<div align="center">

| Step 1: Set Input & Live Deduplication | Live C++ Union Result + Venn Diagram |
| :---: | :---: |
| <img src="docs/assets/web_step1_sets.png" alt="Web UI Step 1 screenshot" width="430" /> | <img src="docs/assets/web_result_union.png" alt="Web Union Result screenshot" width="430" /> |

| Live C++ Complement ($A', B'$) with Universal Set $U$ | Subset, Proper Subset & Equality ($A=\{1,3\}, B=\{1..4\}$) |
| :---: | :---: |
| <img src="docs/assets/web_result_complement.png" alt="Web Complement Result screenshot" width="430" /> | <img src="docs/assets/web_result_compare.png" alt="Web Compare Result screenshot" width="430" /> |

</div>

---

## Project Structure & Deliverables

```text
cs104-project/
├── set_operations.h                         # Pure C++17 Set Theory library (8 syllabus functions)
├── engine.cpp                               # C++ JSON engine wrapper for the web backend
├── server.js                                # Zero-dependency Node.js server (auto-compiles engine.cpp locally)
├── Dockerfile.vercel                        # Vercel container build: Node 22 + g++ compiling engine.cpp
├── public/
│   ├── index.html                           # 4-step retro pixel interface + mascot "Set" + SVG Venn visualizer
│   ├── style.css                            # Phosphor Yellow (#f5e642) & dark graphite pixel theme
│   └── fonts/                               # Self-hosted Pixel Operator WOFF2 fonts
└── docs/
    ├── CS104_Discrete_Structures_Report.pdf # Print-ready formal academic report
    ├── Set Operations Engine Deep Dive.pptx # 10-slide presentation deck (embedded fonts)
    ├── Set Operations Engine Deep Dive.pdf  # 1:1 vector PDF copy of the slide deck
    ├── Presentation_Script.md               # Egyptian Arabic + English solo oral defense script & Q&A
    ├── CODE_TLDR.md                         # Complete code & architecture walkthrough
    └── assets/                              # Live deployment screenshots & HUE branding
```

### Quick Documentation Links

- [Formal Project Report (PDF)](docs/CS104_Discrete_Structures_Report.pdf)
- [Presentation Slides (PowerPoint PPTX)](docs/Set%20Operations%20Engine%20Deep%20Dive.pptx) · [Presentation Slides (PDF)](docs/Set%20Operations%20Engine%20Deep%20Dive.pdf)
- [Oral Defense Script & Q&A Guide](docs/Presentation_Script.md)
- [Code Architecture TL;DR](docs/CODE_TLDR.md)

---

## How to Run Locally

Make sure `g++` (C++17) and Node.js are installed, then run the app in a single command (`server.js` automatically compiles `engine.cpp` on startup if needed):

```powershell
node server.js
```

Then open [http://localhost:3000](http://localhost:3000) in your browser, or use the live cloud deployment at [https://cs104-project.vercel.app](https://cs104-project.vercel.app).
