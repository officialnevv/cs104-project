# CS104 Oral Defense Script — Solo Presentation

- **Course:** CS104 – Discrete Structure (Horus University – Egypt, Faculty of Artificial Intelligence)
- **Supervising Professor:** Dr. Shahenda Salah Sarhan
- **Project:** Set Operations Calculator (`https://cs104-project.vercel.app`)
- **Presenter:** **Mohamed Islam Amin Eltranesy** · **ID:** `8261771` *(Solo Project)*
- **Target Duration:** ~4 minutes + Live Demo & Q&A

> **Delivery Tip:** Speak naturally in Egyptian Arabic with clear English technical terms. Explain what each function checks logically instead of reading brackets or symbols aloud.

---

## Slide 1 — Cover (~20 sec)

"السلام عليكم يا دكتور شاهندة. أنا **محمد إسلام أمين الترينيسي**، الكود بتاعي **8261771**، والنهاردة هعرض مشروع مادة **Discrete Structure** بعنوان **Set Operations Calculator**.

المشروع بيطبق كل مفاهيم الـ **Sets** في **Section 6** باستخدام الـ **C++**، ومعاه عرض بصري بالـ **Venn Diagram** لكل عملية."

---

## Slide 2 — Program Flow & Section 6 Scope (~30 sec)

"البرنامج بيمشي في 3 خطوات بسيطة:
1. بناخد عناصر **Set A** و **Set B** ونشيل أي تكرار.
2. نحسب العملية من 8 دوال مكتوبة بإيدي في **set_operations.h**.
3. نعرض النتيجة ومعاها الـ **Venn Diagram** متظلل حسب المنطقة المطلوبة.

وبكده بنغطي **100%** من **Section 6**: من أول الـ **Membership** و **Cardinality** لحد **Union**، **Intersection**، **Difference**، **Complement**، **Subset**، **Equal Sets**، و **Proper Subset**."

---

## Slide 3 — Membership & Duplicate Removal (~30 sec)

"أساس الكود كله هو دالة **contains**. الدالة بتلف على العناصر بـ **pass by reference** علشان متاخدش نسخة في الذاكرة، وأول ما تلاقي العنصر ترجع **true**.

وفي **readUnique** بنستخدم **contains** علشان نمنع التكرار وقت الإدخال؛ فلو دخلنا `1, 2, 2, 3, 4` بتخزن `{1, 2, 3, 4}` بس، وتبقى الـ **Cardinality** بـ **4**."

---

## Slide 4 — Core Module (`set_operations.h`) (~10 sec)

"كل دوال المجموعات موجودة في ملف **set_operations.h** على **std::vector** من غير ما نستخدم **std::set** الجاهز."

---

## Slide 5 — Set Union (~25 sec)

"في **setUnion**: بنبدأ بإننا ناخد عناصر **A** كلها، وبعدها بنلف على **B** ونضيف بس العناصر اللي مش موجودة لسه عن طريق **contains**، علشان العناصر المشتركة متتكررش."

---

## Slide 6 — Intersection & Worked Example (~30 sec)

"في **setIntersection**: بنلف على **A** والعنصر اللي بيحقق إنه موجود في **B** هو بس اللي بناخده.
فلو `A = {1, 2, 3, 4}` و `B = {3, 4, 5}`، الناتج في الـ **Union** `{1, 2, 3, 4, 5}` وفي الـ **Intersection** `{3, 4}`. ولو مفيش أي عنصر مشترك يبقوا **Disjoint Sets**."

---

## Slide 7 — Difference & Complement (~30 sec)

"في **setDifference**: بناخد العناصر اللي في **A** ومش في **B**، فـ `A - B = {1, 2}` و `B - A = {5}`، وده بيوضح إن العملية مش تبادلية.

أما **setComplement** مبتكررش كود: هي بس بتنادي **setDifference(U, S)** لأن تعريف **A dash** هو `U - A`. وكمان مش بنطلب **U** غير لما نختار **Complement**."

---

## Slide 8 — Four Disjoint Venn Regions (~25 sec)

"علشان نرسم الـ **Venn Diagram** صح لأي مجموعتين، قسمناه لـ 4 مناطق منفصلة بنفس الدوال:
- **Only A**: هي `A - B` وطلعت `{1, 2}`.
- **Shared**: هي `A intersect B` وطلعت `{3, 4}`.
- **Only B**: هي `B - A` وطلعت `{5}`.
- **Outside in U**: هي `U - (A union B)` وطلعت `{6}`."

---

## Slide 9 — Subset, Equal & Proper Subset (~30 sec)

"في الـ **C++**، مقارنة **vector == vector** بتعتمد على الترتيب، يعني `{1, 2} == {2, 1}` بتطلع **false**!
علشان كده كتبت **isSubset** بتتأكد إن كل عنصر في **A** موجود في **B**:
- **areEqual**: بتشيك إن `|A| == |B|` ومعاها **isSubset**.
- **isProperSubset**: بتشيك إن `|A| < |B|` ومعاها **isSubset**.
والـ **&&** بيعمل **short-circuit** يعني لو الحجمين مش مناسبين بيوقف فوراً."

---

## Slide 10 — Order-Independent Comparison Table (~20 sec)

"هنا بنشوف 3 أمثلة بتوضح الفرق:
- `{1, 3}` مع `{1, 2, 3, 4}` تعتبر **Subset** و **Proper Subset** بس مش مساوية.
- `{2, 1}` مع `{1, 2}` بتطلع **Equal** حتى مع اختلاف الترتيب، ومش **Proper Subset**.
- `{1, 2, 3, 4}` مع `{3, 4, 5}` مش **Subset** علشان `1` و `2` مش في **B**."

---

## Slide 11 — Live Demo (~40 sec)

"ده شكل النتائج وهي شغالة لايف من الـ **C++**:
- على الشمال الـ **Complement** لـ `U = {1..6}` ومظلل الرقم `6` برّه الدائرتين.
- وعلى اليمين مقارنة `{1, 3}` و `{1, 2, 3, 4}` وموضح إن الـ **Only A** فاضية ($\emptyset$) وإن `A ⊂ B`."

---

## Slide 12 — Conclusion & Q&A (~15 sec)

"باختصار، كل عمليات **Section 6** شغالة بكود **C++** بسيط من غير **std::set** ومعاها **Venn Diagram** يوضح النتيجة.

شكراً جداً يا دكتور شاهندة، وتحت أمر حضرتك في أي سؤال."

---

## Oral Exam Q&A Cheat Sheet

### 1. ليه مستخدمتش `std::set` الجاهز؟
> "علشان أطبق الـ **Discrete Math logic** بإيدي وأوري إزاي بنمنع التكرار ونحسب **Union** و **Intersection** و **Subset** عن طريق دالة **contains**."

### 2. ليه في `areEqual` شيكت على `a.size() == b.size() && isSubset(a, b)`؟
> "لأن المجموعات مفيهاش تكرار؛ لو الحجمين متساويين وكل عناصر **A** في **B**، يبقى أكيد **B** مفيهاش عناصر زيادة فالمجموعتين متساويتين، وده أسرع من مناداة `isSubset` مرتين."

### 3. إيه الفرق بين `isSubset` و `isProperSubset`؟
> "الـ **Subset** ($A \subseteq B$) يسمح إن $A = B$، إنما الـ **Proper Subset** ($A \subset B$) لازم $A$ يكون أصغر من $B$ بـ `a.size() < b.size()`."

### 4. ليه استخدمت `vector<int>&` ومن غير `const`؟
> "**Pass by reference** بيمنع نسخ الـ **vector** في كل استدعاء، والكود بسيط ومقروء كمشروع مادة من غير تعقيد."
