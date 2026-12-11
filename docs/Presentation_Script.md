# CS104 Oral Defense Script — Solo Presentation

- **Course:** CS104 – Discrete Structure (Horus University – Egypt, Faculty of Artificial Intelligence)
- **Supervising Professor:** Dr. Shahenda Salah Sarhan
- **Project:** Set Operations Calculator (`https://cs104-project.vercel.app`)
- **Presenter:** **Mohamed Islam Amin Eltranesy** · **ID:** `8261771` *(Solo Project)*
- **Target Duration:** ~4 minutes + Live Demo & Q&A

> **Delivery Tip:** Speak naturally in Egyptian Arabic with clear English technical terms. Explain what each function does logically instead of reading syntax aloud.

---

## Slide 1 — Title & Intro (~20 sec)

"السلام عليكم يا دكتور شاهندة. أنا **محمد إسلام أمين الترينيسي**، الكود بتاعي **8261771**، والنهاردة هعرض مشروع مادة **Discrete Structure** بعنوان **Set Operations Calculator**.

المشروع عبارة عن تطبيق عملي لكل مفاهيم الـ **Sets** اللي خدناها في **Section 6** مكتوب بالـ **C++**، ومعاه واجهة بسيطة بترسم الـ **Venn Diagram** لكل عملية."

---

## Slide 2 — Problem Solved & Section 6 Coverage (~30 sec)

"لما بنحسب عمليات الـ **Sets** بإيدينا، سهل يحصل أخطاء زي إننا نسيب أرقام متكررة، أو نبدّل **A minus B** مكان **B minus A**، أو نفتكر إن المجموعات المتساوية تعتبر **Proper Subset**.

البرنامج بيحل ده أوتوماتيك وبيغطي **100%** من **Section 6**:
الـ **Membership** و **Distinctness** و **Cardinality**، و **Equal Sets**، **Subset**، **Proper Subset**، **Union**، **Intersection**، **Difference**، و **Complement**."

---

## Slide 3 — Program Flow & Venn Regions (~30 sec)

"فكرة عمل البرنامج متقسمة لـ 3 خطوات:
1. بناخد عناصر **Set A** و **Set B** ونشيل أي تكرار.
2. بنحسب العملية المطلوبة باستخدام دوال الـ **C++** في ملف **set_operations.h**.
3. بنعرض النتيجة ومعاها **Venn Diagram** متقسم لـ 4 مناطق بنفس الدوال:
**Only A** هي **A minus B**، المنطقة المشتركة هي **A intersect B**، **Only B** هي **B minus A**، والجزء الخارجي في **U** هو **U minus A union B**."

---

## Slide 4 — Foundation: `contains` & Duplicate-Free Input (~30 sec)

"أساس الكود كله هو دالة **contains**. أنا مستخدمتش **std::set** علشان أكتب الـ **Logic** بنفسي. الدالة بتلف على العناصر بـ **pass by reference** علشان متاخدش نسخة في الذاكرة، وأول ما تلاقي الرقم بترجع **true**.

وفي **readUnique** بنستخدم **contains** علشان نمنع التكرار وقت القراءة؛ فلو دخلنا `1, 2, 2, 3, 4` بتخزن `{1, 2, 3, 4}` بس، وتطلع الـ **Cardinality** بـ **4**."

---

## Slide 5 — Union & Intersection (~30 sec)

"بنفس الفكرة بنعمل الـ **Union** والـ **Intersection**:

- في **setUnion**: بنبدأ بعناصر **A** كلها، وبعدين نلف على **B** ونضيف بس العناصر اللي مش موجودة لسه، فـ `{1,2,3,4}` مع `{3,4,5}` يطلع `{1,2,3,4,5}`.
- وفي **setIntersection**: بنلف على **A** وناخد بس العناصر الموجودة في **B**، فيطلع `{3, 4}`؛ ولو الناتج فاضي يبقوا **Disjoint**."

---

## Slide 6 — Difference & Complement (~25 sec)

"في **setDifference**: بناخد العناصر اللي في **A** ومش في **B**، فـ `A - B = {1, 2}` و `B - A = {5}`.

أما **setComplement** مبتكررش كود: بتنادي **setDifference(U, S)** لأن تعريف الـ **Complement** هو `U - S`. وكمان مش بنطلب **U** غير لو المستخدم اختار **Complement**."

---

## Slide 7 — Subset, Equal Sets & Proper Subset (~30 sec)

"في الـ **C++**، مقارنة اتنين **vectors** بـ **==** بتهتم بالترتيب، يعني `{1, 2} == {2, 1}` بيطلع **false**!
علشان كده كتبت **isSubset** اللي بتتأكد إن كل عنصر في **A** موجود في **B**:
- **areEqual**: بتشيك إن الحجمين قد بعض ومعاها **isSubset**.
- **isProperSubset**: بتشيك إن حجم **A** أصغر من **B** ومعاها **isSubset**.
والـ **&&** هنا بيعمل **short-circuit** يعني لو الحجمين مش مناسبين بيوقف فوراً."

---

## Slides 8 & 9 — Live Demo (~45 sec)

"خلينا نشوف البرنامج لايف:
1. بدوس **Section 6 Example** فيدخل `A = {1, 2, 3, 4}` و `B = {3, 4, 5}`.
2. في **Union** بيرجع `{1, 2, 3, 4, 5}` ويظلل الدائرتين في الـ **Venn Diagram**.
3. في **Complement** بيطلب `U = {1..6}` ويرجع `A' = {5, 6}` و `B' = {1, 2, 6}` ويظلل المنطقة الخارجية.
4. وفي **Compare** لو دخلنا `A = {1, 3}` و `B = {1, 2, 3, 4}` بيأكد إن **A** هي **Subset** و **Proper Subset** من **B** ومش بتساويها."

---

## Slide 10 — Conclusion (~15 sec)

"باختصار، كل مفاهيم **Section 6** متطبقة هنا بكود **C++** واضح وسهل شرحه، ومعاها **Venn Diagram** يوضح النتيجة بصرياً.

شكراً يا دكتور شاهندة، وتحت أمر حضرتك في أي سؤال."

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
