/**
 * ─────────────────────────────────────────────────────────────
 *  SARAH OS — CONTENT
 *  Every string the visitor reads lives here. Each field is
 *  bilingual: { en, ar }.
 *
 *  Anything still needing Sarah's confirmation is marked TODO(verify).
 * ─────────────────────────────────────────────────────────────
 */

export type L = { en: string; ar: string };

/* ── Profile ───────────────────────────────────────────────── */

export const profile = {
  name: { en: "Sarah Abdullah Alzahrani", ar: "سارة عبدالله الزهراني" },
  title: {
    en: "Computer Science Student · Aspiring Software & Data Professional",
    ar: "طالبة علوم حاسب · متخصصة برمجيات وبيانات في طور التكوين",
  },
  location: { en: "Jeddah, Saudi Arabia", ar: "جدة، المملكة العربية السعودية" },
  /**
   * Sarah has chosen not to publish a photo. The About header shows a monogram
   * instead — a deliberate design element, not a missing-image fallback. Set a
   * path here (e.g. "/images/profile.jpg") if that ever changes.
   */
  photo: "",

  /* Sarah's own words — edit here, not in the component. */
  intro: {
    en: "I'm a Computer Science student at King Abdulaziz University who enjoys understanding how things work, exploring problems from different perspectives, and turning ideas into practical solutions. My academic journey has given me the opportunity to explore different areas of computing while continuously applying what I learn through projects and practical experiences.",
    ar: "طالبة علوم حاسب في جامعة الملك عبدالعزيز، أستمتع بفهم كيفية عمل الأشياء، والنظر إلى المشكلات من زوايا مختلفة، وتحويل الأفكار إلى حلول عملية. أتاحت لي مسيرتي الأكاديمية استكشاف مجالات متعددة في الحوسبة مع تطبيق ما أتعلّمه باستمرار عبر المشاريع والخبرات العملية.",
  },

  /**
   * The rest of Sarah's About Me, paragraph by paragraph. The final paragraph
   * is ours: her draft dropped the concrete details a recruiter scans for —
   * the languages, the KAUST programme, and that she's actively looking — so
   * they're kept here rather than lost.
   */
  summary: [
    {
      en: "I'm naturally curious, detail-oriented, and drawn to work that combines technology, creativity, and real-world impact. My interests include software development, artificial intelligence, automation, web development, and digital experiences. I enjoy the full process of building something — from understanding the problem and analyzing requirements to developing, testing, improving, and presenting the final result.",
      ar: "أتّسم بالفضول والاهتمام بالتفاصيل، وأنجذب إلى العمل الذي يجمع بين التقنية والإبداع والأثر الواقعي. تشمل اهتماماتي تطوير البرمجيات والذكاء الاصطناعي والأتمتة وتطوير الويب والتجارب الرقمية. وأستمتع بعملية البناء كاملة — من فهم المشكلة وتحليل المتطلبات إلى التطوير والاختبار والتحسين وعرض النتيجة النهائية.",
    },
    {
      en: "My journey at King Abdulaziz University has also extended beyond the classroom. Through student communities, collaborative initiatives, training experiences, and multidisciplinary teams, I have had opportunities to take responsibility, communicate with different people, coordinate projects, and contribute to initiatives across both technical and non-technical areas.",
      ar: "امتدت مسيرتي في جامعة الملك عبدالعزيز إلى ما هو أبعد من قاعة الدراسة. فمن خلال المجتمعات الطلابية والمبادرات التعاونية والخبرات التدريبية والفرق متعددة التخصصات، أتيحت لي فرص لتحمّل المسؤولية والتواصل مع أشخاص مختلفين وتنسيق المشاريع والإسهام في مبادرات تقنية وغير تقنية.",
    },
    {
      en: "Alongside my technical side, I have developed strong skills in leadership, communication, public relations, teamwork, coordination, and adaptability. These experiences have shaped the way I approach challenges, manage responsibilities, collaborate with others, and turn ideas into organized and achievable outcomes.",
      ar: "إلى جانب الجانب التقني، طوّرت مهارات قوية في القيادة والتواصل والعلاقات العامة والعمل الجماعي والتنسيق والمرونة. وقد شكّلت هذه الخبرات طريقتي في مواجهة التحديات وإدارة المسؤوليات والتعاون مع الآخرين وتحويل الأفكار إلى نتائج منظّمة وقابلة للتحقيق.",
    },
    {
      en: "I value creativity, continuous learning, and meaningful work. I'm always interested in discovering new technologies, improving the way I work, and building experiences that are not only functional, but thoughtful, useful, and capable of creating real impact.",
      ar: "أقدّر الإبداع والتعلّم المستمر والعمل ذا المعنى. ويهمّني دائمًا اكتشاف تقنيات جديدة وتحسين أسلوب عملي وبناء تجارب لا تكتفي بأداء وظيفتها، بل تكون مدروسة ونافعة وقادرة على إحداث أثر حقيقي.",
    },
    {
      en: "In practice that foundation is Java, Python and SQL, with web development in HTML, CSS and JavaScript, applied across university projects in system design, data analysis and problem solving. I also completed an intensive Artificial Intelligence training program with KAUST Academy in partnership with NTDP. I'm currently seeking internships, cooperative training, or entry-level opportunities.",
      ar: "عمليًا، يقوم هذا الأساس على جافا وبايثون وSQL، مع تطوير الويب بلغات HTML وCSS وJavaScript، مطبّقة في مشاريع جامعية تشمل تصميم الأنظمة وتحليل البيانات وحل المشكلات. كما أتممت برنامجًا تدريبيًا مكثفًا في الذكاء الاصطناعي مع أكاديمية كاوست بالشراكة مع المركز الوطني لتنمية القطاع غير الربحي. وأبحث حاليًا عن تدريب تعاوني أو فرص مبتدئة.",
    },
  ],

  education: [
    {
      school: { en: "King Abdulaziz University", ar: "جامعة الملك عبدالعزيز" },
      degree: { en: "B.Sc. Computer Science", ar: "بكالوريوس علوم الحاسب" },
      period: { en: "2023 — Present", ar: "٢٠٢٣ — حتى الآن" },
      note: { en: "Jeddah, Saudi Arabia", ar: "جدة، السعودية" },
    },
  ],

  /** Key coursework, shown as chips in the About app. */
  coursework: [
    { en: "Programming I & II", ar: "البرمجة ١ و٢" },
    { en: "Data Structures", ar: "هياكل البيانات" },
    { en: "Algorithms & Data Structures", ar: "الخوارزميات وهياكل البيانات" },
    { en: "Database I", ar: "قواعد البيانات ١" },
    { en: "Operating Systems I", ar: "أنظمة التشغيل ١" },
    { en: "Computer Networks I", ar: "شبكات الحاسب ١" },
    { en: "Software Engineering I", ar: "هندسة البرمجيات ١" },
    { en: "Artificial Intelligence I", ar: "الذكاء الاصطناعي ١" },
    { en: "Human–Computer Interaction", ar: "تفاعل الإنسان والحاسب" },
    { en: "Internet Application Programming", ar: "برمجة تطبيقات الإنترنت" },
    { en: "Information Security", ar: "أمن المعلومات" },
    { en: "Theory of Computation", ar: "نظرية الحوسبة" },
    { en: "Computer Organization & Architecture", ar: "تنظيم ومعمارية الحاسب" },
    { en: "Digital Logic Design", ar: "تصميم المنطق الرقمي" },
    { en: "Discrete Structures", ar: "التراكيب المنفصلة" },
    { en: "Applied Mathematics for Computing", ar: "الرياضيات التطبيقية للحوسبة" },
  ],

  interests: [
    { en: "System design", ar: "تصميم الأنظمة" },
    { en: "Applied AI", ar: "الذكاء الاصطناعي التطبيقي" },
    { en: "Databases", ar: "قواعد البيانات" },
    { en: "Data analysis", ar: "تحليل البيانات" },
    { en: "Public relations", ar: "العلاقات العامة" },
    { en: "Workflow automation", ar: "أتمتة سير العمل" },
  ],

  expertise: [
    { en: "Java & Python programming", ar: "البرمجة بلغتَي جافا وبايثون" },
    { en: "Relational database design & SQL", ar: "تصميم قواعد البيانات العلائقية وSQL" },
    { en: "Object-oriented design", ar: "التصميم كائني التوجه" },
    { en: "System architecture fundamentals", ar: "أساسيات معمارية الأنظمة" },
    { en: "Public relations & content", ar: "العلاقات العامة والمحتوى" },
  ],

  languages: [
    { name: { en: "Arabic", ar: "العربية" }, level: { en: "Native", ar: "اللغة الأم" } },
    { name: { en: "English", ar: "الإنجليزية" }, level: { en: "Excellent", ar: "ممتاز" } },
  ],

  awards: [
    {
      title: { en: "First Place, Scientific Excellence", ar: "المركز الأول في التفوق العلمي" },
      issuer: { en: "Jeddah City", ar: "مدينة جدة" },
      note: {
        en: "Three consecutive years — 2017, 2018, 2019",
        ar: "ثلاث سنوات متتالية — ٢٠١٧، ٢٠١٨، ٢٠١٩",
      },
    },
  ],

  /* TODO(verify): paraphrased from Sarah's own wording ("clarity, efficiency,
     and reliability"). Swap for a line in her voice if she'd prefer. */
  philosophy: {
    en: "Clarity, efficiency, reliability — in that order. A system nobody can follow isn't finished, however clever it is underneath.",
    ar: "الوضوح، ثم الكفاءة، ثم الموثوقية — بهذا الترتيب. النظام الذي لا يستطيع أحد تتبّعه ليس مكتملًا مهما كان ذكيًا من الداخل.",
  },
};

/* ── Projects ──────────────────────────────────────────────── */

/* The project catalogue lives in its own module — it's the largest single body
   of content in the app. Re-exported here so every import path stays stable. */
export { PROJECT_CATEGORIES, projects } from "./projects";
export type { Project, ProjectCategory } from "./projects";

/* ── Experience (grouped by organisation) ──────────────────── */

export interface RoleTab {
  id: string;
  label: L;
  responsibilities: L[];
  achievements: L[];
  outcomes: L[];
  photos: string[];
  documents: { title: L; note: L; confidential: boolean; href?: string }[];
}

export interface Organization {
  id: string;
  name: L;
  kind: L;
  period: L;
  summary: L;
  hue: [string, string];
  tabs: RoleTab[];
}

export const organizations: Organization[] = [
  {
    /* Listed first: her only formal cooperative training, and the largest team
       she's led. Everything below it is student-organisation work. */
    id: "edvia",
    name: {
      en: "Edvia Program — Deanship of E-Learning & Distance Education",
      ar: "برنامج Edvia — عمادة التعلّم الإلكتروني والتعليم عن بُعد",
    },
    kind: { en: "Cooperative Training · King Abdulaziz University", ar: "تدريب تعاوني · جامعة الملك عبدالعزيز" },
    period: { en: "2026", ar: "٢٠٢٦" },
    summary: {
      en: "Led a 12-student team across three tracks — Programming & Automation, Artificial Intelligence, and Digital Content Generation — while working hands-on in two of them and overseeing the third.",
      ar: "قدت فريقًا من ١٢ طالبًا عبر ثلاثة مسارات — البرمجة والأتمتة، والذكاء الاصطناعي، وإنتاج المحتوى الرقمي — مع مشاركة عملية في مسارين والإشراف على الثالث.",
    },
    hue: ["#34d399", "#0f766e"],
    tabs: [
      {
        id: "leadership",
        label: { en: "Team Leadership", ar: "قيادة الفريق" },
        responsibilities: [
          {
            en: "Led a 12-student team split across Programming & Automation, Artificial Intelligence, and Digital Content Generation.",
            ar: "قيادة فريق من ١٢ طالبًا موزّعين على مسارات البرمجة والأتمتة والذكاء الاصطناعي وإنتاج المحتوى الرقمي.",
          },
          {
            en: "Contributed directly to two tracks while overseeing the third, rather than managing at a distance.",
            ar: "المساهمة العملية في مسارين مع الإشراف على الثالث، بدلًا من الإدارة عن بُعد.",
          },
        ],
        achievements: [
          {
            en: "Coordinated three parallel workstreams to a single delivery for the Deanship.",
            ar: "تنسيق ثلاثة مسارات متوازية وصولًا إلى تسليم موحّد للعمادة.",
          },
        ],
        outcomes: [],
        photos: [],
        documents: [
          {
            title: { en: "Project Files", ar: "ملفات المشروع" },
            note: {
              en: "Documentation and deliverables from the training period.",
              ar: "الوثائق والمخرجات من فترة التدريب.",
            },
            confidential: false,
            href: "https://drive.google.com/drive/folders/1OnhNoTJ11Hcx9-n26n6ZXvaO9IkyiLMQ",
          },
        ],
      },
      {
        id: "programming",
        label: { en: "Programming & Automation", ar: "البرمجة والأتمتة" },
        responsibilities: [
          {
            en: "Worked on the Course Evaluation and Development System from analysis through implementation.",
            ar: "العمل على نظام تقييم وتطوير المقررات من مرحلة التحليل حتى التنفيذ.",
          },
          {
            en: "Reviewed and refined the SRS and PRD, analysed functional and non-functional requirements, defined user roles and permissions, and prepared user stories.",
            ar: "مراجعة وتحسين وثيقتَي SRS وPRD، وتحليل المتطلبات الوظيفية وغير الوظيفية، وتحديد أدوار المستخدمين وصلاحياتهم، وإعداد قصص المستخدم.",
          },
          {
            en: "Reviewed system workflows, architecture, engineering diagrams, API specifications, hosting requirements and the implementation plan.",
            ar: "مراجعة مسارات العمل والمعمارية والمخططات الهندسية ومواصفات واجهات البرمجة ومتطلبات الاستضافة وخطة التنفيذ.",
          },
        ],
        achievements: [
          {
            en: "Built and refined the system interfaces in HTML, CSS and JavaScript, then moved them into Visual Studio for integration.",
            ar: "بناء واجهات النظام وتحسينها بلغات HTML وCSS وJavaScript، ثم نقلها إلى Visual Studio للتكامل.",
          },
          {
            en: "Started back-end development in C# and ASP.NET, with the project managed and shared through GitHub.",
            ar: "بدء تطوير الواجهة الخلفية بلغة C# وإطار ASP.NET، مع إدارة المشروع ومشاركته عبر GitHub.",
          },
        ],
        outcomes: [
          {
            en: "Database and server planning were carried out as part of the overall system architecture.",
            ar: "أُنجز تخطيط قاعدة البيانات والخوادم كجزء من معمارية النظام الشاملة.",
          },
        ],
        photos: [],
        documents: [],
      },
      {
        id: "ai",
        label: { en: "Artificial Intelligence", ar: "الذكاء الاصطناعي" },
        responsibilities: [
          {
            en: "Oversaw the team's work on AI-powered educational tools and followed their progress throughout development.",
            ar: "الإشراف على عمل الفريق في الأدوات التعليمية المعتمدة على الذكاء الاصطناعي ومتابعة تقدّمه طوال مراحل التطوير.",
          },
        ],
        achievements: [
          {
            en: "The team used ChatGPT, Claude Code and GitHub to build educational AI solutions.",
            ar: "استخدم الفريق ChatGPT وClaude Code وGitHub لبناء حلول تعليمية بالذكاء الاصطناعي.",
          },
        ],
        outcomes: [],
        photos: [],
        documents: [],
      },
      {
        id: "content",
        label: { en: "Digital Content Generation", ar: "إنتاج المحتوى الرقمي" },
        responsibilities: [
          {
            en: "Produced digital learning content for university courses, including educational videos and course materials.",
            ar: "إنتاج محتوى تعليمي رقمي للمقررات الجامعية، يشمل مقاطع فيديو تعليمية ومواد دراسية.",
          },
          {
            en: "Handled slide preparation, script writing, AI-assisted voice-over with ElevenLabs, and visual content in PowerPoint and Canva.",
            ar: "إعداد الشرائح وكتابة النصوص والتعليق الصوتي بمساعدة ElevenLabs، وإنتاج المحتوى البصري عبر PowerPoint وCanva.",
          },
          {
            en: "Used ChatGPT, Gemini and Microsoft Copilot to support content generation.",
            ar: "استخدام ChatGPT وGemini وMicrosoft Copilot لدعم إنتاج المحتوى.",
          },
        ],
        achievements: [
          {
            en: "Tested and reviewed the Video Evaluation and Development System, supporting assessment of educational video content.",
            ar: "اختبار ومراجعة نظام تقييم وتطوير الفيديو، بما يدعم تقييم المحتوى المرئي التعليمي.",
          },
        ],
        outcomes: [],
        photos: [],
        documents: [],
      },
    ],
  },
  {
    id: "kau",
    name: { en: "King Abdulaziz University", ar: "جامعة الملك عبدالعزيز" },
    kind: { en: "University · Technical & Leadership", ar: "الجامعة · تقني وقيادي" },
    period: { en: "2023 — 2025", ar: "٢٠٢٣ — ٢٠٢٥" },
    summary: {
      en: "Two parallel tracks at KAU: building software and database systems on the technical side, and leading public relations and content on the organisational side.",
      ar: "مساران متوازيان في الجامعة: بناء أنظمة البرمجيات وقواعد البيانات تقنيًا، وقيادة العلاقات العامة والمحتوى تنظيميًا.",
    },
    hue: ["#60a5fa", "#a78bfa"],
    tabs: [
      {
        id: "software-db",
        label: { en: "Software & Database", ar: "البرمجيات وقواعد البيانات" },
        responsibilities: [
          {
            en: "Designed and developed full-scale software systems across coursework and projects.",
            ar: "تصميم وتطوير أنظمة برمجية متكاملة ضمن المقررات والمشاريع.",
          },
          {
            en: "Architected N-tier system structures and normalised relational databases to 3NF.",
            ar: "بناء هياكل أنظمة متعددة الطبقات وتطبيع قواعد البيانات العلائقية حتى الصورة الثالثة.",
          },
          {
            en: "Wrote and executed complex SQL queries against those schemas.",
            ar: "كتابة وتنفيذ استعلامات SQL معقّدة على تلك المخططات.",
          },
        ],
        achievements: [
          {
            en: "3 full-scale software systems delivered, improving data organisation and system reliability by ≈40% over manual or fragmented processes.",
            ar: "تسليم ٣ أنظمة برمجية متكاملة، مع تحسين تنظيم البيانات وموثوقية النظام بنحو ٤٠٪ مقارنة بالعمليات اليدوية أو المجزأة.",
          },
          {
            en: "≈35% reduction in data redundancy through 3NF normalisation.",
            ar: "خفض تكرار البيانات بنحو ٣٥٪ عبر التطبيع للصورة الثالثة.",
          },
          {
            en: "20+ complex SQL queries, improving retrieval speed and accuracy by ≈30%.",
            ar: "أكثر من ٢٠ استعلامًا معقّدًا، مع تحسين سرعة الاسترجاع ودقته بنحو ٣٠٪.",
          },
        ],
        outcomes: [
          {
            en: "Structured schemas and layered architecture became the default approach across later projects.",
            ar: "أصبحت المخططات المنظّمة والمعمارية الطبقية النهج المعتمد في المشاريع اللاحقة.",
          },
        ],
        photos: [],
        documents: [],
      },
      {
        id: "pr-content",
        label: { en: "Public Relations & Content", ar: "العلاقات العامة والمحتوى" },
        responsibilities: [
          {
            en: "Led public relations and content initiatives across 3+ student and professional organisations.",
            ar: "قيادة مبادرات العلاقات العامة والمحتوى في أكثر من ٣ منظمات طلابية ومهنية.",
          },
          {
            en: "Collaborated with multidisciplinary teams across technical, media, and operations functions.",
            ar: "التعاون مع فرق متعددة التخصصات في المسارات التقنية والإعلامية والتشغيلية.",
          },
        ],
        achievements: [
          {
            en: "Produced and reviewed 30+ pieces of written content — announcements, competition materials, and initiative content.",
            ar: "إنتاج ومراجعة أكثر من ٣٠ مادة مكتوبة — إعلانات ومواد مسابقات ومحتوى مبادرات.",
          },
          {
            en: "≈25% improvement in internal communication efficiency and response clarity.",
            ar: "تحسين كفاءة التواصل الداخلي ووضوح الردود بنحو ٢٥٪.",
          },
        ],
        outcomes: [
          {
            en: "Supported multiple events and initiatives annually across the organisations involved.",
            ar: "دعم عدة فعاليات ومبادرات سنويًا عبر المنظمات المعنية.",
          },
        ],
        photos: [],
        documents: [],
      },
    ],
  },
  {
    id: "manufacturing-community",
    name: { en: "Manufacturing Community", ar: "مجتمع التصنيع" },
    kind: {
      en: "Head of Public Relations · Vice Head of HR",
      ar: "رئيسة العلاقات العامة · نائبة رئيس الموارد البشرية",
    },
    period: { en: "2025 — 2026", ar: "2025 — 2026" },
    summary: {
      en: "Leading external relations for the community — sponsorships, partner coordination, and the training and site-visit programme that connects students to real working environments.",
      ar: "قيادة العلاقات الخارجية للمجتمع — الرعايات وتنسيق الشركاء وبرنامج التدريب والزيارات الذي يربط الطلاب ببيئات العمل الحقيقية.",
    },
    hue: ["#fbbf24", "#f97316"],
    tabs: [
      {
        id: "pr",
        label: { en: "Public Relations", ar: "العلاقات العامة" },
        responsibilities: [
          {
            en: "Prepare sponsorship booklets for the Manufacturing Community.",
            ar: "إعداد ملفات الرعاية لمجتمع التصنيع.",
          },
          {
            en: "Coordinate with organisations and entities to deliver training camps and workshops for students.",
            ar: "التنسيق مع الجهات والمنظمات لتنفيذ معسكرات تدريبية وورش عمل للطلاب.",
          },
          {
            en: "Organise student visits to companies to introduce them to real work environments.",
            ar: "تنظيم زيارات طلابية للشركات لتعريفهم ببيئات العمل الحقيقية.",
          },
          {
            en: "Coordinate the community's participation and presence at exhibitions and events.",
            ar: "تنسيق مشاركة المجتمع وحضوره في المعارض والفعاليات.",
          },
          {
            en: "Manage communication between the community and external partners.",
            ar: "إدارة التواصل بين المجتمع والشركاء الخارجيين.",
          },
        ],
        achievements: [],
        outcomes: [],
        photos: [],
        documents: [
          {
            title: { en: "Sponsorship Booklet", ar: "ملف الرعاية" },
            note: {
              en: "Partner-facing sponsorship package prepared for the Manufacturing Community.",
              ar: "حزمة رعاية موجّهة للشركاء أُعدّت لمجتمع التصنيع.",
            },
            confidential: true,
          },
        ],
      },
      {
        id: "human-resources",
        label: { en: "Human Resources", ar: "الموارد البشرية" },
        responsibilities: [
          {
            en: "Vice Head of Human Resources, February – July 2025.",
            ar: "نائبة رئيس الموارد البشرية، فبراير – يوليو 2025.",
          },
          {
            en: "Supported member recruitment and internal HR processes.",
            ar: "دعم استقطاب الأعضاء وعمليات الموارد البشرية الداخلية.",
          },
          {
            en: "Collected and organised member data, and supported team placement and onboarding.",
            ar: "جمع وتنظيم بيانات الأعضاء، ودعم توزيع الفرق وتأهيل الأعضاء الجدد.",
          },
        ],
        achievements: [
          {
            en: "Conducted around 50 interviews for member recruitment.",
            ar: "إجراء نحو 50 مقابلة لاستقطاب الأعضاء.",
          },
          {
            en: "Contributed to member and team evaluation mechanisms and performance follow-up processes.",
            ar: "المساهمة في آليات تقييم الأعضاء والفرق ومتابعة الأداء.",
          },
          {
            en: "Helped develop internal policies and a Code of Conduct clarifying expectations, responsibilities and professional behaviour.",
            ar: "المساهمة في وضع السياسات الداخلية وميثاق السلوك المهني الذي يوضح التوقعات والمسؤوليات والسلوك المهني.",
          },
        ],
        outcomes: [
          {
            en: "Expectations and responsibilities became explicit rather than assumed across the team.",
            ar: "أصبحت التوقعات والمسؤوليات صريحة داخل الفريق بدلًا من كونها مفترضة.",
          },
        ],
        photos: ["/images/events/hr-1.jpeg", "/images/events/hr-2.jpeg"],
        documents: [
          {
            title: { en: "Code of Conduct", ar: "ميثاق السلوك المهني" },
            note: {
              en: "Internal policy document setting out expectations and professional behaviour.",
              ar: "وثيقة سياسات داخلية تحدد التوقعات والسلوك المهني.",
            },
            confidential: true,
          },
        ],
      },
    ],
  },
  {
    id: "techhub25",
    name: { en: "TechHub25 Exhibition", ar: "معرض TechHub25" },
    kind: { en: "Public Relations Team", ar: "فريق العلاقات العامة" },
    period: { en: "Aug 2025 — Present", ar: "أغسطس ٢٠٢٥ — حتى الآن" },
    summary: {
      en: "Securing exhibition sponsorships and automating partner outreach — roughly 700 entities contacted through an n8n workflow rather than by hand.",
      ar: "تأمين رعايات المعرض وأتمتة التواصل مع الشركاء — نحو ٧٠٠ جهة تم التواصل معها عبر مسار آلي في n8n بدلًا من العمل اليدوي.",
    },
    hue: ["#2dd4bf", "#38bdf8"],
    tabs: [
      {
        id: "sponsorship",
        label: { en: "Sponsorship", ar: "الرعايات" },
        responsibilities: [
          {
            en: "Coordinate with companies and organisations to secure exhibition sponsorships.",
            ar: "التنسيق مع الشركات والجهات لتأمين رعايات المعرض.",
          },
          {
            en: "Support the sponsorship signing and communication process.",
            ar: "دعم عملية توقيع الرعايات والتواصل المصاحب لها.",
          },
        ],
        achievements: [],
        outcomes: [],
        photos: [],
        documents: [
          {
            title: { en: "Sponsorship Agreements", ar: "اتفاقيات الرعاية" },
            note: {
              en: "Signed partner agreements handled during the sponsorship process.",
              ar: "اتفاقيات شركاء موقّعة جرى التعامل معها ضمن عملية الرعاية.",
            },
            confidential: true,
          },
        ],
      },
      {
        id: "automation",
        label: { en: "Automation", ar: "الأتمتة" },
        responsibilities: [
          {
            en: "Build outreach automation using n8n to replace manual messaging.",
            ar: "بناء أتمتة للتواصل باستخدام n8n بدلًا من المراسلة اليدوية.",
          },
        ],
        achievements: [
          {
            en: "Automated and sent outreach messages to approximately 700 entities.",
            ar: "أتمتة وإرسال رسائل تواصل إلى نحو ٧٠٠ جهة.",
          },
        ],
        outcomes: [
          {
            en: "Improved outreach efficiency and made response tracking possible at that volume.",
            ar: "تحسين كفاءة التواصل وإتاحة تتبّع الردود عند هذا الحجم.",
          },
        ],
        photos: [],
        documents: [],
      },
    ],
  },
  {
    id: "world-space-week",
    name: { en: "World Space Week Exhibition", ar: "معرض أسبوع الفضاء العالمي" },
    kind: { en: "Planning Committee", ar: "لجنة التخطيط" },
    period: { en: "Aug — Oct 2025", ar: "أغسطس — أكتوبر ٢٠٢٥" },
    summary: {
      en: "Planning workshops, seminars, and exhibition scheduling for World Space Week.",
      ar: "تخطيط الورش والندوات وجدولة المعرض لأسبوع الفضاء العالمي.",
    },
    hue: ["#818cf8", "#c084fc"],
    tabs: [
      {
        id: "planning",
        label: { en: "Planning", ar: "التخطيط" },
        responsibilities: [
          {
            en: "Plan and organise workshops and seminars for World Space Week.",
            ar: "تخطيط وتنظيم الورش والندوات لأسبوع الفضاء العالمي.",
          },
          {
            en: "Coordinate exhibition schedules and event activities.",
            ar: "تنسيق جداول المعرض وأنشطة الفعالية.",
          },
          {
            en: "Support the overall planning and execution of the exhibition.",
            ar: "دعم التخطيط العام وتنفيذ المعرض.",
          },
        ],
        achievements: [],
        outcomes: [],
        photos: [],
        documents: [],
      },
    ],
  },
  {
    id: "microsoft-club",
    name: { en: "Microsoft Club — KAU", ar: "نادي مايكروسوفت — جامعة الملك عبدالعزيز" },
    kind: { en: "Competitions Committee · Content Writer", ar: "لجنة المسابقات · كاتبة محتوى" },
    period: { en: "Sep 2024 — Jul 2025", ar: "سبتمبر ٢٠٢٤ — يوليو ٢٠٢٥" },
    summary: {
      en: "Writing competition and event content for the club, and supporting participant engagement.",
      ar: "كتابة محتوى المسابقات والفعاليات للنادي، ودعم تفاعل المشاركين.",
    },
    hue: ["#34d399", "#22d3ee"],
    tabs: [
      {
        id: "content",
        label: { en: "Content", ar: "المحتوى" },
        responsibilities: [
          {
            en: "Write content for competitions and related events.",
            ar: "كتابة محتوى المسابقات والفعاليات المرتبطة بها.",
          },
          {
            en: "Support promotional content and participant engagement.",
            ar: "دعم المحتوى الترويجي وتفاعل المشاركين.",
          },
          {
            en: "Collaborate with committee members to keep communication clear and effective.",
            ar: "التعاون مع أعضاء اللجنة لضمان تواصل واضح وفعّال.",
          },
        ],
        achievements: [],
        outcomes: [],
        photos: [],
        documents: [],
      },
    ],
  },
];

/* ── Impact ────────────────────────────────────────────────── */

/**
 * Every figure here traces back to Sarah's CV or role descriptions.
 * Don't add a number that can't be pointed at a source.
 */
export interface Stat {
  id: string;
  label: L;
  value: number;
  suffix?: string;
  prefix?: string;
  hue: [string, string];
}

export const stats: Stat[] = [
  {
    id: "projects",
    label: { en: "Technical Projects", ar: "مشاريع تقنية" },
    value: 14,
    hue: ["#34d399", "#22d3ee"],
  },
  {
    /* The Edvia cooperative training: 12 students across three tracks. */
    id: "team",
    label: { en: "Largest Team Led", ar: "أكبر فريق قُدته" },
    value: 12,
    hue: ["#34d399", "#0f766e"],
  },
  {
    id: "systems",
    label: { en: "Full-Scale Systems Built", ar: "أنظمة متكاملة مبنية" },
    value: 3,
    hue: ["#60a5fa", "#a78bfa"],
  },
  {
    id: "orgs",
    label: { en: "Organizations & Committees", ar: "جهات ولجان" },
    value: 6,
    hue: ["#fbbf24", "#f97316"],
  },
  {
    id: "outreach",
    label: { en: "Entities Reached via Automation", ar: "جهات تم التواصل معها آليًا" },
    value: 700,
    hue: ["#2dd4bf", "#38bdf8"],
  },
  {
    id: "content",
    label: { en: "Content Pieces Produced", ar: "مواد محتوى منتجة" },
    value: 30,
    suffix: "+",
    hue: ["#f472b6", "#a78bfa"],
  },
  {
    id: "queries",
    label: { en: "Complex SQL Queries", ar: "استعلامات SQL معقّدة" },
    value: 20,
    suffix: "+",
    hue: ["#c084fc", "#f0abfc"],
  },
  {
    id: "training",
    label: { en: "AI Training Hours", ar: "ساعات تدريب ذكاء اصطناعي" },
    value: 40,
    hue: ["#fcd34d", "#fb923c"],
  },
  {
    id: "awards",
    label: { en: "Excellence Awards", ar: "جوائز تفوّق" },
    value: 3,
    hue: ["#818cf8", "#38bdf8"],
  },
  {
    id: "certificates",
    label: { en: "Certificates Earned", ar: "شهادات حاصلة عليها" },
    value: 24,
    hue: ["#a78bfa", "#7c3aed"],
  },
  {
    /* 100 + 48 + 40 from the National Volunteer Platform, plus 40 for
       IEEEXtreme 18.0 — every hour backed by a certificate in the app. */
    id: "volunteer",
    label: { en: "Volunteer Hours", ar: "ساعات تطوعية" },
    value: 228,
    hue: ["#2dd4bf", "#0d9488"],
  },
];

/* ── Skills ────────────────────────────────────────────────── */

/* Skills live in their own module alongside the toolkit list. */
export { professionalSkills, skillsIntro, technicalSkills, toolkit } from "./skills";
export type { SkillGroup, Tool } from "./skills";

/* ── Gallery ───────────────────────────────────────────────── */

export interface GalleryItem {
  id: string;
  src: string;
  caption: L;
  tag: L;
  hue: [string, string];
}

/* Entries are pre-seeded against Sarah's real activities — add `src` paths as
   the photos arrive and each one starts rendering automatically. */
/* Photos from Manufacturing Community events, all coordinated by Sarah.
   The Gallery app hides itself automatically while this list has no real
   `src` values — see lib/apps-visible.ts. */
export const gallery: GalleryItem[] = [
  {
    id: "bupa-1",
    src: "/images/events/bupa-1.jpeg",
    caption: { en: "Bupa Arabia company visit", ar: "زيارة شركة بوبا العربية" },
    tag: { en: "Visits", ar: "زيارات" },
    hue: ["#38bdf8", "#0284c7"],
  },
  {
    id: "bupa-2",
    src: "/images/events/bupa-2.jpeg",
    caption: { en: "Bupa Arabia company visit", ar: "زيارة شركة بوبا العربية" },
    tag: { en: "Visits", ar: "زيارات" },
    hue: ["#38bdf8", "#0284c7"],
  },
  {
    id: "bupa-3",
    src: "/images/events/bupa-3.jpeg",
    caption: { en: "Bupa Arabia company visit", ar: "زيارة شركة بوبا العربية" },
    tag: { en: "Visits", ar: "زيارات" },
    hue: ["#38bdf8", "#0284c7"],
  },
  {
    id: "robocon-1",
    src: "/images/events/robocon-1.jpeg",
    caption: { en: "ROBOCON 2025 — PathBot robotics camp", ar: "روبوكون 2025 — معسكر PathBot" },
    tag: { en: "Camps", ar: "معسكرات" },
    hue: ["#a78bfa", "#6d28d9"],
  },
  {
    id: "robocon-2",
    src: "/images/events/robocon-2.jpeg",
    caption: { en: "ROBOCON 2025 — PathBot robotics camp", ar: "روبوكون 2025 — معسكر PathBot" },
    tag: { en: "Camps", ar: "معسكرات" },
    hue: ["#a78bfa", "#6d28d9"],
  },
  {
    id: "robocon-3",
    src: "/images/events/robocon-3.jpeg",
    caption: { en: "ROBOCON 2025 — PathBot robotics camp", ar: "روبوكون 2025 — معسكر PathBot" },
    tag: { en: "Camps", ar: "معسكرات" },
    hue: ["#a78bfa", "#6d28d9"],
  },
  {
    id: "printing3d-1",
    src: "/images/events/printing3d-1.jpeg",
    caption: { en: "3D printing camp", ar: "معسكر الطباعة ثلاثية الأبعاد" },
    tag: { en: "Camps", ar: "معسكرات" },
    hue: ["#f59e0b", "#c2410c"],
  },
  {
    id: "printing3d-2",
    src: "/images/events/printing3d-2.jpeg",
    caption: { en: "3D printing camp", ar: "معسكر الطباعة ثلاثية الأبعاد" },
    tag: { en: "Camps", ar: "معسكرات" },
    hue: ["#f59e0b", "#c2410c"],
  },
  {
    id: "printing3d-3",
    src: "/images/events/printing3d-3.jpeg",
    caption: { en: "3D printing camp", ar: "معسكر الطباعة ثلاثية الأبعاد" },
    tag: { en: "Camps", ar: "معسكرات" },
    hue: ["#f59e0b", "#c2410c"],
  },
  {
    id: "kaust-1",
    src: "/images/events/kaust-1.jpeg",
    caption: { en: "KAUST visit", ar: "زيارة كاوست" },
    tag: { en: "Visits", ar: "زيارات" },
    hue: ["#2dd4bf", "#0f766e"],
  },
  {
    id: "kaust-2",
    src: "/images/events/kaust-2.jpeg",
    caption: { en: "KAUST visit", ar: "زيارة كاوست" },
    tag: { en: "Visits", ar: "زيارات" },
    hue: ["#2dd4bf", "#0f766e"],
  },
  {
    id: "kaust-3",
    src: "/images/events/kaust-3.jpeg",
    caption: { en: "KAUST visit", ar: "زيارة كاوست" },
    tag: { en: "Visits", ar: "زيارات" },
    hue: ["#2dd4bf", "#0f766e"],
  },
  {
    id: "identity-1",
    src: "/images/events/identity-1.jpeg",
    caption: { en: "Digital Identity camp", ar: "معسكر الهوية الرقمية" },
    tag: { en: "Camps", ar: "معسكرات" },
    hue: ["#818cf8", "#4338ca"],
  },
  {
    id: "identity-2",
    src: "/images/events/identity-2.jpeg",
    caption: { en: "Digital Identity camp", ar: "معسكر الهوية الرقمية" },
    tag: { en: "Camps", ar: "معسكرات" },
    hue: ["#818cf8", "#4338ca"],
  },
  {
    id: "identity-3",
    src: "/images/events/identity-3.jpeg",
    caption: { en: "Digital Identity camp", ar: "معسكر الهوية الرقمية" },
    tag: { en: "Camps", ar: "معسكرات" },
    hue: ["#818cf8", "#4338ca"],
  },
  {
    id: "gypsum-1",
    src: "/images/events/gypsum-1.png",
    caption: { en: "Gypsum carving workshop — National Day 95", ar: "ورشة النحت على الجبس — اليوم الوطني 95" },
    tag: { en: "Workshops", ar: "ورش" },
    hue: ["#34d399", "#047857"],
  },
  {
    id: "gypsum-2",
    src: "/images/events/gypsum-2.png",
    caption: { en: "Gypsum carving workshop — National Day 95", ar: "ورشة النحت على الجبس — اليوم الوطني 95" },
    tag: { en: "Workshops", ar: "ورش" },
    hue: ["#34d399", "#047857"],
  },
  {
    id: "gypsum-3",
    src: "/images/events/gypsum-3.png",
    caption: { en: "Gypsum carving workshop — National Day 95", ar: "ورشة النحت على الجبس — اليوم الوطني 95" },
    tag: { en: "Workshops", ar: "ورش" },
    hue: ["#34d399", "#047857"],
  },
  {
    id: "johnson-1",
    src: "/images/events/johnson-1.jpeg",
    caption: { en: "Johnson Controls Arabia factory visit", ar: "زيارة مصنع جونسون كنترولز العربية" },
    tag: { en: "Visits", ar: "زيارات" },
    hue: ["#fbbf24", "#b45309"],
  },
  {
    id: "johnson-2",
    src: "/images/events/johnson-2.jpeg",
    caption: { en: "Johnson Controls Arabia factory visit", ar: "زيارة مصنع جونسون كنترولز العربية" },
    tag: { en: "Visits", ar: "زيارات" },
    hue: ["#fbbf24", "#b45309"],
  },
  {
    id: "johnson-3",
    src: "/images/events/johnson-3.jpeg",
    caption: { en: "Johnson Controls Arabia factory visit", ar: "زيارة مصنع جونسون كنترولز العربية" },
    tag: { en: "Visits", ar: "زيارات" },
    hue: ["#fbbf24", "#b45309"],
  },
  {
    id: "moon-1",
    src: "/images/events/moon-1.jpeg",
    caption: { en: "Factories on the Moon session", ar: "جلسة مصانع على القمر" },
    tag: { en: "Sessions", ar: "جلسات" },
    hue: ["#c084fc", "#6b21a8"],
  },
  {
    id: "moon-2",
    src: "/images/events/moon-2.jpeg",
    caption: { en: "Factories on the Moon session", ar: "جلسة مصانع على القمر" },
    tag: { en: "Sessions", ar: "جلسات" },
    hue: ["#c084fc", "#6b21a8"],
  },
  {
    id: "lego-1",
    src: "/images/events/lego-1.jpeg",
    caption: { en: "LEGO Spike Prime robotics workshop", ar: "ورشة الروبوتات LEGO Spike Prime" },
    tag: { en: "Workshops", ar: "ورش" },
    hue: ["#f472b6", "#be185d"],
  },
  {
    id: "lego-2",
    src: "/images/events/lego-2.jpeg",
    caption: { en: "LEGO Spike Prime robotics workshop", ar: "ورشة الروبوتات LEGO Spike Prime" },
    tag: { en: "Workshops", ar: "ورش" },
    hue: ["#f472b6", "#be185d"],
  },
  {
    id: "lego-3",
    src: "/images/events/lego-3.jpeg",
    caption: { en: "LEGO Spike Prime robotics workshop", ar: "ورشة الروبوتات LEGO Spike Prime" },
    tag: { en: "Workshops", ar: "ورش" },
    hue: ["#f472b6", "#be185d"],
  },
  {
    id: "hr-1",
    src: "/images/events/hr-1.jpeg",
    caption: {
      en: "Human Resources team, Manufacturing Community",
      ar: "فريق الموارد البشرية، مجتمع التصنيع",
    },
    tag: { en: "Team", ar: "الفريق" },
    hue: ["#60a5fa", "#1d4ed8"],
  },
  {
    id: "hr-2",
    src: "/images/events/hr-2.jpeg",
    caption: {
      en: "Human Resources team, Manufacturing Community",
      ar: "فريق الموارد البشرية، مجتمع التصنيع",
    },
    tag: { en: "Team", ar: "الفريق" },
    hue: ["#60a5fa", "#1d4ed8"],
  },
];

/* ── Certificates ──────────────────────────────────────────── */

export type CertificateCategory =
  | "excellence"
  | "training"
  | "courses"
  | "volunteering"
  | "participation";

export interface Certificate {
  id: string;
  category: CertificateCategory;
  title: L;
  issuer: L;
  date: L;
  /** PDF or image under /public — leave undefined for a placeholder preview. */
  file?: string;
  /** Public verification page, where the issuer provides one. */
  verify?: string;
  hue: [string, string];
}

/**
 * Course titles stay in English in both locales — they're proper nouns, and
 * that's how they'd appear on an Arabic CV. Only issuers and dates translate.
 */
export const certificates: Certificate[] = [
  /* ── Academic excellence ──
     Four consecutive years of an "Excellent" GPA, issued by the Deanship of
     Student Affairs. Listed first: it's the strongest academic signal here. */
  ...(
    [
      ["2022-2023", "2022 – 2023"],
      ["2023-2024", "2023 – 2024"],
      ["2024-2025", "2024 – 2025"],
      ["2025-2026", "2025 – 2026"],
    ] as const
  ).map(
    ([slug, label]): Certificate => ({
      id: `excellence-${slug}`,
      category: "excellence",
      title: {
        en: `Certificate of Excellence — ${label}`,
        ar: `شهادة تفوّق — ${label}`,
      },
      issuer: {
        en: "Deanship of Student Affairs · King Abdulaziz University",
        ar: "عمادة شؤون الطلاب · جامعة الملك عبدالعزيز",
      },
      date: {
        en: `Academic year ${label} · GPA "Excellent"`,
        ar: `العام الجامعي ${label} · تقدير «ممتاز»`,
      },
      file: `/certificates/excellence-${slug}.pdf`,
      hue: ["#fde68a", "#d97706"],
    }),
  ),

  /* ── Flagship training ── */
  {
    id: "kaust-ai",
    category: "training",
    title: {
      en: "Introductory Artificial Intelligence Training Program",
      ar: "البرنامج التدريبي التمهيدي في الذكاء الاصطناعي",
    },
    issuer: {
      en: "KAUST Academy · in partnership with NTDP",
      ar: "أكاديمية كاوست · بالشراكة مع المركز الوطني لتنمية القطاع غير الربحي",
    },
    date: { en: "5–9 January 2025 · 40 hours", ar: "5–9 يناير 2025 · 40 ساعة" },
    file: "/certificates/kaust-ai-training.pdf",
    hue: ["#fcd34d", "#fb923c"],
  },

  /* ── Coursera coursework ── */
  {
    id: "coursera-python-basics",
    category: "courses",
    title: { en: "Python Basics", ar: "Python Basics" },
    issuer: { en: "University of Michigan · Coursera", ar: "جامعة ميشيغان · كورسيرا" },
    date: { en: "29 November 2024", ar: "29 نوفمبر 2024" },
    file: "/certificates/coursera-python-basics.pdf",
    verify: "https://coursera.org/verify/39DTNODN2903",
    hue: ["#38bdf8", "#3b82f6"],
  },
  {
    id: "coursera-python-classes",
    category: "courses",
    title: { en: "Python Classes and Inheritance", ar: "Python Classes and Inheritance" },
    issuer: { en: "University of Michigan · Coursera", ar: "جامعة ميشيغان · كورسيرا" },
    date: { en: "29 November 2024", ar: "29 نوفمبر 2024" },
    verify: "https://coursera.org/verify/P2JEY7PHUNJI",
    hue: ["#38bdf8", "#3b82f6"],
  },
  {
    id: "coursera-python-functions",
    category: "courses",
    title: {
      en: "Python Functions, Files, and Dictionaries",
      ar: "Python Functions, Files, and Dictionaries",
    },
    issuer: { en: "University of Michigan · Coursera", ar: "جامعة ميشيغان · كورسيرا" },
    date: { en: "12 December 2024", ar: "12 ديسمبر 2024" },
    file: "/certificates/coursera-python-functions-files.pdf",
    verify: "https://coursera.org/verify/JLC3OEEJTOGE",
    hue: ["#38bdf8", "#3b82f6"],
  },
  {
    id: "coursera-data-collection",
    category: "courses",
    title: {
      en: "Data Collection and Processing with Python",
      ar: "Data Collection and Processing with Python",
    },
    issuer: { en: "University of Michigan · Coursera", ar: "جامعة ميشيغان · كورسيرا" },
    date: { en: "10 December 2024", ar: "10 ديسمبر 2024" },
    verify: "https://coursera.org/verify/OMDJJVQ3LABE",
    hue: ["#38bdf8", "#3b82f6"],
  },
  {
    id: "coursera-intro-data-science",
    category: "courses",
    title: {
      en: "Introduction to Data Science in Python",
      ar: "Introduction to Data Science in Python",
    },
    issuer: { en: "University of Michigan · Coursera", ar: "جامعة ميشيغان · كورسيرا" },
    date: { en: "10 December 2024", ar: "10 ديسمبر 2024" },
    file: "/certificates/coursera-intro-data-science-python.pdf",
    verify: "https://coursera.org/verify/HWRYA9PTD3WA",
    hue: ["#38bdf8", "#3b82f6"],
  },
  {
    id: "coursera-eda-ml",
    category: "courses",
    title: {
      en: "Exploratory Data Analysis for Machine Learning",
      ar: "Exploratory Data Analysis for Machine Learning",
    },
    issuer: { en: "IBM · Coursera", ar: "آي بي إم · كورسيرا" },
    date: { en: "8 December 2024", ar: "8 ديسمبر 2024" },
    verify: "https://coursera.org/verify/BLJ4DHTSZNVY",
    hue: ["#60a5fa", "#2563eb"],
  },
  {
    id: "coursera-supervised-ml",
    category: "courses",
    title: {
      en: "Supervised Machine Learning: Regression",
      ar: "Supervised Machine Learning: Regression",
    },
    issuer: { en: "IBM · Coursera", ar: "آي بي إم · كورسيرا" },
    date: { en: "2 December 2024", ar: "2 ديسمبر 2024" },
    file: "/certificates/coursera-supervised-ml-regression.pdf",
    verify: "https://coursera.org/verify/LL8NUL6MS5WI",
    hue: ["#60a5fa", "#2563eb"],
  },
  {
    id: "coursera-linear-algebra",
    category: "courses",
    title: {
      en: "Linear Algebra for Machine Learning and Data Science",
      ar: "Linear Algebra for Machine Learning and Data Science",
    },
    issuer: { en: "DeepLearning.AI · Coursera", ar: "ديب ليرننج دوت أيه آي · كورسيرا" },
    date: { en: "2 December 2024", ar: "2 ديسمبر 2024" },
    file: "/certificates/coursera-linear-algebra-ml.pdf",
    verify: "https://coursera.org/verify/DLTOTGD95IRV",
    hue: ["#f472b6", "#e11d48"],
  },
  {
    id: "coursera-improving-dnn",
    category: "courses",
    title: {
      en: "Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization",
      ar: "Improving Deep Neural Networks",
    },
    issuer: { en: "DeepLearning.AI · Coursera", ar: "ديب ليرننج دوت أيه آي · كورسيرا" },
    date: { en: "2 December 2024", ar: "2 ديسمبر 2024" },
    verify: "https://coursera.org/verify/ITSKWLVA6JQW",
    hue: ["#f472b6", "#e11d48"],
  },
  {
    id: "ja-sustainable-business",
    category: "courses",
    title: {
      en: "Building Sustainable Business Projects",
      ar: "بناء مشاريع تجارية مستدامة",
    },
    issuer: { en: "JA Worldwide", ar: "مؤسسة إنجاز العالمية" },
    date: { en: "13 April 2025", ar: "13 أبريل 2025" },
    file: "/certificates/ja-worldwide-sustainable-business.pdf",
    hue: ["#34d399", "#059669"],
  },

  /* ── Volunteering ── */
  {
    id: "volunteer-100",
    category: "volunteering",
    title: { en: "Volunteering — 100 hours", ar: "شهادة تطوع — 100 ساعة" },
    issuer: {
      en: "National Volunteer Platform",
      ar: "المنصة الوطنية للعمل التطوعي",
    },
    date: { en: "7 July – 8 August 2024", ar: "7 يوليو – 8 أغسطس 2024" },
    file: "/certificates/volunteer-100-hours.pdf",
    hue: ["#2dd4bf", "#0d9488"],
  },
  {
    id: "volunteer-48",
    category: "volunteering",
    title: { en: "Volunteering — 48 hours", ar: "شهادة تطوع — 48 ساعة" },
    issuer: {
      en: "National Volunteer Platform",
      ar: "المنصة الوطنية للعمل التطوعي",
    },
    date: { en: "29 May – 5 June 2025", ar: "29 مايو – 5 يونيو 2025" },
    file: "/certificates/volunteer-48-hours.pdf",
    hue: ["#2dd4bf", "#0d9488"],
  },
  {
    id: "volunteer-40",
    category: "volunteering",
    title: { en: "Volunteering — 40 hours", ar: "شهادة تطوع — 40 ساعة" },
    issuer: {
      en: "National Volunteer Platform",
      ar: "المنصة الوطنية للعمل التطوعي",
    },
    date: { en: "27 June – 1 July 2025", ar: "27 يونيو – 1 يوليو 2025" },
    file: "/certificates/volunteer-40-hours.pdf",
    hue: ["#2dd4bf", "#0d9488"],
  },
  {
    id: "ieeextreme",
    category: "volunteering",
    title: {
      en: "Certificate of Appreciation — IEEEXtreme 18.0",
      ar: "شهادة شكر وتقدير — IEEEXtreme 18.0",
    },
    issuer: { en: "IEEE Saudi Arabia Section", ar: "قسم IEEE بالمملكة العربية السعودية" },
    date: { en: "31 October 2024 · 40 volunteer hours", ar: "31 أكتوبر 2024 · 40 ساعة تطوعية" },
    file: "/certificates/ieeextreme-18-appreciation.pdf",
    hue: ["#a78bfa", "#7c3aed"],
  },

  /* ── Participation & membership ── */
  {
    /* Corroborates the Head of PR role in the Experience app — same period,
       signed off by the community's supervisor and president. */
    id: "manufacturing-pr-leadership",
    category: "participation",
    title: {
      en: "Certificate of Achievement — Leader of Public Relations",
      ar: "شهادة إنجاز — قائدة قسم العلاقات العامة",
    },
    issuer: {
      en: "Manufacturing Community",
      ar: "مجتمع التصنيع",
    },
    date: { en: "February – December 2025", ar: "فبراير – ديسمبر 2025" },
    file: "/certificates/manufacturing-pr-leadership.pdf",
    hue: ["#fbbf24", "#ea580c"],
  },
  {
    id: "microsoft-club-membership",
    category: "participation",
    title: { en: "Microsoft Club Membership", ar: "شهادة عضوية نادي مايكروسوفت" },
    issuer: {
      en: "Deanship of Student Affairs · King Abdulaziz University",
      ar: "عمادة شؤون الطلاب · جامعة الملك عبدالعزيز",
    },
    date: { en: "Academic year 1446 AH", ar: "العام الدراسي 1446 هـ" },
    file: "/certificates/microsoft-club-membership.pdf",
    hue: ["#fbbf24", "#f59e0b"],
  },
  {
    id: "microsoft-club-workshop",
    category: "participation",
    title: { en: "Workshop Attendance", ar: "شهادة حضور ورشة عمل" },
    issuer: {
      en: "Microsoft Club · King Abdulaziz University",
      ar: "نادي مايكروسوفت · جامعة الملك عبدالعزيز",
    },
    date: { en: "2 March 2024", ar: "2 مارس 2024" },
    file: "/certificates/microsoft-club-workshop.pdf",
    hue: ["#fbbf24", "#f59e0b"],
  },
  {
    id: "microsoft-lsa-neural",
    category: "participation",
    title: {
      en: "Microsoft Learn Student Ambassadors Workshop — Neural Networks",
      ar: "ورشة سفراء مايكروسوفت للطلاب — الشبكات العصبية",
    },
    issuer: {
      en: "Microsoft LSA Club · King Abdulaziz University",
      ar: "نادي سفراء مايكروسوفت · جامعة الملك عبدالعزيز",
    },
    date: { en: "24 May 2024", ar: "24 مايو 2024" },
    file: "/certificates/microsoft-lsa-neural-network.pdf",
    hue: ["#818cf8", "#4f46e5"],
  },
  {
    id: "tamayaz-hackathon",
    category: "participation",
    title: {
      en: "Education Hackathon — 3rd Edition",
      ar: "هاكاثون التعليم — النسخة الثالثة",
    },
    issuer: { en: "Tamayaz Platform", ar: "منصة تميز" },
    date: { en: "17–28 November", ar: "17–28 نوفمبر" },
    file: "/certificates/tamayaz-education-hackathon.pdf",
    hue: ["#c084fc", "#9333ea"],
  },
];

export const CERTIFICATE_CATEGORIES: { id: CertificateCategory; label: L }[] = [
  { id: "excellence", label: { en: "Excellence Certificates", ar: "شهادات التفوّق" } },
  { id: "training", label: { en: "Training", ar: "التدريب" } },
  { id: "courses", label: { en: "Courses", ar: "الدورات" } },
  { id: "volunteering", label: { en: "Volunteering", ar: "التطوع" } },
  {
    id: "participation",
    label: { en: "Participation Certificates", ar: "شهادات المشاركة" },
  },
];

/* ── Resume & contact ──────────────────────────────────────── */

/**
 * Two versions exist — a technical CV and a non-technical one. Both live under
 * /public/resume; the Resume app shows whichever is set as primary.
 */
export const resumes = [
  {
    id: "technical",
    label: { en: "Technical CV", ar: "السيرة الذاتية التقنية" },
    file: "/resume/sarah-alzahrani-technical.pdf",
  },
  {
    id: "non-technical",
    label: { en: "Non-Technical CV", ar: "السيرة الذاتية غير التقنية" },
    file: "/resume/sarah-alzahrani-non-technical.pdf",
  },
];

export const resumeFile = resumes[0].file;

/**
 * TODO(verify): email and phone are confirmed. Replace the LinkedIn and GitHub
 * URLs with Sarah's real profiles, or delete the entries.
 *
 * The phone number is published deliberately — Sarah wants it reachable, and it
 * already appears in both downloadable CVs.
 */
export interface Social {
  id: string;
  label: string;
  handle: string;
  href: string;
  hue: [string, string];
  /** Simple Icons slug, when the brand mark exists. */
  slug?: string;
  /** Lucide icon name used when there's no brand mark. */
  fallback?: string;
}

/* Share/tracking parameters are stripped from these URLs on purpose — the
   `?utm_*` and `?s=&t=` tails are analytics tokens from the mobile share
   sheet, not part of the profile address. */
export const socials: Social[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "sarah-alzahrani-a19945315",
    href: "https://www.linkedin.com/in/sarah-alzahrani-a19945315",
    hue: ["#38bdf8", "#0a66c2"],
    fallback: "Linkedin",
  },
  {
    id: "x",
    label: "X",
    handle: "@programer_sarah",
    href: "https://x.com/programer_sarah",
    hue: ["#e4e4e7", "#71717a"],
    slug: "x",
  },
  {
    id: "email",
    label: "Email",
    handle: "sarahalzahrani1425@gmail.com",
    href: "mailto:sarahalzahrani1425@gmail.com",
    hue: ["#f87171", "#ea4335"],
    slug: "gmail",
  },
  {
    id: "phone",
    label: "Phone",
    handle: "+966 53 440 9479",
    href: "tel:+966534409479",
    hue: ["#a3e635", "#22c55e"],
    fallback: "Phone",
  },
];

/** Where the contact form delivers. Also the Resend account owner's address. */
export const contactEmail = "sarahalzahrani1425@gmail.com";
