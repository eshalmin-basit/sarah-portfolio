export type Locale = "en" | "ar";

/* `badge` is a short glyph rather than a flag emoji: Windows renders no flag
   emoji at all (you get "US"), and a flag is a country, not a language. */
export const LOCALES: {
  code: Locale;
  label: string;
  native: string;
  badge: string;
  dir: "ltr" | "rtl";
}[] = [
  { code: "en", label: "English", native: "English", badge: "En", dir: "ltr" },
  { code: "ar", label: "Arabic", native: "العربية", badge: "ع", dir: "rtl" },
];

const en = {
  os: {
    name: "Sarah OS",
    version: "v1.0",
    tagline: "Interactive portfolio · Computer Science, King Abdulaziz University",
  },
  boot: {
    initializing: "Initializing",
    lines: [
      "Initializing Sarah.exe…",
      "Loading skills…",
      "Compiling projects…",
      "Mapping experiences…",
      "Exploring events & involvement…",
      "Unlocking achievements…",
      "Loading certificates…",
      "Tracing the impact I've made…",
      "Mapping the journey so far…",
      "Preparing your entry into my world…",
      "Ready to explore.",
    ],
    press: "Explore my world",
  },
  lang: {
    title: "Select your language",
    subtitle: "You can change this anytime from the taskbar",
    continue: "Continue",
  },
  desktop: {
    welcome: "Welcome",
    doubleClickHint: "Double-click an icon to open an app",
    tapHint: "Tap an icon to open an app",
  },
  menu: {
    theme: "Appearance",
    language: "Language",
    light: "Light",
    dark: "Dark",
    restart: "Restart Sarah OS",
    closeAll: "Close all windows",
  },
  window: {
    close: "Close",
    minimize: "Minimize",
    maximize: "Maximize",
    restore: "Restore",
  },
  apps: {
    about: "About",
    projects: "Projects",
    experience: "Experience",
    impact: "Impact",
    skills: "Skills",
    gallery: "Gallery",
    certificates: "Certificates",
    resume: "Resume",
    contact: "Contact",
  },
  appDesc: {
    about: "Who I am",
    projects: "What I've built",
    experience: "Where I've worked",
    impact: "Numbers that matter",
    skills: "What I know",
    gallery: "Moments",
    certificates: "Credentials",
    resume: "The one-pager",
    contact: "Say hello",
  },
  common: {
    overview: "Overview",
    problem: "Problem",
    solution: "Solution",
    role: "My Role",
    tech: "Technologies",
    screenshots: "Screenshots",
    demo: "Live Demo",
    github: "GitHub",
    download: "Download",
    preview: "Preview",
    close: "Close",
    back: "Back",
    confidential: "Confidential",
    confidentialNote:
      "The original document cannot be displayed — it belongs to the organization. What you see is a structural representation only.",
    comingSoon: "Content coming soon",
    send: "Send message",
    sending: "Sending…",
    sent: "Message sent",
    name: "Name",
    email: "Email",
    subject: "Subject",
    message: "Message",
  },
};

/* No `as const` here on purpose: the Arabic dictionary must satisfy the same
   *shape*, not the same string literals. */
type Dict = typeof en;

/* Arabic mirrors the English shape exactly. */
const ar: Dict = {
  os: {
    name: "نظام سارة",
    version: "الإصدار ١٫٠",
    tagline: "معرض أعمال تفاعلي · علوم الحاسب، جامعة الملك عبدالعزيز",
  },
  boot: {
    initializing: "جارٍ التشغيل",
    lines: [
      "جارٍ تهيئة Sarah.exe…",
      "جارٍ تحميل المهارات…",
      "جارٍ تجميع المشاريع…",
      "جارٍ رسم خريطة الخبرات…",
      "جارٍ استكشاف الفعاليات والمشاركات…",
      "جارٍ فتح الإنجازات…",
      "جارٍ تحميل الشهادات…",
      "جارٍ تتبّع الأثر الذي صنعته…",
      "جارٍ رسم مسار الرحلة حتى الآن…",
      "جارٍ إعداد دخولك إلى عالمي…",
      "جاهز للاستكشاف.",
    ],
    press: "استكشف عالمي",
  },
  lang: {
    title: "اختر لغتك",
    subtitle: "يمكنك تغييرها في أي وقت من شريط المهام",
    continue: "متابعة",
  },
  desktop: {
    welcome: "أهلاً بك",
    doubleClickHint: "انقر نقرًا مزدوجًا على أي أيقونة لفتح التطبيق",
    tapHint: "اضغط على أي أيقونة لفتح التطبيق",
  },
  menu: {
    theme: "المظهر",
    language: "اللغة",
    light: "فاتح",
    dark: "داكن",
    restart: "إعادة تشغيل النظام",
    closeAll: "إغلاق جميع النوافذ",
  },
  window: {
    close: "إغلاق",
    minimize: "تصغير",
    maximize: "تكبير",
    restore: "استعادة",
  },
  apps: {
    about: "نبذة",
    projects: "المشاريع",
    experience: "الخبرات",
    impact: "الأثر",
    skills: "المهارات",
    gallery: "المعرض",
    certificates: "الشهادات",
    resume: "السيرة الذاتية",
    contact: "تواصل",
  },
  appDesc: {
    about: "من أنا",
    projects: "ما بنيته",
    experience: "أين عملت",
    impact: "أرقام لها معنى",
    skills: "ما أتقنه",
    gallery: "لحظات",
    certificates: "الاعتمادات",
    resume: "الملف التعريفي",
    contact: "قل مرحبًا",
  },
  common: {
    overview: "نظرة عامة",
    problem: "المشكلة",
    solution: "الحل",
    role: "دوري",
    tech: "التقنيات",
    screenshots: "لقطات",
    demo: "عرض مباشر",
    github: "غيت هَب",
    download: "تحميل",
    preview: "معاينة",
    close: "إغلاق",
    back: "رجوع",
    confidential: "سرّي",
    confidentialNote:
      "لا يمكن عرض المستند الأصلي — فهو ملك للجهة. ما تراه هنا تمثيل هيكلي فقط.",
    comingSoon: "المحتوى قريبًا",
    send: "إرسال الرسالة",
    sending: "جارٍ الإرسال…",
    sent: "تم إرسال الرسالة",
    name: "الاسم",
    email: "البريد الإلكتروني",
    subject: "الموضوع",
    message: "الرسالة",
  },
};

export const dictionaries: Record<Locale, Dict> = { en, ar };
export type { Dict };
