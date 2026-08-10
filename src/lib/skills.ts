import type { L } from "./content";

/**
 * Skills are presented as a flat, honest list — no invented proficiency
 * percentages. Sarah supplied the categories; nobody supplied numbers.
 */

export const skillsIntro: L = {
  en: "A collection of technical, creative, and professional skills developed through academic projects, practical experiences, and continuous learning.",
  ar: "مجموعة من المهارات التقنية والإبداعية والمهنية المكتسبة عبر المشاريع الأكاديمية والخبرات العملية والتعلّم المستمر.",
};

export interface SkillGroup {
  id: string;
  label: L;
  /** Optional sub-heading shown under the group title. */
  kicker?: L;
  hue: [string, string];
  items: L[];
}

export const technicalSkills: SkillGroup[] = [
  {
    id: "programming",
    label: { en: "Programming & Development", ar: "البرمجة والتطوير" },
    hue: ["#34d399", "#22d3ee"],
    items: [
      { en: "Java", ar: "جافا" },
      { en: "Python", ar: "بايثون" },
      { en: "JavaScript", ar: "جافاسكربت" },
      { en: "C#", ar: "C#" },
      { en: "HTML & CSS", ar: "HTML وCSS" },
      { en: "SQL", ar: "SQL" },
      { en: "React", ar: "React" },
      { en: "ASP.NET", ar: "ASP.NET" },
    ],
  },
  {
    id: "areas",
    label: { en: "Technical Areas", ar: "المجالات التقنية" },
    hue: ["#60a5fa", "#a78bfa"],
    items: [
      { en: "Web Development", ar: "تطوير الويب" },
      { en: "Database Development", ar: "تطوير قواعد البيانات" },
      { en: "Oracle Database", ar: "قواعد بيانات أوراكل" },
      { en: "Artificial Intelligence", ar: "الذكاء الاصطناعي" },
      { en: "Machine Learning", ar: "تعلّم الآلة" },
      { en: "Software Automation", ar: "أتمتة البرمجيات" },
      { en: "UI/UX Design", ar: "تصميم واجهات وتجربة المستخدم" },
      { en: "3D Modeling", ar: "النمذجة ثلاثية الأبعاد" },
      { en: "Algorithms & Data Structures", ar: "الخوارزميات وهياكل البيانات" },
      { en: "Operating Systems", ar: "أنظمة التشغيل" },
      { en: "Networking", ar: "الشبكات" },
      { en: "Linux", ar: "لينكس" },
    ],
  },
];

/**
 * Split into themed groups rather than one flat list of fifteen. Sarah's
 * non-technical skills carry as much weight as her technical ones — a single
 * undifferentiated tag cloud read as an afterthought next to the categorised
 * technical cards. Same shape, same card treatment, equal billing.
 */
export const professionalSkills: SkillGroup[] = [
  {
    id: "thinking",
    label: { en: "Thinking & Problem Solving", ar: "التفكير وحل المشكلات" },
    hue: ["#f472b6", "#db2777"],
    items: [
      { en: "Analytical Thinking", ar: "التفكير التحليلي" },
      { en: "Problem Analysis", ar: "تحليل المشكلات" },
      { en: "Problem Solving", ar: "حل المشكلات" },
      { en: "Critical Thinking", ar: "التفكير النقدي" },
      { en: "Creative Thinking", ar: "التفكير الإبداعي" },
    ],
  },
  {
    id: "communication",
    label: { en: "Communication & Content", ar: "التواصل والمحتوى" },
    hue: ["#fbbf24", "#ea580c"],
    items: [
      { en: "Communication", ar: "التواصل" },
      { en: "Content Writing", ar: "كتابة المحتوى" },
      { en: "Public Speaking", ar: "التحدث أمام الجمهور" },
      { en: "Presentation Skills", ar: "مهارات العرض والتقديم" },
    ],
  },
  {
    id: "leadership",
    label: { en: "Leadership & Coordination", ar: "القيادة والتنسيق" },
    hue: ["#a78bfa", "#7c3aed"],
    items: [
      { en: "Leadership", ar: "القيادة" },
      { en: "Teamwork", ar: "العمل الجماعي" },
      { en: "Project Planning & Coordination", ar: "تخطيط المشاريع وتنسيقها" },
      { en: "Decision Making", ar: "اتخاذ القرار" },
      { en: "Time Management", ar: "إدارة الوقت وترتيب الأولويات" },
      { en: "Adaptability", ar: "المرونة والتكيّف" },
    ],
  },
];

/* ── Toolkit ───────────────────────────────────────────────── */

/**
 * `slug` refers to a Simple Icons brand mark. Simple Icons has removed the
 * Microsoft, Oracle, Canva, CapCut, MATLAB, Weka and RapidMiner marks following
 * trademark requests, so those fall back to a function icon in the same tile —
 * the brand colour keeps the grid coherent.
 *
 * To use an official logo instead, drop an SVG at
 * `public/icons/tools/<id>.svg` and set `custom: true`.
 */
export interface Tool {
  id: string;
  name: string;
  /** Brand colour, used for the tile gradient. */
  hex: string;
  /** Simple Icons slug, when the mark is available. */
  slug?: string;
  /** Lucide icon name used when there's no brand mark. */
  fallback?: string;
}

export const toolkit: Tool[] = [
  { id: "github", name: "GitHub", hex: "#8b93a5", slug: "github" },
  { id: "n8n", name: "n8n", hex: "#EA4B71", slug: "n8n" },
  { id: "claude-code", name: "Claude Code", hex: "#D97757", slug: "claudecode" },
  { id: "colab", name: "Google Colab", hex: "#F9AB00", slug: "googlecolab" },
  { id: "visual-studio", name: "Visual Studio", hex: "#8250DF", fallback: "AppWindow" },
  { id: "vscode", name: "VS Code", hex: "#0098FF", fallback: "Code2" },
  { id: "oracle", name: "Oracle", hex: "#EF4444", fallback: "Database" },
  { id: "figma", name: "Figma", hex: "#F24E1E", slug: "figma" },
  { id: "canva", name: "Canva", hex: "#00C4CC", fallback: "Palette" },
  { id: "capcut", name: "CapCut", hex: "#00E5E5", fallback: "Clapperboard" },
  { id: "blender", name: "Blender", hex: "#E87D0D", slug: "blender" },
  { id: "matlab", name: "MATLAB", hex: "#E16737", fallback: "Sigma" },
  { id: "netbeans", name: "NetBeans", hex: "#1B6AC6", slug: "apachenetbeanside" },
  { id: "weka", name: "Weka", hex: "#22A699", fallback: "BrainCircuit" },
  { id: "rapidminer", name: "RapidMiner", hex: "#F5762E", fallback: "Workflow" },
  { id: "ms-project", name: "Microsoft Project", hex: "#31752F", fallback: "GanttChartSquare" },
  { id: "ms-word", name: "Microsoft Word", hex: "#2B579A", fallback: "FileText" },
  { id: "ms-excel", name: "Microsoft Excel", hex: "#217346", fallback: "Table2" },
  { id: "ms-powerpoint", name: "Microsoft PowerPoint", hex: "#D24726", fallback: "Presentation" },
  { id: "google-forms", name: "Google Forms", hex: "#7248B9", slug: "googleforms" },
  { id: "google-sheets", name: "Google Sheets", hex: "#34A853", slug: "googlesheets" },
  /* Added after the Edvia cooperative training, where all four were used daily. */
  { id: "chatgpt", name: "ChatGPT", hex: "#10A37F", fallback: "MessageSquare" },
  { id: "gemini", name: "Gemini", hex: "#8E75B2", slug: "googlegemini" },
  { id: "copilot", name: "Microsoft Copilot", hex: "#0078D4", fallback: "Sparkles" },
  { id: "elevenlabs", name: "ElevenLabs", hex: "#C2C9D6", slug: "elevenlabs" },
];
