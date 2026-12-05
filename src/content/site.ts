// All copy lives here, separate from presentation. Placeholder text is marked with "⟶" and
// will be replaced with Ayana's real content and translations.
export type Lang = "en" | "ru" | "kk";
export const LANGS: Lang[] = ["en", "ru", "kk"];

type T = Record<Lang, string>;
const same = (s: string): T => ({ en: s, ru: s, kk: s });

export const ui = {
  name: { en: "Almas Ayana", ru: "Алмас Аяна", kk: "Алмас Аяна" },
  title: { en: "The art of becoming.", ru: "Искусство становления.", kk: "Қалыптасу өнері." },
  subtitle: {
    en: "A story still being written.",
    ru: "История, которая ещё пишется.",
    kk: "Әлі жазылып жатқан оқиға.",
  },
  begin: { en: "Begin the story", ru: "Начать историю", kk: "Оқиғаны бастау" },
  index: { en: "Chapter Index", ru: "Оглавление", kk: "Тараулар" },
  search: { en: "Search chapters…", ru: "Поиск по главам…", kk: "Тарауларды іздеу…" },
  noResults: { en: "No chapter matches.", ru: "Ничего не найдено.", kk: "Ештеңе табылмады." },
  chapter: { en: "Chapter", ru: "Глава", kk: "Тарау" },
  reel: {
    en: "Information Systems · KBTU · Year III",
    ru: "Информационные системы · КБТУ · III курс",
    kk: "Ақпараттық жүйелер · ҚБТУ · III курс",
  },
  pending: {
    en: "Scene in pre-production — content arriving soon.",
    ru: "Сцена в подготовке — текст скоро появится.",
    kk: "Сахна дайындалуда — мәтін жақында қосылады.",
  },
  graphHint: {
    en: "Select a node to trace its connections.",
    ru: "Выберите узел, чтобы увидеть связи.",
    kk: "Байланыстарды көру үшін түйінді таңдаңыз.",
  },
  poster: { en: "Now showing", ru: "В прокате", kk: "Экранда" },
  comingSoon: { en: "Coming soon", ru: "Скоро", kk: "Жақында" },
  privacy: {
    en: "Privacy: this site collects no personal data, sets no cookies and uses no analytics.",
    ru: "Конфиденциальность: сайт не собирает персональные данные, не использует cookie и аналитику.",
    kk: "Құпиялық: сайт жеке деректерді жинамайды, cookie және аналитика қолданбайды.",
  },
  fin: { en: "Fin — for now.", ru: "Конец — пока что.", kk: "Соңы — әзірге." },
} satisfies Record<string, T>;

export type Chapter = { id: string; no: string; title: T; logline: T; keywords: string };

export const chapters: Chapter[] = [
  { id: "opening", no: "01", title: { en: "Opening Scene", ru: "Первая сцена", kk: "Алғашқы сахна" },
    logline: { en: "Who is the protagonist?", ru: "Кто главный герой?", kk: "Басты кейіпкер кім?" }, keywords: "intro about introduction" },
  { id: "origins", no: "02", title: { en: "Origins", ru: "Истоки", kk: "Бастаулар" },
    logline: { en: "University and school.", ru: "Университет и школа.", kk: "Университет және мектеп." }, keywords: "education kbtu school university" },
  { id: "learning", no: "03", title: { en: "The Learning Curve", ru: "Кривая обучения", kk: "Білім қисығы" },
    logline: { en: "A map of what connects.", ru: "Карта связей знаний.", kk: "Білім байланыстарының картасы." }, keywords: "skills knowledge graph" },
  { id: "experiments", no: "04", title: { en: "The Experiments", ru: "Эксперименты", kk: "Эксперименттер" },
    logline: { en: "Academic projects, on screen.", ru: "Учебные проекты на экране.", kk: "Оқу жобалары экранда." }, keywords: "projects work portfolio" },
  { id: "beyond", no: "05", title: { en: "Beyond the Frame", ru: "За кадром", kk: "Кадрдан тыс" },
    logline: { en: "Interests and volunteering.", ru: "Интересы и волонтёрство.", kk: "Қызығушылықтар және волонтерлік." }, keywords: "interests hobbies volunteering" },
  { id: "unwritten", no: "06", title: { en: "The Unwritten Chapter", ru: "Ненаписанная глава", kk: "Жазылмаған тарау" },
    logline: { en: "What comes next.", ru: "Что дальше.", kk: "Алда не бар." }, keywords: "future plans goals" },
  { id: "credits", no: "07", title: { en: "End Credits", ru: "Финальные титры", kk: "Соңғы титрлар" },
    logline: { en: "Contacts and privacy.", ru: "Контакты и конфиденциальность.", kk: "Байланыс және құпиялық." }, keywords: "contact privacy email" },
];

// Knowledge graph: structure only. Node labels are placeholders until real skills are provided.
export const graph = {
  nodes: [
    { id: "a", label: same("⟶ Area I"), x: 18, y: 30 },
    { id: "b", label: same("⟶ Area II"), x: 45, y: 16 },
    { id: "c", label: same("⟶ Area III"), x: 74, y: 28 },
    { id: "d", label: same("⟶ Area IV"), x: 30, y: 70 },
    { id: "e", label: same("⟶ Area V"), x: 60, y: 62 },
    { id: "f", label: same("⟶ Area VI"), x: 86, y: 76 },
  ],
  edges: [["a","b"],["b","c"],["a","d"],["b","e"],["d","e"],["e","f"],["c","f"]] as [string,string][],
};

// Project posters: three empty reels until real projects are provided.
export const posters = [1, 2, 3].map((n) => ({ id: `p${n}`, reel: `Reel ${String(n).padStart(2, "0")}` }));
