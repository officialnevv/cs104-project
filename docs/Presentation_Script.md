# CS104 Oral Defense Script — Solo Presentation

- **Course:** CS104 – Discrete Structure (Horus University – Egypt, Faculty of Artificial Intelligence)
- **Project:** Set Operations Calculator & Visualizer (`https://cs104-project.vercel.app`)
- **Presenter:** **Mohamed Islam Amin Eltranesy** · **ID:** `8261771` *(Solo Project)*
- **Target Duration:** ~4.5 to 5 minutes + Live Demo & Q&A

> **Delivery Tip:** Speak calmly in natural Egyptian Arabic with clear English technical terms. When walking through code slides, explain the **idea and logic** smoothly rather than reading punctuation or brackets aloud.

---

## Slide 1 — Title & Project Intro (~25 sec)

> *[Open on Slide 1 with mascot **Set** on screen]*

"السلام عليكم يا دكتور، أهلاً بحضرتك. أنا **محمد إسلام أمين الترينيسي**، الكود الجامعي بتاعي **8261771**، والنهاردة هعرض مشروع مادة **Discrete Structure** بعنوان **Set Operations Calculator & Visualizer**.

فكرة المشروع باختصار إني عملت **Engine** كامل بالـ **C++** بيطبّق كل مفاهيم الـ **Sets** اللي خدناها في **Section 6**، وربطته بـ **Web Application** شغال لايف على **Vercel** بيرسم **Venn Diagram** تفاعلي لكل عملية."

---

## Slide 2 — Problem Solved & 100% Section 6 Coverage (~35 sec)

"ليه اخترت الفكرة دي؟ لما بنقارن مجموعات بيانات يدوي — زي **Student IDs** مسجلين في كورسين، أو صلاحيات، أو **Tags** — أخطاء متكررة بتحصل: زي إننا نسيب عناصر متكررة جوّه المجموعة، أو نلخبط بين **A minus B** و **B minus A**، أو نفتكر إن مجموعتين متساويتين يعتبروا **Proper Subset** من بعض.

البرنامج بيحل المشكلة دي أوتوماتيك، وبيغطي **100%** من **Section 6** في المنهج:
من أول الـ **Membership** والـ **Distinctness** و **Cardinality**، لحد **Equal Sets**، **Subset**، **Proper Subset**، **Union**، **Intersection**، **Difference**، والـ **Complement**."

---

## Slide 3 — System Architecture (~30 sec)

"من ناحية الـ **Architecture**، بدل ما الويب يحسب النتائج بالـ **JavaScript**، أنا خليت المتصفح يبعت الأرقام لـ **Node.js server** خفيف، والسيرفر بينادي **Compiled C++ binary** معمول له **Compile** بالـ **g++** أوتوماتيك لما نشغل السيرفر محلياً بأمر واحد، وبرضو جوه **Docker Container** على **Vercel**.

يعني كل نتيجة بتطلع على الشاشة قدام حضرتك هي ناتج **Execution** حقيقي للـ **C++** من ملف **set_operations.h**."

---

## Slide 4 — Foundation: Membership & Duplicate-Free Parsing (~35 sec)

"أساس الكود كله هو الـ **Helper function** اللي اسمها **contains**. أنا مستخدمتش **std::set** الجاهز علشان أكتب الـ **Discrete Math logic** بإيدي ويبقى واضح. الدالة بتلف على عناصر المجموعة بـ **pass by reference** علشان متاخدش نسخة في الذاكرة، وأول ما تلاقي العنصر بترجع **true** فوراً.

ومن خلال **contains** قدرت في دالة **readUnique** جوه **engine.cpp** إني أمنع أي تكرار وقت القراءة؛ يعني لو دخلنا مثلاً `1, 2, 2, 3, 4`، البرنامج بيخزن `{1, 2, 3, 4}` بس، وبكده الـ **Cardinality** تطلع **4** مظبوطة حسب تعريف الـ **Sets** في المحاضرة."

---

## Slide 5 — Union & Intersection (~35 sec)

"نفس دالة **contains** بنبني بيها الـ **Union** والـ **Intersection**.

- في الـ **Union** (`A union B`): بنبدأ بإننا ناخد كل عناصر **A**، وبعدها بنلف على **B** وأي عنصر مش موجود لسه بنضيفه، فلو عندي `A = {1, 2, 3, 4}` و `B = {3, 4, 5}` الناتج يطلع `{1, 2, 3, 4, 5}` من غير تكرار **3** و **4**.
- وفي الـ **Intersection** (`A intersect B`): بنلف على عناصر **A**، والعنصر اللي بيحقق إنّه موجود جوه **B** هو بس اللي بناخده، فيطلع `{3, 4}`. ولو الناتج طلع فاضي بنوضح إن المجموعتين **Disjoint**."

---

## Slide 6 — Difference & Complement (~30 sec)

"بعد كده الـ **Difference** (`A minus B`): بنلف على عناصر **A**، وأي عنصر مش موجود في **B** بنحتفظ بيه؛ ففي نفس المثال `A minus B` يطلع `{1, 2}`، و `B minus A` يطلع `{5}` وده بيوضح إن العملية مش تبادلية.

والجزء الجميل في الـ **Complement**: دالة **setComplement** مبتكررش كود! هي بس بتنادي **setDifference** على الـ **Universal Set U** والمجموعة **A**، لأن تعريف **A dash** رياضياً هو `U minus A`. كمان في الواجهة مش بنطلب **Universal Set U** من المستخدم غير لما يختار **Complement**."

---

## Slide 7 — Subset, Equal Sets & Proper Subset (~35 sec)

"بالنسبة للمقارنات، لو قارنّا اتنين **vectors** في الـ **C++** بالـ **==** العادي، هيطلع `{1, 2}` لا يساوي `{2, 1}` بسبب الترتيب! لكن في الـ **Discrete Structures** المجموعتين دول متساويين.

علشان كده كتبت **isSubset** الأول: بتتأكد إن كل عنصر في **A** موجود في **B**.
وبناءً عليها:
- في **areEqual**: بنشيك إن الـ **size** قد الـ **size** الأول وبعدين ننادي **isSubset**؛ ولو الحجمين مختلفين الـ **short-circuit** بيوقف المقارنة فوراً.
- وفي **isProperSubset**: بنشيك إن حجم **A** أصغر فعلاً من حجم **B** ومعاها **isSubset**، علشان نضمن إنها جزء أصغر ومش مساوية ليها."

---

## Slides 8 & 9 — Live Demo Transition (~50 sec)

> *[Show Slides 8 & 9 briefly, or switch directly to `https://cs104-project.vercel.app` (or local `localhost:3000` via `node server.js`)]*

"دلوقتي خلينا نشوف التطبيق شغال عملي قدام حضرتك:

1. **الخطوة الأولى:** بضغط على **Section 6 Example** فيدخل نفس مثال المحاضرة `A = {1, 2, 3, 4}` و `B = {3, 4, 5}`، وحضرتك شايف الـ **Cardinality** بتتحسب لحظياً.
2. لما نختار **Union**: بيبعت الـ **Request** للـ **C++ engine**، ويرجع `{1, 2, 3, 4, 5}` مع تظليل الدائرتين بالكامل في الـ **Venn Diagram**.
3. لما نرجع ونختار **Complement**: بيطلب **Universal Set U** (من 1 لـ 6)، ويحسب `A' = {5, 6}` و `B' = {1, 2, 6}` ويظلل المنطقة الخارجية في الـ **Venn Diagram**.
4. وكمان في **Compare Sets**: لو دخلنا `A = {1, 3}` و `B = {1, 2, 3, 4}` بيوضح إن **A** هي **Subset** و **Proper Subset** من **B** بس مش بيساويها."

---

## Slide 10 — Conclusion (~20 sec)

"في النهاية، المشروع بيقدّم تطبيق عملي بسيط وسهل قراءته وشرحه لكل مفاهيم **Section 6** في **Set Theory** بالـ **C++17**، مع إعادة استخدام ذكية لدوال أساسية زي **contains** و **isSubset** بدون تكرار كود، وشغال بسهولة محلياً بأمر واحد ولايف على **Vercel**.

شكراً جداً لحضرتك يا دكتور، وتحت أمر حضرتك في أي سؤال."

---

## Oral Exam Q&A Cheat Sheet (أسئلة متوقعة من الدكتور أو المعيد)

### 1. ليه مستخدمتش `std::set` أو `std::unordered_set` الجاهز في C++؟
> **الإجابة:** "الهدف من مادة الـ **Discrete Structure** هو فهم وتطبيق الـ **Logic** الأساسي لكل عملية — إزاي نضمن إن مفيش تكرار، وإزاي نحسب الـ **Union** و **Intersection** و **Subset** بالـ **Membership** (`contains`). استخدام `std::vector` خلّى كل خوارزمية واضحة خطوة بخطوة بدل ما نستخبي ورا دوال مكتبية جاهزة."

### 2. ليه في `areEqual` شيكت على `a.size() == b.size() && isSubset(a, b)` ومش `isSubset(a, b) && isSubset(b, a)`؟
> **الإجابة:** "لأن كل المجموعات عندي أصلاً **duplicate-free** (مفيهاش عناصر مكررة). لو عدد العناصر في **A** بيساوي عدد العناصر في **B**، وكل عناصر **A** موجودة في **B**، يبقى بالضرورة مفيش مكان لأي عنصر زيادة في **B** — فالمجموعتين متطابقتين. ده أسرع لأننا بنوفر نص المقارنات وكمان بنستخدم **short-circuit** لو الحجمين مختلفين."

### 3. إيه الفرق بين `isSubset` و `isProperSubset` رياضياً وفي الكود؟
> **الإجابة:** "الـ **Subset** ($A \subseteq B$) معناها إن كل عناصر $A$ في $B$ وممكن الاتنين يساووا بعض (`{1, 2} <= {1, 2}` صح). إنما الـ **Proper Subset** ($A \subset B$) لازم $B$ يكون فيها عنصر زيادة على الأقل، يعني مينفعش يساووا بعض — وده اللي بيمثله شرط `a.size() < b.size()` قبل ما أنادي `isSubset`."

### 4. ليه استخدمت `vector<int>&` (Pass by Reference) ومن غير `const`؟
> **الإجابة:** "الـ **Pass by reference** بيمنع الـ **C++** إنه يعمل **Copy** كاملة للـ **vector** في كل مرة بنادي فيها دالة، فده أحسن للذاكرة والسرعة. وخليت الكود بسيط ومقروء من غير تعقيد طالما الدوال بتاعة القراءة زي `contains` و `isSubset` مبتعدلش في الـ **vector**."

### 5. الـ Web App بيحسب النتائج بالـ JavaScript ولا بالـ C++ فعلاً؟
> **الإجابة:** "بالـ **C++** فعلاً. ملف `public/index.html` بس بينسّق الإدخال ويبعت **JSON** لـ `POST /api/compute`. السيرفر (`server.js`) بيبعت البيانات لـ **Process** خارجي بيشغل ملف الـ **Binary** اللي اتعمله **Compile** أوتوماتيك من `engine.cpp` اللي عامل `#include "set_operations.h"`، وبعدين الناتج والـ **Venn regions** بيرجعوا في الـ **Response**."

### 6. لو المستخدم دخل نفس الرقم مرتين في نفس المجموعة (زي `1 2 2 3`) إيه اللي بيحصل؟
> **الإجابة:** "في الويب الـ **Parser** بيشيل التكرار مباشرة وبيحدث عداد الـ **Cardinality** (`|A|`) قدام المستخدم، وبرضو في الـ **C++** دالة `readUnique` بتنادي `contains(s, num)` قبل `push_back` علشان تضمن إن مفيش أي عنصر مكرر يدخل الـ **Engine**."
