import type { L } from "./content";

/**
 * Project catalogue. Split out of content.ts purely for size — this is the
 * longest single body of content in the app.
 *
 * Every technical entry below comes from Sarah's own project write-ups,
 * including the Google Drive links to the project files.
 */

export type ProjectCategory = "technical" | "non-technical";

export const PROJECT_CATEGORIES: {
  id: ProjectCategory;
  name: L;
  description: L;
  hue: [string, string];
}[] = [
  {
    id: "technical",
    name: { en: "Technical Projects", ar: "المشاريع التقنية" },
    description: {
      en: "Software, databases, algorithms and design work from the CS degree",
      ar: "برمجيات وقواعد بيانات وخوارزميات وأعمال تصميم من مسار علوم الحاسب",
    },
    hue: ["#7fc4f5", "#3b93d8"],
  },
  {
    id: "non-technical",
    name: { en: "Non-Technical Projects", ar: "المشاريع غير التقنية" },
    description: {
      en: "Public relations, content and event work",
      ar: "أعمال العلاقات العامة والمحتوى والفعاليات",
    },
    hue: ["#f7c14b", "#e8a020"],
  },
];

export interface Project {
  id: string;
  category: ProjectCategory;
  name: L;
  tagline: L;
  /** Course or context badge shown on the folder tile. */
  course: L;
  year?: string;
  cover: [string, string];
  overview: L;
  problem: L;
  solution: L;
  role: L;
  tech: string[];
  /** Paths under /public — leave empty to render a styled placeholder. */
  screenshots: string[];
  video?: string;
  github?: string;
  demo?: string;
  /** Google Drive folder holding the project files. */
  files?: string;
  /** Public coverage of the event — X posts from the organising account. */
  posts?: string[];
}

export const projects: Project[] = [
  /* ─────────────── Technical ─────────────── */
  {
    id: "darek",
    category: "technical",
    name: { en: "DAREK — Verified Real Estate Platform", ar: "دارك — منصة عقارية موثّقة" },
    tagline: {
      en: "Verify the property before the listing goes live",
      ar: "توثيق العقار قبل نشر الإعلان",
    },
    course: { en: "Software Engineering", ar: "هندسة البرمجيات" },
    cover: ["#34d399", "#22d3ee"],
    overview: {
      en: "A proposed real estate platform that closes the gap between online property adverts and the actual property. Listings are reviewed through official documentation and on-site verification before publication, and buyers get smart search, comparison, ratings, pricing guidance, and 3D/virtual viewing.",
      ar: "منصة عقارية مقترحة تسدّ الفجوة بين الإعلانات العقارية والواقع. تُراجع الإعلانات عبر الوثائق الرسمية والتحقق الميداني قبل النشر، ويحصل المشتري على بحث ذكي ومقارنة وتقييمات وإرشاد سعري وعرض ثلاثي الأبعاد.",
    },
    problem: {
      en: "Online listings are easy to publish and hard to trust, so buyers make decisions on information nobody has checked.",
      ar: "من السهل نشر الإعلانات ومن الصعب الوثوق بها، فيتخذ المشترون قراراتهم بناءً على معلومات لم يتحقق منها أحد.",
    },
    solution: {
      en: "An independent verification team validates each property before it can be published. The platform supports four roles — buyer, seller, administrator, and verification team — across subsystems for user management, property management, verification and approval, search and comparison, messaging, and reviews.",
      ar: "يتحقق فريق مستقل من كل عقار قبل نشره. تدعم المنصة أربعة أدوار — المشتري والبائع والمشرف وفريق التحقق — عبر أنظمة فرعية لإدارة المستخدمين والعقارات والتحقق والاعتماد والبحث والمقارنة والمراسلة والتقييمات.",
    },
    role: {
      en: "Designed the requirements, workflows, UML models, and an N-tier client–server architecture. Set performance targets of 50,000 concurrent users, ≤1s response, 24/7 availability, and 1080p 3D content. Validated behaviour with black-box testing: equivalence partitioning, boundary value analysis, and decision tables.",
      ar: "صمّمت المتطلبات ومسارات العمل ونماذج UML ومعمارية عميل–خادم متعددة الطبقات. وضعت أهداف أداء تشمل ٥٠٬٠٠٠ مستخدم متزامن، واستجابة ≤ ثانية، وتوافرًا على مدار الساعة، ومحتوى ثلاثي الأبعاد بدقة 1080p. تحققت من السلوك باختبار الصندوق الأسود: تقسيم التكافؤ وتحليل القيم الحدية وجداول القرار.",
    },
    tech: [
      "Requirements Analysis",
      "UML",
      "Use Case Modeling",
      "N-Tier Architecture",
      "Client–Server",
      "Black-Box Testing",
      "Equivalence Partitioning",
      "Boundary Value Analysis",
      "Decision Tables",
    ],
    screenshots: [],
    files: "https://drive.google.com/drive/folders/1hmllMElyqLjkjuNxLd1P-cWzKuCa347c",
  },
  {
    id: "os-scheduler",
    category: "technical",
    name: { en: "OS Scheduling Simulator", ar: "محاكي جدولة أنظمة التشغيل" },
    tagline: {
      en: "Static vs. dynamic round robin, measured over simulated time",
      ar: "الجدولة الدورية الثابتة مقابل الديناميكية عبر زمن محاكى",
    },
    course: { en: "Operating Systems", ar: "أنظمة التشغيل" },
    cover: ["#60a5fa", "#a78bfa"],
    overview: {
      en: "A Java simulator modelling how processes are admitted, queued, scheduled, executed, and completed while sharing limited memory and device resources.",
      ar: "محاكي بلغة جافا ينمذج كيفية قبول العمليات وجدولتها وتنفيذها وإنهائها مع تقاسم موارد محدودة من الذاكرة والأجهزة.",
    },
    problem: {
      en: "Scheduling trade-offs only become visible under real memory and device constraints — theory alone doesn't show them.",
      ar: "لا تتضح مفاضلات الجدولة إلا تحت قيود الذاكرة والأجهزة الفعلية — والنظرية وحدها لا تُظهرها.",
    },
    solution: {
      en: "Implements both Static Round Robin (fixed 20-unit quantum) and Dynamic Round Robin, which recalculates the quantum from the remaining burst times in the ready queue. Manages Ready and Hold queues, prioritises by resource availability, and reallocates memory and devices as processes finish.",
      ar: "ينفّذ الجدولة الدورية الثابتة (بشريحة زمنية ثابتة ٢٠ وحدة) والديناميكية التي تعيد حساب الشريحة من أزمنة التنفيذ المتبقية في طابور الجاهزية. يدير طوابير الجاهزية والانتظار، ويرتّب الأولويات حسب توفر الموارد، ويعيد تخصيص الذاكرة والأجهزة عند انتهاء العمليات.",
    },
    role: {
      en: "Built the simulator end to end. It records completion, turnaround, and waiting time, takes configurable memory and device limits, and outputs the system state throughout the run.",
      ar: "بنيت المحاكي بالكامل. يسجّل زمن الإنجاز والاستدارة والانتظار، ويقبل حدودًا قابلة للضبط للذاكرة والأجهزة، ويخرج حالة النظام طوال التشغيل.",
    },
    tech: [
      "Java",
      "CPU Scheduling",
      "Static Round Robin",
      "Dynamic Round Robin",
      "Ready & Hold Queues",
      "Memory Management",
      "Device Allocation",
      "File I/O",
    ],
    screenshots: [],
    files: "https://drive.google.com/drive/folders/13h6SbB2ELbl8npiQL8krskOJbqeK0JV3",
  },
  {
    id: "adhd-expert",
    category: "technical",
    name: {
      en: "ADHD Hyperactive-Impulsive Expert System",
      ar: "نظام خبير لفرط الحركة والاندفاعية",
    },
    tagline: {
      en: "12 weighted rules, forward chaining, bilingual interface",
      ar: "١٢ قاعدة مرجّحة، وتسلسل أمامي، وواجهة ثنائية اللغة",
    },
    course: { en: "Artificial Intelligence", ar: "الذكاء الاصطناعي" },
    cover: ["#f472b6", "#a78bfa"],
    overview: {
      en: "An interactive screening tool for the hyperactive-impulsive presentation of ADHD. It walks users through symptom-based questions and returns a severity classification — a screening aid, explicitly not a substitute for professional diagnosis.",
      ar: "أداة فحص تفاعلية للنمط المفرط الحركة والاندفاعية من اضطراب فرط الحركة. تمرّ بالمستخدم عبر أسئلة قائمة على الأعراض وتعيد تصنيفًا لشدة الأعراض — وهي أداة فحص أولي لا بديل عن التشخيص المهني.",
    },
    problem: {
      en: "A screening result is only useful if the reasoning behind it can be inspected — a black-box score doesn't help anyone.",
      ar: "لا تفيد نتيجة الفحص إلا إذا أمكن فحص الاستدلال خلفها — فالدرجة المبهمة لا تنفع أحدًا.",
    },
    solution: {
      en: "A rule-based system with 12 weighted IF–THEN rules drawn from recognised behavioural and diagnostic criteria. Each answer contributes a score by symptom significance, and the total maps to a severity level.",
      ar: "نظام قائم على القواعد بـ١٢ قاعدة شرطية مرجّحة مستمدة من معايير سلوكية وتشخيصية معتمدة. تسهم كل إجابة بدرجة حسب أهمية العَرَض، ويُترجم المجموع إلى مستوى شدة.",
    },
    role: {
      en: "Implemented the reasoning in Python with the Experta library using forward chaining, and built a bilingual Arabic/English interface with step-by-step progress and a structured final result.",
      ar: "نفّذت الاستدلال بلغة بايثون عبر مكتبة Experta بالتسلسل الأمامي، وبنيت واجهة ثنائية اللغة عربية/إنجليزية بتقدّم خطوة بخطوة ونتيجة نهائية منظّمة.",
    },
    tech: [
      "Python",
      "Experta",
      "Rule-Based Expert Systems",
      "Forward Chaining",
      "Knowledge Representation",
      "Inference Rules",
    ],
    screenshots: [],
    files: "https://drive.google.com/drive/folders/1cwZk0kI-Hir2b1vqiJ-nKRYdVyoXBD3P",
  },
  {
    id: "cardio-ml",
    category: "technical",
    name: {
      en: "Cardiovascular Disease Prediction",
      ar: "التنبؤ بأمراض القلب والأوعية الدموية",
    },
    tagline: { en: "Four algorithms, 70,000 patient records", ar: "أربع خوارزميات و٧٠ ألف سجل مريض" },
    course: { en: "Machine Learning", ar: "تعلّم الآلة" },
    cover: ["#c084fc", "#f0abfc"],
    overview: {
      en: "A machine learning study predicting cardiovascular disease from demographic and clinical indicators — age, gender, blood pressure, cholesterol, glucose, weight, smoking, and physical activity.",
      ar: "دراسة في تعلّم الآلة للتنبؤ بأمراض القلب من مؤشرات ديموغرافية وسريرية — العمر والجنس وضغط الدم والكوليسترول والسكر والوزن والتدخين والنشاط البدني.",
    },
    problem: {
      en: "Picking a model on a single accuracy figure hides how differently algorithms behave once validation strategy and tooling change.",
      ar: "اختيار النموذج بناءً على رقم دقة واحد يخفي اختلاف سلوك الخوارزميات عند تغيّر طريقة التحقق والأدوات.",
    },
    solution: {
      en: "Four algorithms — Logistic Regression, Naïve Bayes, JRip, and Neural Networks — were evaluated on a 70,000-record, 13-feature dataset using both cross-validation and split validation, in both Weka and RapidMiner, to compare stability as well as raw performance.",
      ar: "قُيّمت أربع خوارزميات — الانحدار اللوجستي وبايز الساذج وJRip والشبكات العصبية — على مجموعة من ٧٠ ألف سجل و١٣ خاصية باستخدام التحقق المتقاطع والتقسيمي، في Weka وRapidMiner، لمقارنة الاستقرار إلى جانب الأداء.",
    },
    role: {
      en: "Ran the preprocessing, the validation configurations, and the parameter fine-tuning, then compared the four models to identify the most suitable one.",
      ar: "أجريت المعالجة المسبقة وإعدادات التحقق وضبط المعاملات، ثم قارنت النماذج الأربعة لتحديد الأنسب.",
    },
    tech: [
      "Weka",
      "RapidMiner",
      "Logistic Regression",
      "Naïve Bayes",
      "JRip",
      "Neural Networks",
      "Cross Validation",
      "Split Validation",
      "Fine-Tuning",
    ],
    screenshots: [],
    files: "https://drive.google.com/drive/folders/1Vxs4t72DWrssJ9ZNJsEXIPXVz_OYKEo0",
  },
  {
    id: "chat-logger",
    category: "technical",
    name: { en: "Distributed Chat Logger", ar: "نظام محادثة موزّع مع سجل" },
    tagline: {
      en: "Multi-threaded TCP server with an admin role",
      ar: "خادم TCP متعدد المسارات بدور مشرف",
    },
    course: { en: "Computer Networks", ar: "شبكات الحاسب" },
    cover: ["#2dd4bf", "#38bdf8"],
    overview: {
      en: "A client–server chat system letting multiple users connect to a central server and talk in real time, built to simulate how distributed applications manage concurrent connections and centralised monitoring.",
      ar: "نظام محادثة عميل–خادم يتيح لعدة مستخدمين الاتصال بخادم مركزي والتحادث آنيًا، بُني لمحاكاة كيفية إدارة التطبيقات الموزعة للاتصالات المتزامنة والمراقبة المركزية.",
    },
    problem: {
      en: "Concurrent clients need one coordination point, and anything that goes wrong between them has to be reconstructable afterwards.",
      ar: "تحتاج الاتصالات المتزامنة إلى نقطة تنسيق واحدة، وأي خلل بينها يجب أن يكون قابلًا لإعادة التتبّع.",
    },
    solution: {
      en: "Each connected client is handled on its own thread. The server tracks users, broadcasts messages, timestamps all chat activity to a log, and exposes commands to list active users and retrieve logged activity. An administrator role adds alert broadcasting and remote shutdown.",
      ar: "يُعالج كل عميل على مسار تنفيذ مستقل. يتتبّع الخادم المستخدمين ويبثّ الرسائل ويوثّق كل نشاط بطابع زمني في سجل، ويوفر أوامر لعرض المتصلين واسترجاع السجل. ويضيف دور المشرف بثّ التنبيهات والإغلاق عن بُعد.",
    },
    role: {
      en: "Built the server, the client, the threading model, the command set, and the logging layer.",
      ar: "بنيت الخادم والعميل ونموذج المسارات ومجموعة الأوامر وطبقة التسجيل.",
    },
    tech: [
      "Java",
      "TCP Sockets",
      "Client–Server",
      "Multithreading",
      "Concurrent Connections",
      "Logging",
      "File I/O",
    ],
    screenshots: [],
    files: "https://drive.google.com/drive/folders/1DGASeAPMXzGIma6hHTH98nxUh0u64yvk",
  },
  {
    id: "wedding-database",
    category: "technical",
    name: { en: "Event Planning Database System", ar: "نظام قاعدة بيانات تخطيط المناسبات" },
    tagline: {
      en: "13 interconnected tables, normalised to 3NF",
      ar: "13 جدولًا مترابطًا مُطبَّعة حتى الصورة الثالثة",
    },
    course: { en: "Database", ar: "قواعد البيانات" },
    cover: ["#f472b6", "#fb923c"],
    overview: {
      en: "A relational database centralising wedding planning and booking operations — venues, suppliers, services, payments, guests, and staff — that previously ran as disconnected processes.",
      ar: "قاعدة بيانات علائقية تُوحّد عمليات تخطيط وحجز حفلات الزفاف — المواقع والموردون والخدمات والمدفوعات والضيوف والطاقم — بعد أن كانت عمليات منفصلة.",
    },
    problem: {
      en: "Running an event across disconnected records creates redundancy and lets the same fact drift out of sync in two places.",
      ar: "إدارة المناسبة عبر سجلات منفصلة تولّد تكرارًا وتسمح للمعلومة نفسها بالاختلاف في موضعين.",
    },
    solution: {
      en: "13 interconnected tables cover the full workflow from client bookings and venue management through service providers, payments, guest invitations, staff assignments, and complaints — built from requirements analysis and business rules through ER modelling, schema mapping, and normalisation to 3NF.",
      ar: "يغطي ١٣ جدولًا مترابطًا دورة العمل الكاملة من حجوزات العملاء وإدارة المواقع إلى مزودي الخدمات والمدفوعات ودعوات الضيوف وتوزيع الطاقم والشكاوى — بُنيت من تحليل المتطلبات وقواعد العمل مرورًا بنمذجة الكيانات والعلاقات ورسم المخطط والتطبيع حتى الصورة الثالثة.",
    },
    role: {
      en: "Designed the whole system and wrote 5 multi-table SQL queries returning total service cost per booking, staff and venue assignments, confirmed guests, payment information, and customer complaints.",
      ar: "صمّمت النظام بالكامل وكتبت ٥ استعلامات SQL متعددة الجداول تُرجع إجمالي تكلفة الخدمات لكل حجز، وتوزيع الطاقم والمواقع، والضيوف المؤكدين، وبيانات الدفع، وشكاوى العملاء.",
    },
    tech: [
      "SQL",
      "ER Modeling",
      "Schema Mapping",
      "Normalisation (3NF)",
      "Primary & Foreign Keys",
      "Constraints",
      "SQL Joins",
      "Aggregate Queries",
    ],
    screenshots: [],
    files: "https://drive.google.com/drive/folders/1dS9UTLW7QkwxArvUAqpKd1oW2T7c_J8g",
  },
  {
    id: "train-booking",
    category: "technical",
    name: { en: "Train Ticket Booking System", ar: "نظام حجز تذاكر القطار" },
    tagline: {
      en: "Custom generic Queue and Stack, with an automatic waiting list",
      ar: "طابور ومكدس عامّان مخصصان مع قائمة انتظار تلقائية",
    },
    course: { en: "Data Structures", ar: "هياكل البيانات" },
    cover: ["#38bdf8", "#818cf8"],
    overview: {
      en: "A Java booking system managing passengers, seat reservations, cancellations, confirmed bookings, and waiting lists.",
      ar: "نظام حجز بلغة جافا يدير الركاب وحجوزات المقاعد والإلغاءات والحجوزات المؤكدة وقوائم الانتظار.",
    },
    problem: {
      en: "A waiting list is only useful if a cancellation promotes the next passenger without anyone intervening.",
      ar: "لا تفيد قائمة الانتظار إلا إذا رقّى الإلغاءُ الراكبَ التالي دون تدخل أحد.",
    },
    solution: {
      en: "Custom generic Queue and Stack structures built from linked nodes organise passenger and ticket processing, moving waiting passengers into confirmed bookings automatically as seats free up.",
      ar: "هياكل طابور ومكدس عامّة مخصصة مبنية من عقد مرتبطة تنظّم معالجة الركاب والتذاكر، وتنقل المنتظرين إلى الحجوزات المؤكدة تلقائيًا عند توفر المقاعد.",
    },
    role: {
      en: "Implemented the data structures and the booking logic, with file I/O driving system commands and producing structured booking results.",
      ar: "نفّذت هياكل البيانات ومنطق الحجز، مع إدخال وإخراج ملفات يقود أوامر النظام وينتج نتائج حجز منظّمة.",
    },
    tech: ["Java", "Queue", "Stack", "Linked Nodes", "Generics", "OOP", "File I/O", "NetBeans"],
    screenshots: [],
    files: "https://drive.google.com/drive/folders/1N3OfeHOL0ICJ5tOp8bDm8kbwKPnef7Rf",
  },
  {
    id: "search-algorithms",
    category: "technical",
    name: { en: "Search Algorithm Performance Analysis", ar: "تحليل أداء خوارزميات البحث" },
    tagline: {
      en: "Four algorithms, 10 to 100,000 elements, 10 trials each",
      ar: "أربع خوارزميات من ١٠ إلى ١٠٠ ألف عنصر بعشر محاولات لكل منها",
    },
    course: { en: "Algorithms", ar: "الخوارزميات" },
    cover: ["#fbbf24", "#f97316"],
    overview: {
      en: "Linear, Binary, Interpolation, and Jump Search implemented in Java and benchmarked against each other across data sizes.",
      ar: "البحث الخطي والثنائي والاستيفائي والقفزي منفّذة بلغة جافا ومقارنة فيما بينها عبر أحجام بيانات مختلفة.",
    },
    problem: {
      en: "Asymptotic complexity says what happens eventually; it doesn't say which algorithm wins on the data you actually have.",
      ar: "يخبرنا التعقيد المقارب بما يحدث في النهاية، لا بأي خوارزمية تفوز على بياناتك الفعلية.",
    },
    solution: {
      en: "Each algorithm was tested on randomly generated datasets from 10 to 100,000 elements, under both successful and unsuccessful search scenarios, timed over 10 trials with System.nanoTime().",
      ar: "اختُبرت كل خوارزمية على بيانات عشوائية من ١٠ إلى ١٠٠ ألف عنصر، في حالتَي نجاح البحث وفشله، بقياس الزمن عبر ١٠ محاولات باستخدام System.nanoTime().",
    },
    role: {
      en: "Implemented all four algorithms, ran the benchmarks, and compared theoretical complexity against measured results using comparative tables and charts.",
      ar: "نفّذت الخوارزميات الأربع وأجريت القياسات وقارنت التعقيد النظري بالنتائج المقاسة عبر جداول ورسوم مقارنة.",
    },
    tech: [
      "Java",
      "Linear Search",
      "Binary Search",
      "Interpolation Search",
      "Jump Search",
      "System.nanoTime()",
      "Excel",
      "Performance Visualization",
    ],
    screenshots: [],
    files: "https://drive.google.com/drive/folders/1KprOHmOxQIxD0ZnqypScfc0fieDGZnVn",
  },
  {
    id: "airline-reservation",
    category: "technical",
    name: { en: "Airline Ticket Reservation System", ar: "نظام حجز تذاكر الطيران" },
    tagline: {
      en: "Seat plans, invoices and confirmation numbers",
      ar: "خرائط مقاعد وفواتير وأرقام تأكيد",
    },
    course: { en: "Programming", ar: "البرمجة" },
    cover: ["#fcd34d", "#fb923c"],
    overview: {
      en: "A Java airline reservation system managing flights, passengers, seat reservations, ticket bookings, and invoice generation.",
      ar: "نظام حجز طيران بلغة جافا يدير الرحلات والركاب وحجوزات المقاعد والتذاكر وإصدار الفواتير.",
    },
    problem: {
      en: "A booking touches flights, passengers, and seats at once, and an invalid seat must be refused before it corrupts the rest.",
      ar: "يمسّ الحجز الرحلات والركاب والمقاعد دفعة واحدة، ويجب رفض المقعد غير الصالح قبل أن يفسد الباقي.",
    },
    solution: {
      en: "Separate classes for flights, passengers, and tickets, with seat availability and reservation validation handled through two-dimensional arrays, plus error handling for invalid bookings.",
      ar: "أصناف منفصلة للرحلات والركاب والتذاكر، مع التحقق من توفر المقاعد وصحة الحجز عبر مصفوفات ثنائية الأبعاد، ومعالجة أخطاء الحجوزات غير الصالحة.",
    },
    role: {
      en: "Built the full system, including reservation search, automated confirmation numbers, class-based ticket pricing, flight seat plans, and file I/O for storing system data.",
      ar: "بنيت النظام كاملًا، بما في ذلك البحث عن الحجوزات وأرقام التأكيد الآلية والتسعير حسب الدرجة وخرائط مقاعد الرحلات وحفظ البيانات في ملفات.",
    },
    tech: ["Java", "OOP", "2D Arrays", "Data Validation", "File I/O", "NetBeans"],
    screenshots: [],
    files: "https://drive.google.com/drive/folders/1cinN8YqhiLiJ1dcKcoKBrEPLKia3PNOk",
  },
  {
    id: "employee-management",
    category: "technical",
    name: { en: "Employee Management System", ar: "نظام إدارة الموظفين" },
    tagline: {
      en: "Abstract roles, interface-driven leave approval",
      ar: "أدوار مجردة واعتماد إجازات عبر الواجهات",
    },
    course: { en: "Programming", ar: "البرمجة" },
    cover: ["#818cf8", "#38bdf8"],
    overview: {
      en: "A Java system managing employee records, roles, leave requests, working status, and bonus calculations.",
      ar: "نظام بلغة جافا يدير سجلات الموظفين والأدوار وطلبات الإجازة وحالة العمل وحساب المكافآت.",
    },
    problem: {
      en: "Managers, developers, and designers share most behaviour but differ in permissions — duplicating that per type doesn't scale.",
      ar: "يتشارك المديرون والمطورون والمصممون معظم السلوك ويختلفون في الصلاحيات — وتكرار ذلك لكل نوع لا يصلح للتوسّع.",
    },
    solution: {
      en: "An abstract employee structure with specialised Manager, Developer, and Designer subclasses, and role-based leave approval expressed through interfaces.",
      ar: "بنية موظف مجردة مع أصناف متخصصة للمدير والمطور والمصمم، واعتماد إجازات حسب الدور عبر الواجهات.",
    },
    role: {
      en: "Designed the class hierarchy and implemented the approval logic, using dynamic collections and file I/O to process and store operations.",
      ar: "صمّمت التسلسل الهرمي للأصناف ونفّذت منطق الاعتماد، مستخدمة مجموعات ديناميكية وملفات لمعالجة العمليات وحفظها.",
    },
    tech: [
      "Java",
      "Inheritance",
      "Polymorphism",
      "Abstraction",
      "Interfaces",
      "ArrayList",
      "File I/O",
      "NetBeans",
    ],
    screenshots: [],
    files: "https://drive.google.com/drive/folders/1KGJgts2OQhzJ2sb8n-DMNlm2V5vM0nIg",
  },
  {
    id: "airplane-lighting",
    category: "technical",
    name: { en: "Airplane Lighting System", ar: "نظام إضاءة الطائرة" },
    tagline: {
      en: "Truth tables to Karnaugh maps to a working circuit",
      ar: "من جداول الحقيقة إلى خرائط كارنوف إلى دائرة عاملة",
    },
    course: { en: "Digital Logic Design", ar: "تصميم المنطق الرقمي" },
    cover: ["#94a3b8", "#64748b"],
    overview: {
      en: "A digital logic control system driving Crew, Emergency, Seatbelt, and Announcement lights from flight conditions — turbulence, aircraft system status, takeoff or landing, and passenger assistance requests.",
      ar: "نظام تحكم منطقي رقمي يشغّل أضواء الطاقم والطوارئ وأحزمة الأمان والإعلانات وفق ظروف الرحلة — الاضطراب الجوي وحالة أنظمة الطائرة والإقلاع والهبوط وطلبات مساعدة الركاب.",
    },
    problem: {
      en: "Cabin lighting rules interact: the same input means different things depending on what else is true at that moment.",
      ar: "تتداخل قواعد إضاءة المقصورة: فالمدخل نفسه يعني أشياء مختلفة تبعًا لما هو صحيح في تلك اللحظة.",
    },
    solution: {
      en: "The logic was derived as truth tables and Boolean equations, then the output functions were simplified with Karnaugh maps before implementation.",
      ar: "اشتُقّ المنطق كجداول حقيقة ومعادلات بوليانية، ثم بُسِّطت دوال الخرج بخرائط كارنوف قبل التنفيذ.",
    },
    role: {
      en: "Designed the system logic and built the final circuit from AND/OR gates and a decoder.",
      ar: "صمّمت منطق النظام وبنيت الدائرة النهائية من بوابات AND/OR ومفكك ترميز.",
    },
    tech: [
      "Digital Logic Design",
      "Combinational Circuits",
      "Boolean Algebra",
      "Truth Tables",
      "Karnaugh Maps",
      "Decoder",
    ],
    screenshots: [],
    files: "https://drive.google.com/drive/folders/1Oh09gTQz6axEbH1QmUHGzzKDbMoYfaLa",
  },
  {
    id: "heat-distribution",
    category: "technical",
    name: { en: "Heat Distribution — Gauss-Seidel", ar: "توزيع الحرارة — طريقة غاوس–سايدل" },
    tagline: {
      en: "Iterating a metal plate to thermal equilibrium",
      ar: "التكرار حتى الاتزان الحراري لصفيحة معدنية",
    },
    course: { en: "Numerical Methods", ar: "الطرق العددية" },
    cover: ["#fb7185", "#f97316"],
    overview: {
      en: "A MATLAB solution estimating unknown temperatures across a two-dimensional metal plate using the Gauss-Seidel iterative method.",
      ar: "حل بلغة MATLAB يقدّر درجات الحرارة المجهولة عبر صفيحة معدنية ثنائية الأبعاد باستخدام طريقة غاوس–سايدل التكرارية.",
    },
    problem: {
      en: "An iterative solver is only trustworthy if you can see it converging — and know when to stop.",
      ar: "لا يُوثق بالحل التكراري إلا إذا أمكن رؤية تقاربه — ومعرفة متى تتوقف.",
    },
    solution: {
      en: "The plate was modelled as a system of linear equations and solved iteratively with configurable initial values, maximum iterations, and error tolerance.",
      ar: "نُمذجت الصفيحة كنظام معادلات خطية وحُلّت تكراريًا بقيم ابتدائية وعدد تكرارات وحد خطأ قابلة للضبط.",
    },
    role: {
      en: "Built the solver, which tracks convergence across iterations, calculates approximation error, generates an iteration table, and graphs the convergence of temperature values.",
      ar: "بنيت الحلّال الذي يتتبّع التقارب عبر التكرارات ويحسب خطأ التقريب وينتج جدول تكرارات ويرسم تقارب قيم الحرارة.",
    },
    tech: [
      "MATLAB",
      "Gauss-Seidel",
      "Numerical Methods",
      "Linear Systems",
      "Iterative Algorithms",
      "Convergence Analysis",
      "Data Visualization",
    ],
    screenshots: [],
    files: "https://drive.google.com/drive/folders/1hmWtAVPQrTNjqHoSp15uY200101OtN-V",
  },
  {
    id: "smart-parking",
    category: "technical",
    name: { en: "University Smart Parking App", ar: "تطبيق المواقف الذكية الجامعي" },
    tagline: {
      en: "Research, prototype, usability test",
      ar: "بحث المستخدم، ثم النموذج، ثم اختبار الاستخدام",
    },
    course: { en: "Human–Computer Interaction", ar: "تفاعل الإنسان والحاسب" },
    cover: ["#34d399", "#14b8a6"],
    overview: {
      en: "An interactive smart parking app for King Abdulaziz University, designed to cut the time students spend hunting for a space on campus. Features real-time availability, reservations, navigation, Favorite Parking, and Find My Car.",
      ar: "تطبيق مواقف ذكية تفاعلي لجامعة الملك عبدالعزيز، صُمّم لتقليل وقت البحث عن موقف في الحرم. يشمل التوفر الآني والحجز والملاحة والمواقف المفضلة وإيجاد سيارتي.",
    },
    problem: {
      en: "Students lose time circling a campus with no visibility into which spaces are actually free.",
      ar: "يفقد الطلاب وقتهم في الدوران داخل حرم لا يُظهر أي المواقف شاغرة فعلًا.",
    },
    solution: {
      en: "User research identified the common parking pain points, which drove an interactive prototype focused on simple navigation and a clear reservation flow.",
      ar: "حدّد بحث المستخدم أبرز مشكلات المواقف، وهو ما وجّه نموذجًا تفاعليًا يركز على ملاحة بسيطة ومسار حجز واضح.",
    },
    role: {
      en: "Ran the user research, designed the prototype, and evaluated the result through usability testing.",
      ar: "أجريت بحث المستخدم وصمّمت النموذج وقيّمت النتيجة عبر اختبار قابلية الاستخدام.",
    },
    tech: [
      "Figma",
      "Google Forms",
      "Interactive Prototyping",
      "UI/UX Design",
      "Usability Testing",
    ],
    screenshots: [],
    files: "https://drive.google.com/drive/folders/1k0DZXGaYSemluKMjd3r0G0GfObIPGahR",
  },
  {
    id: "qira",
    category: "technical",
    name: { en: "Qira — 3D Cultural Experience", ar: "قِرى — تجربة ثقافية ثلاثية الأبعاد" },
    tagline: {
      en: "Sukkari dates, Khawlani coffee, and a Saudi gathering",
      ar: "تمر سُكّري وقهوة خولانية ومجلس سعودي",
    },
    course: { en: "3D & Animation", ar: "التصميم ثلاثي الأبعاد والتحريك" },
    cover: ["#f59e0b", "#b45309"],
    overview: {
      en: "A cinematic 3D experience showcasing Saudi agricultural and cultural heritage through environments inspired by Al-Qassim and Jazan — the cultivation of Sukkari dates and Khawlani coffee, opening into a traditional gathering that reflects hospitality and cultural identity.",
      ar: "تجربة سينمائية ثلاثية الأبعاد تعرض التراث الزراعي والثقافي السعودي عبر بيئات مستوحاة من القصيم وجازان — زراعة التمر السُكّري والقهوة الخولانية، وصولًا إلى مجلس تقليدي يعكس الكرم والهوية الثقافية.",
    },
    problem: {
      en: "Heritage presented as a list of facts doesn't land; it has to be seen and felt.",
      ar: "التراث المعروض كقائمة معلومات لا يترك أثرًا؛ لا بد أن يُرى ويُحسّ.",
    },
    solution: {
      en: "Detailed 3D environments, traditional objects, agricultural stages, lighting, animation, and cinematic camera sequences carry the story instead of captions.",
      ar: "بيئات ثلاثية الأبعاد مفصّلة وعناصر تقليدية ومراحل زراعية وإضاءة وتحريك ولقطات كاميرا سينمائية تحمل السرد بدل التعليقات النصية.",
    },
    role: {
      en: "Created the environments and objects through modelling, sculpting, texturing, shaders, animation, and rendering.",
      ar: "أنشأت البيئات والعناصر عبر النمذجة والنحت والتكسية والمظللات والتحريك والإخراج النهائي.",
    },
    tech: ["Blender", "3D Modeling", "Sculpting", "Texturing", "Shader Nodes", "Animation", "Rendering", "FFmpeg"],
    screenshots: [],
    files: "https://drive.google.com/drive/folders/1w6_wDC26iVsAQFVvuNKHVo3tRifw6aZr",
  },

  /* ─────────────── Non-technical ───────────────
     TODO(verify): drawn from Sarah's organisational roles. Confirm she's happy
     to present these as "projects" alongside the technical work. */
  {
    id: "techhub-outreach",
    category: "non-technical",
    name: { en: "Sponsorship Outreach Automation", ar: "أتمتة التواصل مع الرعاة" },
    tagline: {
      en: "~700 entities contacted without sending a message by hand",
      ar: "نحو ٧٠٠ جهة دون إرسال رسالة واحدة يدويًا",
    },
    course: { en: "TechHub25 Exhibition", ar: "معرض TechHub25" },
    year: "2025",
    cover: ["#2dd4bf", "#38bdf8"],
    overview: {
      en: "An automated outreach pipeline built in n8n to handle sponsorship contact for the TechHub25 exhibition.",
      ar: "مسار تواصل آلي مبني في n8n لإدارة مراسلات الرعاية لمعرض TechHub25.",
    },
    problem: {
      en: "Reaching several hundred companies by hand is slow, inconsistent, and makes tracking replies nearly impossible.",
      ar: "التواصل اليدوي مع مئات الشركات بطيء وغير متسق ويجعل تتبّع الردود شبه مستحيل.",
    },
    solution: {
      en: "An n8n workflow generated and sent the messages, giving consistent wording across every contact and a record that made response tracking possible at that volume.",
      ar: "أنشأ مسار n8n الرسائل وأرسلها، ما وفّر صياغة موحّدة لكل جهة وسجلًا يتيح تتبّع الردود عند هذا الحجم.",
    },
    role: {
      en: "Built the automation and ran the sponsorship communication process end to end.",
      ar: "بنيت الأتمتة وأدرت عملية التواصل بشأن الرعاية من البداية للنهاية.",
    },
    tech: ["n8n", "Workflow Automation", "Outreach", "Response Tracking"],
    screenshots: [],
  },
  {
    id: "sponsorship-booklet",
    category: "non-technical",
    name: { en: "Sponsorship Booklet", ar: "ملف الرعاية" },
    tagline: {
      en: "The document that opens the conversation with a partner",
      ar: "المستند الذي يفتح الحوار مع الشريك",
    },
    course: { en: "Manufacturing Community", ar: "مجتمع التصنيع" },
    year: "2025",
    cover: ["#fbbf24", "#f97316"],
    overview: {
      en: "A partner-facing sponsorship package prepared for the Manufacturing Community, setting out what the community offers and what it asks for.",
      ar: "حزمة رعاية موجّهة للشركاء أُعدّت لمجتمع التصنيع، توضح ما يقدّمه المجتمع وما يطلبه.",
    },
    problem: {
      en: "Sponsors decide early, often from a single document — so the offer has to be legible and credible on first read.",
      ar: "يقرر الرعاة مبكرًا، غالبًا من مستند واحد — لذا يجب أن يكون العرض واضحًا وموثوقًا من القراءة الأولى.",
    },
    solution: {
      en: "The booklet structures the community's value, audience, and sponsorship tiers into a package a partner can act on without a follow-up call.",
      ar: "ينظّم الملف قيمة المجتمع وجمهوره وفئات الرعاية في حزمة يستطيع الشريك التصرف بناءً عليها دون اتصال إضافي.",
    },
    role: {
      en: "Prepared the booklet and managed communication with external partners as Head of Public Relations.",
      ar: "أعددت الملف وأدرت التواصل مع الشركاء الخارجيين بصفتي رئيسة العلاقات العامة.",
    },
    tech: ["Sponsorship Strategy", "Partner Communication", "Content Design"],
    screenshots: [],
  },
  {
    id: "space-week-programme",
    category: "non-technical",
    name: { en: "World Space Week Programme", ar: "برنامج أسبوع الفضاء العالمي" },
    tagline: { en: "Workshops, seminars and a schedule that holds", ar: "ورش وندوات وجدول متماسك" },
    course: { en: "World Space Week Exhibition", ar: "معرض أسبوع الفضاء العالمي" },
    year: "2025",
    cover: ["#818cf8", "#c084fc"],
    overview: {
      en: "Planning and scheduling the workshop and seminar programme for the World Space Week exhibition.",
      ar: "تخطيط وجدولة برنامج الورش والندوات لمعرض أسبوع الفضاء العالمي.",
    },
    problem: {
      en: "An exhibition programme fails quietly: sessions clash, rooms double-book, and attendees find out at the door.",
      ar: "يفشل برنامج المعرض بصمت: تتعارض الجلسات وتُحجز القاعات مرتين ويكتشف الحضور ذلك عند الباب.",
    },
    solution: {
      en: "Sessions, activities, and exhibition schedules were planned as one timetable, so conflicts surfaced during planning rather than on the day.",
      ar: "خُطِّطت الجلسات والأنشطة وجداول المعرض كجدول واحد، فظهرت التعارضات أثناء التخطيط لا يوم الفعالية.",
    },
    role: {
      en: "Planning Committee member — organised workshops and seminars and supported overall execution.",
      ar: "عضوة لجنة التخطيط — نظّمت الورش والندوات ودعمت التنفيذ العام.",
    },
    tech: ["Event Planning", "Scheduling", "Coordination"],
    screenshots: [],
  },
  {
    id: "competitions-content",
    category: "non-technical",
    name: { en: "Competitions Content", ar: "محتوى المسابقات" },
    tagline: {
      en: "Writing that gets students to actually enter",
      ar: "كتابة تدفع الطلاب للمشاركة فعلًا",
    },
    course: { en: "Microsoft Club — KAU", ar: "نادي مايكروسوفت — جامعة الملك عبدالعزيز" },
    year: "2024 — 2025",
    cover: ["#34d399", "#22d3ee"],
    overview: {
      en: "Written content for the Microsoft Club's competitions and related events, produced with the Competitions Committee.",
      ar: "محتوى مكتوب لمسابقات نادي مايكروسوفت وفعالياته، أُنتج مع لجنة المسابقات.",
    },
    problem: {
      en: "Competition announcements compete with everything else in a student's feed — unclear rules mean nobody signs up.",
      ar: "تتنافس إعلانات المسابقات مع كل ما في خلاصة الطالب — والقواعد الغامضة تعني ألا يسجّل أحد.",
    },
    solution: {
      en: "Announcements and promotional material were written to state the ask plainly, then reviewed with the committee for consistency.",
      ar: "كُتبت الإعلانات والمواد الترويجية بصياغة تحدد المطلوب بوضوح، ثم رُوجعت مع اللجنة لضمان الاتساق.",
    },
    role: { en: "Content Writer on the Competitions Committee.", ar: "كاتبة محتوى في لجنة المسابقات." },
    tech: ["Copywriting", "Editorial Review", "Participant Engagement"],
    screenshots: [],
  },
];
