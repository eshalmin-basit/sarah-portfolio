import type { L } from "./content";

/**
 * Events Sarah coordinated for the Manufacturing Community, as Head of Public
 * Relations. These live under Experience → the organisation → an event folder,
 * rather than under Projects: they're the output of a role, not standalone work.
 *
 * Photos and coverage come from the community's own account, @manfactringsa.
 * Share tokens (`?s=…&t=…`) are stripped — they're mobile share-sheet analytics,
 * not part of the post address.
 */

export type EventKind = "visit" | "camp" | "workshop" | "session";

export interface OrgEvent {
  id: string;
  /** Organisation this belongs to. */
  org: string;
  kind: EventKind;
  name: L;
  summary: L;
  detail: L;
  date: L;
  hue: [string, string];
  photos: string[];
  posts: string[];
}

export const EVENT_KINDS: { id: EventKind; label: L }[] = [
  { id: "visit", label: { en: "Visits", ar: "زيارات" } },
  { id: "camp", label: { en: "Camps", ar: "معسكرات" } },
  { id: "workshop", label: { en: "Workshops", ar: "ورش" } },
  { id: "session", label: { en: "Sessions", ar: "جلسات" } },
];

const img = (n: string) => `/images/events/${n}`;

export const events: OrgEvent[] = [
  {
    id: "bupa-visit",
    org: "manufacturing-community",
    kind: "visit",
    name: { en: "Bupa Arabia Company Visit", ar: "زيارة شركة بوبا العربية" },
    summary: {
      en: "Inside the health insurance sector",
      ar: "داخل قطاع التأمين الصحي",
    },
    detail: {
      en: "Coordinated a professional visit to Bupa Arabia, giving students the opportunity to explore a real workplace environment and learn more about the health insurance sector while connecting academic learning with industry experience.",
      ar: "نسّقت زيارة مهنية إلى بوبا العربية، أتاحت للطلاب استكشاف بيئة عمل حقيقية والتعرّف على قطاع التأمين الصحي، وربط التعلّم الأكاديمي بالخبرة العملية.",
    },
    date: { en: "April 2025", ar: "أبريل 2025" },
    hue: ["#38bdf8", "#0284c7"],
    photos: [img("bupa-1.jpeg"), img("bupa-2.jpeg"), img("bupa-3.jpeg")],
    posts: ["https://x.com/manfactringsa/status/1917639516535345420"],
  },
  {
    id: "robocon-2025",
    org: "manufacturing-community",
    kind: "camp",
    name: {
      en: "ROBOCON 2025 — PathBot Robotics Camp",
      ar: "روبوكون 2025 — معسكر PathBot للروبوتات",
    },
    summary: {
      en: "Path tracking and voice commands, built by the participants",
      ar: "تتبّع المسار والأوامر الصوتية من صنع المشاركين",
    },
    detail: {
      en: "Coordinated a hands-on robotics camp as part of ROBOCON 2025, in collaboration with Forsah, KAU ECEC, and the KAU Programming Club. Participants designed and programmed robots for path tracking and voice-command response, combining robotics and embedded programming in a practical learning experience.",
      ar: "نسّقت معسكرًا عمليًا للروبوتات ضمن روبوكون 2025، بالتعاون مع فرصة ومركز ECEC بجامعة الملك عبدالعزيز ونادي البرمجة. صمّم المشاركون وبرمجوا روبوتات لتتبّع المسار والاستجابة للأوامر الصوتية، بما يجمع الروبوتات والبرمجة المدمجة في تجربة تعلّم تطبيقية.",
    },
    date: { en: "May 2025", ar: "مايو 2025" },
    hue: ["#a78bfa", "#6d28d9"],
    photos: [img("robocon-1.jpeg"), img("robocon-2.jpeg"), img("robocon-3.jpeg")],
    posts: ["https://x.com/manfactringsa/status/1920570220252705109"],
  },
  {
    id: "3d-printing-camp",
    org: "manufacturing-community",
    kind: "camp",
    name: { en: "3D Printing Camp", ar: "معسكر الطباعة ثلاثية الأبعاد" },
    summary: {
      en: "From first idea to printable model",
      ar: "من الفكرة الأولى إلى نموذج قابل للطباعة",
    },
    detail: {
      en: "Coordinated a three-day 3D printing camp combining theoretical and practical learning. Participants explored the fundamentals of 3D printing, 3D modeling, slicing and print preparation, then applied the process by developing their own designs from initial ideas to printable models.",
      ar: "نسّقت معسكرًا للطباعة ثلاثية الأبعاد على مدى ثلاثة أيام يجمع بين التعلّم النظري والتطبيقي. استكشف المشاركون أساسيات الطباعة ثلاثية الأبعاد والنمذجة والتقطيع وتجهيز الطباعة، ثم طبّقوا ذلك بتطوير تصاميمهم من الفكرة الأولى إلى نماذج قابلة للطباعة.",
    },
    date: { en: "July 2025", ar: "يوليو 2025" },
    hue: ["#f59e0b", "#c2410c"],
    photos: [img("printing3d-1.jpeg"), img("printing3d-2.jpeg"), img("printing3d-3.jpeg")],
    posts: [
      "https://x.com/manfactringsa/status/1944477015131951166",
      "https://x.com/manfactringsa/status/1945540310135632362",
    ],
  },
  {
    id: "kaust-visit",
    org: "manufacturing-community",
    kind: "visit",
    name: {
      en: "King Abdullah University of Science and Technology (KAUST) Visit",
      ar: "زيارة جامعة الملك عبدالله للعلوم والتقنية (كاوست)",
    },
    summary: {
      en: "Research environments in technology, energy and AI",
      ar: "بيئات بحثية في التقنية والطاقة والذكاء الاصطناعي",
    },
    detail: {
      en: "Coordinated a visit to King Abdullah University of Science and Technology, where Manufacturing Community members explored advanced research environments and innovation in technology, energy, and artificial intelligence.",
      ar: "نسّقت زيارة إلى جامعة الملك عبدالله للعلوم والتقنية، استكشف فيها أعضاء مجتمع التصنيع بيئات بحثية متقدمة وابتكارات في التقنية والطاقة والذكاء الاصطناعي.",
    },
    date: { en: "July 2025", ar: "يوليو 2025" },
    hue: ["#2dd4bf", "#0f766e"],
    photos: [img("kaust-1.jpeg"), img("kaust-2.jpeg"), img("kaust-3.jpeg")],
    posts: ["https://x.com/manfactringsa/status/1948046290031354253"],
  },
  {
    id: "digital-identity-camp",
    org: "manufacturing-community",
    kind: "camp",
    name: { en: "Digital Identity Camp", ar: "معسكر الهوية الرقمية" },
    summary: {
      en: "Every participant left with a live personal site",
      ar: "خرج كل مشارك بموقع شخصي منشور",
    },
    detail: {
      en: "Coordinated a three-day camp focused on personal branding and professional digital presence. Participants used Framer to build and launch personal websites showcasing their experience, skills, and career journey, with the camp concluding in a competition for the best personal website. Also coordinated sponsorship support and communication with supporting entities for the camp.",
      ar: "نسّقت معسكرًا على مدى ثلاثة أيام يركّز على العلامة الشخصية والحضور الرقمي المهني. استخدم المشاركون Framer لبناء ونشر مواقع شخصية تعرض خبراتهم ومهاراتهم ومسارهم المهني، واختُتم المعسكر بمسابقة لأفضل موقع شخصي. كما نسّقت دعم الرعاية والتواصل مع الجهات الداعمة للمعسكر.",
    },
    date: { en: "August 2025", ar: "أغسطس 2025" },
    hue: ["#818cf8", "#4338ca"],
    photos: [img("identity-1.jpeg"), img("identity-2.jpeg"), img("identity-3.jpeg")],
    posts: [
      "https://x.com/manfactringsa/status/1955348895141179525",
      "https://x.com/manfactringsa/status/1955711775619383799",
      "https://x.com/manfactringsa/status/1956081380351201571",
    ],
  },
  {
    id: "gypsum-workshop",
    org: "manufacturing-community",
    kind: "workshop",
    name: {
      en: "Gypsum Carving Workshop — Saudi National Day 95",
      ar: "ورشة النحت على الجبس — اليوم الوطني السعودي 95",
    },
    summary: { en: "Craft as part of the national celebration", ar: "الحرفة ضمن الاحتفال الوطني" },
    detail: {
      en: "Coordinated a hands-on gypsum carving workshop as part of Saudi National Day 95 activities. Participants learned basic carving techniques and created artistic gypsum pieces under the guidance of specialists.",
      ar: "نسّقت ورشة عملية للنحت على الجبس ضمن فعاليات اليوم الوطني السعودي 95. تعلّم المشاركون تقنيات النحت الأساسية وأنتجوا قطعًا جبسية فنية بإشراف مختصين.",
    },
    date: { en: "September 2025", ar: "سبتمبر 2025" },
    hue: ["#34d399", "#047857"],
    photos: [img("gypsum-1.png"), img("gypsum-2.png"), img("gypsum-3.png")],
    posts: [
      "https://x.com/manfactringsa/status/1971617566612390301",
      "https://x.com/manfactringsa/status/1972045682958913779",
    ],
  },
  {
    id: "johnson-controls-visit",
    org: "manufacturing-community",
    kind: "visit",
    name: {
      en: "Johnson Controls Arabia Factory Visit",
      ar: "زيارة مصنع جونسون كنترولز العربية",
    },
    summary: { en: "Smart manufacturing on the factory floor", ar: "التصنيع الذكي داخل المصنع" },
    detail: {
      en: "Coordinated a visit to Johnson Controls Arabia, where Manufacturing Community members explored advanced manufacturing technologies and smart solutions used in building and climate control systems.",
      ar: "نسّقت زيارة إلى جونسون كنترولز العربية، استكشف فيها أعضاء مجتمع التصنيع تقنيات تصنيع متقدمة وحلولًا ذكية تُستخدم في أنظمة المباني والتحكم بالمناخ.",
    },
    date: { en: "October 2025", ar: "أكتوبر 2025" },
    hue: ["#fbbf24", "#b45309"],
    photos: [img("johnson-1.jpeg"), img("johnson-2.jpeg"), img("johnson-3.jpeg")],
    posts: ["https://x.com/manfactringsa/status/1978440017056854252"],
  },
  {
    id: "factories-on-the-moon",
    org: "manufacturing-community",
    kind: "session",
    name: {
      en: "Factories on the Moon: From Imagination to Reality",
      ar: "مصانع على القمر: من الخيال إلى الواقع",
    },
    summary: { en: "Manufacturing beyond Earth", ar: "التصنيع خارج الأرض" },
    detail: {
      en: "Coordinated a discussion session exploring the future of manufacturing beyond Earth, combining scientific imagination with practical engineering and highlighting emerging projects, challenges, and possibilities for off-world manufacturing.",
      ar: "نسّقت جلسة نقاش تستكشف مستقبل التصنيع خارج الأرض، تجمع الخيال العلمي بالهندسة التطبيقية وتسلّط الضوء على المشاريع الناشئة والتحديات والإمكانات الممكنة.",
    },
    date: { en: "October 2025", ar: "أكتوبر 2025" },
    hue: ["#c084fc", "#6b21a8"],
    photos: [img("moon-1.jpeg"), img("moon-2.jpeg")],
    posts: ["https://x.com/manfactringsa/status/1980312380048560558"],
  },
  {
    id: "lego-spike-robotics",
    org: "manufacturing-community",
    kind: "workshop",
    name: {
      en: "Robotics: Build Your Robot Using LEGO Spike Prime",
      ar: "الروبوتات: ابنِ روبوتك باستخدام LEGO Spike Prime",
    },
    summary: { en: "Build it, program it, make it work", ar: "ابنِه وبرمجه واجعله يعمل" },
    detail: {
      en: "Coordinated a hands-on robotics workshop where participants built and programmed robots using LEGO Spike Prime, combining basic robotics, programming, and practical problem-solving in an interactive learning experience.",
      ar: "نسّقت ورشة عملية للروبوتات بنى فيها المشاركون روبوتات وبرمجوها باستخدام LEGO Spike Prime، بما يجمع أساسيات الروبوتات والبرمجة وحل المشكلات عمليًا في تجربة تعلّم تفاعلية.",
    },
    date: { en: "November 2025", ar: "نوفمبر 2025" },
    hue: ["#f472b6", "#be185d"],
    photos: [img("lego-1.jpeg"), img("lego-2.jpeg"), img("lego-3.jpeg")],
    posts: ["https://x.com/manfactringsa/status/1984565552526835755"],
  },
  {
    id: "mabani-steel-visit",
    org: "manufacturing-community",
    kind: "visit",
    /* No photos supplied for this one yet — the detail view simply omits the
       photo section rather than showing placeholders. */
    name: {
      en: "Mabani Steel Homes Factory Visit",
      ar: "زيارة مصنع مباني ستيل هومز",
    },
    summary: {
      en: "Steel-based housing and modern construction",
      ar: "الإسكان المعدني وتقنيات البناء الحديثة",
    },
    detail: {
      en: "Coordinated a visit to Mabani Steel Homes Factory, giving participants the opportunity to explore modern construction technologies, steel-based housing solutions, and practical applications within the building sector.",
      ar: "نسّقت زيارة إلى مصنع مباني ستيل هومز، أتاحت للمشاركين استكشاف تقنيات البناء الحديثة وحلول الإسكان المعدني وتطبيقاتها العملية في قطاع البناء.",
    },
    date: { en: "December 2025", ar: "ديسمبر 2025" },
    hue: ["#94a3b8", "#475569"],
    photos: [],
    posts: ["https://x.com/manfactringsa/status/1992649935049896387"],
  },
];

export const eventsForOrg = (org: string) => events.filter((e) => e.org === org);
