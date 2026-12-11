<p align="center">
  <img src="docs/assets/hue_logo.png" alt="Horus University - Egypt" height="70" />
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
  <img src="docs/assets/hue_ai_logo.png" alt="Faculty of Artificial Intelligence" height="75" />
</p>

<h2 align="center">HORUS UNIVERSITY - EGYPT (HUE)</h2>
<h3 align="center">Faculty of Artificial Intelligence &middot; Course: CS104 - Discrete Structure</h3>

<h1 align="center">Set Operations Calculator</h1>
<p align="center">
  <em>Practical Application of Set Theory in C++ with Venn Diagrams</em>
</p>

<p align="center">
  <a href="https://cs104-project.vercel.app">Live Demo</a> &middot;
  <a href="docs/CS104_Discrete_Structures_Report.pdf">PDF Report</a> &middot;
  <a href="docs/Set%20Operations%20Engine%20Deep%20Dive.pdf">Presentation Slides (PDF)</a> &middot;
  <a href="docs/Set%20Operations%20Engine%20Deep%20Dive.pptx">Presentation Deck (PPTX)</a> &middot;
  <a href="docs/Presentation_Script.md">Presentation Script (AR)</a>
</p>

<div align="center">

| Student Name | Student ID | Supervising Professor | Academic Year |
| :---: | :---: | :---: | :---: |
| **Mohamed Islam Amin Eltranesy** | `8261771` | **Dr. Shahenda Salah Sarhan** | **2026 / 2027** |

</div>

<p align="center"><em>Submitted in partial fulfillment of the practical coursework requirements for <strong>CS104 (Discrete Structure)</strong>.</em></p>

---

## 1. Introduction & Project Idea

In Discrete Mathematics (Kenneth H. Rosen, *Discrete Mathematics and Its Applications*, 8th Ed., Chapter 2 & **HUE Section 6**), a **set** is an unordered collection of distinct elements. A set is defined by membership ($x \in A$ or $x \notin A$), ignores duplicates ($\{1, 2, 2, 3\} = \{1, 2, 3\}$), ignores order ($\{1, 2\} = \{2, 1\}$), and has cardinality $\lvert A \rvert$ equal to its number of distinct elements.

When working with sets by hand, common mistakes include keeping repeated elements, mixing up $A - B$ with $B - A$, or confusing equal sets ($A = B$) with proper subsets ($A \subset B$). This project implements all **HUE Section 6** set operations directly in C++ (`std::vector<int>`) without using `std::set`, and displays the results with interactive Venn diagrams.

### Project Objectives

- Apply CS104 Set Theory (Membership, Cardinality, Union, Intersection, Difference, Complement, Subset, Equal Sets, and Proper Subset) in code.
- Write all operations directly using `std::vector<int>` so every step is easy to follow.
- Automatically remove duplicates, calculate exact cardinalities ($\lvert A \rvert$, $\lvert B \rvert$, $\lvert U \rvert$), and compare sets without depending on order.
- Display each result clearly with a matching Venn diagram.

---

## 2. Program Flow & Structure

```text
+------------------------+      +------------------------+      +------------------------+
|      1. Set Input      | ---> |   2. Set Operations    | ---> |    3. Venn Output      |
| Enter Set A & Set B    |      | set_operations.h       |      | C++ result & size      |
| Remove duplicates      |      | Union, Intersection,   |      | Subset & eq verdicts   |
| Compute |A| and |B|    |      | Difference, Complement |      | Shaded Venn diagram    |
+------------------------+      +------------------------+      +------------------------+
```

| File | Role |
| :--- | :--- |
| [`set_operations.h`](set_operations.h) | Core C++ set functions (`contains`, `setUnion`, `setIntersection`, `setDifference`, `setComplement`, `isSubset`, `areEqual`, `isProperSubset`). |
| [`engine.cpp`](engine.cpp) & [`server.js`](server.js) | Runs the C++ functions on user input and sends the results to the web page. |
| [`public/index.html`](public/index.html) & [`style.css`](public/style.css) | Simple web interface for entering sets, choosing operations, and viewing Venn diagrams. |
| [`docs/`](docs) | Project [PDF Report](docs/CS104_Discrete_Structures_Report.pdf), [Presentation Slides (PDF)](docs/Set%20Operations%20Engine%20Deep%20Dive.pdf), [Presentation Deck (PPTX)](docs/Set%20Operations%20Engine%20Deep%20Dive.pptx), [Presentation Script (AR)](docs/Presentation_Script.md), and screenshots. |

---

## 3. Mathematical Definitions & Core C++ Code

### 3.1 Membership & Duplicate Removal (`contains` & `readUnique`)

Per **Section 6 (Slides 2–3 & 5)**, $x \in S$ is true if $x$ appears in $S$, duplicates are ignored, and $\lvert S \rvert$ is the count of distinct elements.

```math
x \in S \iff \exists\, i \;\text{such that}\; S[i] = x, \qquad \lvert S \rvert = \text{count of distinct elements in } S
```

```cpp
// set_operations.h
bool contains(vector<int>& s, int value) {
    for (int num : s) {
        if (num == value) {
            return true;
        }
    }
    return false;
}

// engine.cpp
vector<int> readUnique(int n) {
    vector<int> s;
    for (int i = 0; i < n; i++) {
        int num;
        if (!(cin >> num)) {
            break;
        }
        if (!contains(s, num)) {
            s.push_back(num);
        }
    }
    return s;
}
```

| Step (`i`) | Input `num` | `contains(s, num)` | Action | Stored Set `s` |
| :---: | :---: | :---: | :--- | :--- |
| `0` | `1` | `false` | Add `1` | `{1}` |
| `1` | `2` | `false` | Add `2` | `{1, 2}` |
| `2` | `2` | `true` | Skip duplicate | `{1, 2}` |
| `3` | `3` | `false` | Add `3` | `{1, 2, 3}` |
| `4` | `4` | `false` | Add `4` | `{1, 2, 3, 4}` ($\lvert A \rvert = 4$) |

---

### 3.2 Set Union (`setUnion`)

The **union** $A \cup B$ (**Slide 7**) contains elements in $A$, in $B$, or in both. `setUnion()` starts with $A$ and adds only elements of $B$ that are not already included.

```math
A \cup B = \{ x \mid x \in A \lor x \in B \}
```

```cpp
vector<int> setUnion(vector<int>& a, vector<int>& b) {
    vector<int> result = a;
    for (int num : b) {
        if (!contains(result, num)) {
            result.push_back(num);
        }
    }
    return result;
}
```

| Stage | Element from `B` | Already in `result`? | Current `result` |
| :--- | :---: | :---: | :--- |
| Start with `A` | &mdash; | &mdash; | `{1, 2, 3, 4}` |
| Scan `3, 4` | `3, 4` | Yes (skip) | `{1, 2, 3, 4}` |
| Scan `5` | `5` | No (add) | `{1, 2, 3, 4, 5}` ($\lvert A \cup B \rvert = 5$) |

---

### 3.3 Set Intersection & Disjointness (`setIntersection`)

The **intersection** $A \cap B$ (**Slide 8**) keeps elements found in both $A$ and $B$. If $A \cap B = \emptyset$, the sets are **disjoint**.

```math
A \cap B = \{ x \mid x \in A \land x \in B \}, \qquad A \;\text{and}\; B \;\text{are disjoint} \iff A \cap B = \emptyset
```

```cpp
vector<int> setIntersection(vector<int>& a, vector<int>& b) {
    vector<int> result;
    for (int num : a) {
        if (contains(b, num)) {
            result.push_back(num);
        }
    }
    return result;
}
```

| Element from `A` | In `B = {3, 4, 5}`? | Action | Current `result` |
| :---: | :---: | :--- | :--- |
| `1, 2` | `false` | Skip | `{}` |
| `3, 4` | `true` | Add | `{3, 4}` ($\lvert A \cap B \rvert = 2$) |

---

### 3.4 Set Difference & Complement (`setDifference` & `setComplement`)

The **difference** $A - B$ (**Slide 9**) keeps elements in $A$ that are not in $B$ ($A - B \neq B - A$). The **complement** $A'$ (**Slide 10**) is $U - A$, so `setComplement(u, s)` directly calls `setDifference(u, s)`.

```math
A - B = \{ x \mid x \in A \land x \notin B \}, \qquad A' = U - A = \{ x \in U \mid x \notin A \}
```

```cpp
vector<int> setDifference(vector<int>& a, vector<int>& b) {
    vector<int> result;
    for (int num : a) {
        if (!contains(b, num)) {
            result.push_back(num);
        }
    }
    return result;
}

vector<int> setComplement(vector<int>& u, vector<int>& s) {
    return setDifference(u, s);
}
```

| Expression | Meaning ($U=\{1..6\}, A=\{1..4\}, B=\{3,4,5\}$) | Result |
| :--- | :--- | :--- |
| $A - B$ | In $A$ and not in $B$ | `{1, 2}` |
| $B - A$ | In $B$ and not in $A$ | `{5}` |
| $A' = U - A$ | In $U$ and not in $A$ | `{5, 6}` |
| $B' = U - B$ | In $U$ and not in $B$ | `{1, 2, 6}` |

---

### 3.5 Subset, Equal Sets & Proper Subset (`isSubset`, `areEqual` & `isProperSubset`)

Standard C++ `a == b` checks element order (`{1, 2} == {2, 1}` is `false`), so sets must be compared by membership (**Slides 3–4**). Since elements are distinct, `areEqual` checks $\lvert A \rvert = \lvert B \rvert$ and $A \subseteq B$, while `isProperSubset` checks $\lvert A \rvert < \lvert B \rvert$ and $A \subseteq B$.

```math
A \subseteq B \iff \forall x \,(x \in A \rightarrow x \in B), \qquad A = B \iff (\lvert A \rvert = \lvert B \rvert) \land (A \subseteq B), \qquad A \subset B \iff (\lvert A \rvert < \lvert B \rvert) \land (A \subseteq B)
```

```cpp
bool isSubset(vector<int>& a, vector<int>& b) {
    for (int num : a) {
        if (!contains(b, num)) {
            return false;
        }
    }
    return true;
}

bool areEqual(vector<int>& a, vector<int>& b) {
    return a.size() == b.size() && isSubset(a, b);
}

bool isProperSubset(vector<int>& a, vector<int>& b) {
    return a.size() < b.size() && isSubset(a, b);
}
```

| Set $A$ | Set $B$ | $A \subseteq B$ | $A \subset B$ | $A = B$ | Reason |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `{1, 3}` | `{1, 2, 3, 4}` | **Yes** | **Yes** | **No** | All of $A$ is in $B$ and $\lvert A \rvert < \lvert B \rvert$ |
| `{2, 1}` | `{1, 2}` | **Yes** | **No** | **Yes** | Same distinct elements in different order |
| `{1, 2, 3, 4}` | `{3, 4, 5}` | **No** | **No** | **No** | `1` and `2` are not in $B$ |

---

## 4. Venn Diagram Regions Using Set Operations

Every Venn diagram is split into four separate regions using the same functions from `set_operations.h`:

```math
\text{Only } A = A - B, \qquad \text{Both} = A \cap B, \qquad \text{Only } B = B - A, \qquad \text{Outside } (U) = U - (A \cup B)
```

```cpp
vector<int> diffAB  = setDifference(A, B);               // In A only
vector<int> inter   = setIntersection(A, B);             // In A ∩ B
vector<int> diffBA  = setDifference(B, A);               // In B only
vector<int> outside = setDifference(U, setUnion(A, B));  // Outside A ∪ B (in U)
```

| Venn Region | Set Formula | Section 6 Result ($A=\{1..4\}, B=\{3,4,5\}, U=\{1..6\}$) |
| :--- | :--- | :--- |
| In $A$ only | $A - B$ | `{1, 2}` |
| Shared ($A \cap B$) | $A \cap B$ | `{3, 4}` |
| In $B$ only | $B - A$ | `{5}` |
| Outside both (in $U$) | $U - (A \cup B)$ | `{6}` |

---

## 5. Screenshots & Results (HUE Section 6 Examples)

Tested using the exact examples from **HUE Section 6** ($A = \{1, 2, 3, 4\}$, $B = \{3, 4, 5\}$, $U = \{1, 2, 3, 4, 5, 6\}$, and $A = \{1, 3\}$, $B = \{1, 2, 3, 4\}$):

<table>
  <tr>
    <th align="center">Step 1: Set Input &amp; Cardinality</th>
    <th align="center">Union Output &amp; Venn Diagram</th>
  </tr>
  <tr>
    <td align="center"><img src="docs/assets/web_step1_sets.png" alt="Step 1 set input and cardinality preview" width="380" /></td>
    <td align="center"><img src="docs/assets/web_result_union.png" alt="Union result and shaded Venn diagram" width="380" /></td>
  </tr>
</table>
<p align="center"><strong>Figure 1:</strong> Set entry (<code>|A| = 4</code>, <code>|B| = 3</code>) and Union result <code>A &cup; B = {1, 2, 3, 4, 5}</code>.</p>

<table>
  <tr>
    <th align="center">Complement with Universal Set U</th>
    <th align="center">Subset, Proper Subset &amp; Equality Check</th>
  </tr>
  <tr>
    <td align="center"><img src="docs/assets/web_result_complement.png" alt="Complement result with Universal Set U" width="380" /></td>
    <td align="center"><img src="docs/assets/web_result_compare.png" alt="Compare Sets verification" width="380" /></td>
  </tr>
</table>
<p align="center"><strong>Figure 2:</strong> Complement result (<code>A' = {5, 6}</code>, <code>B' = {1, 2, 6}</code>) and comparison verifying <code>A &sube; B</code>, <code>A &sub; B</code>, and <code>A &ne; B</code>.</p>

### Observations

- **Duplicate Removal:** Repeated integers are skipped automatically so $\lvert A \rvert$ and $\lvert B \rvert$ are always exact.
- **Union:** Shared values `{3, 4}` appear once in $A \cup B = \{1, 2, 3, 4, 5\}$.
- **Complement:** Entering $U = \{1, 2, 3, 4, 5, 6\}$ computes $A' = \{5, 6\}$ and $B' = \{1, 2, 6\}$ and highlights `6` outside $A \cup B$.
- **Subset vs. Proper Subset:** Comparing $A = \{1, 3\}$ and $B = \{1, 2, 3, 4\}$ confirms $A \subset B$ and $A \neq B$.

---

## 6. Conclusion

Writing all set operations directly in C++ makes every CS104 Section 6 rule—membership, distinctness, cardinality, union, intersection, difference, complement, and subset comparisons—clear and easy to follow, while Venn diagrams help verify each output visually.

---

## Running Locally

Make sure `g++` and Node.js are installed, then run:

```powershell
node server.js
```

Open `http://localhost:3000` in your browser, or use the live app at [https://cs104-project.vercel.app](https://cs104-project.vercel.app).
