// All copy lives here, separate from presentation. RU/KK are drafts until the owner confirms them.
export type Lang = "en" | "ru" | "kk";
export const LANGS: Lang[] = ["en", "ru", "kk"];

type T = Record<Lang, string>;
const same = (s: string): T => ({ en: s, ru: s, kk: s });

// Set to an image URL once the owner uploads her real photograph. Null hides the portrait area.
export const portrait: { src: string; alt: T } | null = null;

export const GITHUB = "https://github.com/almasayana";

export const ui = {
  name: { en: "Almas Ayana", ru: "Алмас Аяна", kk: "Алмас Аяна" },
  title: { en: "The art of becoming.", ru: "Искусство становления.", kk: "Қалыптасу өнері." },
  subtitle: { en: "A story still being written.", ru: "История, которая ещё пишется.", kk: "Әлі жазылып жатқан оқиға." },
  begin: { en: "Begin the story", ru: "Начать историю", kk: "Оқиғаны бастау" },
  index: { en: "Chapter Index", ru: "Оглавление", kk: "Тараулар" },
  close: { en: "Close", ru: "Закрыть", kk: "Жабу" },
  search: { en: "Search chapters…", ru: "Поиск по главам…", kk: "Тарауларды іздеу…" },
  noResults: { en: "No chapter matches.", ru: "Ничего не найдено.", kk: "Ештеңе табылмады." },
  chapter: { en: "Chapter", ru: "Глава", kk: "Тарау" },
  language: { en: "Language", ru: "Язык", kk: "Тіл" },
  mainNav: { en: "Main navigation", ru: "Основная навигация", kk: "Негізгі навигация" },
  progressNav: { en: "Chapter progress", ru: "Прогресс по главам", kk: "Тараулар бойынша прогресс" },
  reel: { en: "Information Systems · KBTU · Year III", ru: "Информационные системы · КБТУ · III курс", kk: "Ақпараттық жүйелер · ҚБТУ · III курс" },
  intro: {
    en: "Hi, I'm Ayana, a third-year Information Systems student at KBTU. Although my academic background is in technology, my interests extend beyond programming. I enjoy exploring creativity, literature, languages and sports. I'm particularly interested in Data Science and Artificial Intelligence, and I'm always curious about what I can learn next.",
    ru: "Привет, я Аяна, студентка третьего курса специальности «Информационные системы» в КБТУ. Хотя моё образование связано с технологиями, мои интересы выходят за рамки программирования. Мне нравится исследовать творчество, литературу, языки и спорт. Особенно меня интересуют Data Science и искусственный интеллект, и мне всегда любопытно, чему я смогу научиться дальше.",
    kk: "Сәлем, мен Аянамын, ҚБТУ-дың «Ақпараттық жүйелер» мамандығының үшінші курс студентімін. Білімім технологиямен байланысты болса да, қызығушылықтарым бағдарламалаудан әлдеқайда кең. Шығармашылықты, әдебиетті, тілдерді және спортты зерттегенді ұнатамын. Әсіресе Data Science пен жасанды интеллектке қызығамын және әрдайым келесі не үйренетінім қызық.",
  },
  perspective: { en: "Choose your perspective", ru: "Выберите ракурс", kk: "Көзқарасты таңдаңыз" },
  graphHint: { en: "Select a subject to trace its connections.", ru: "Выберите предмет, чтобы увидеть его связи.", kk: "Байланыстарын көру үшін пәнді таңдаңыз." },
  graphList: { en: "Subjects as a list", ru: "Предметы списком", kk: "Пәндер тізім түрінде" },
  poster: { en: "Now showing", ru: "В прокате", kk: "Экранда" },
  openProject: { en: "Open project", ru: "Открыть проект", kk: "Жобаны ашу" },
  synopsis: { en: "Synopsis", ru: "Синопсис", kk: "Синопсис" },
  behind: { en: "Behind the Scenes", ru: "За кулисами", kk: "Сахна артында" },
  type: { en: "Project type", ru: "Тип проекта", kk: "Жоба түрі" },
  role: { en: "My role", ru: "Моя роль", kk: "Менің рөлім" },
  tech: { en: "Technologies", ru: "Технологии", kk: "Технологиялар" },
  github: { en: "View on GitHub", ru: "Смотреть на GitHub", kk: "GitHub-та қарау" },
  newTab: { en: "(opens in a new tab)", ru: "(откроется в новой вкладке)", kk: "(жаңа бетте ашылады)" },
  frames: { en: "Filmstrip", ru: "Киноплёнка", kk: "Кинотаспа" },
  aspiration: { en: "Future aspiration", ru: "Цель на будущее", kk: "Болашақ мақсат" },
  openSeal: { en: "Break the seal", ru: "Вскрыть печать", kk: "Мөрді ашу" },
  sealed: { en: "Sealed", ru: "Запечатано", kk: "Мөрленген" },
  githubProfile: { en: "GitHub profile", ru: "Профиль GitHub", kk: "GitHub профилі" },
  privacyTitle: { en: "Privacy", ru: "Конфиденциальность", kk: "Құпиялық" },
  privacy: {
    en: "This website has no registration and no forms that collect personal data. It may save your language choice in your browser's local storage, which stays on your device. Fonts are loaded from Google Fonts, and links lead to external services such as GitHub; these services have their own privacy policies.",
    ru: "На сайте нет регистрации и форм для сбора персональных данных. Сайт может сохранять выбранный язык в локальном хранилище браузера — эти данные остаются на вашем устройстве. Шрифты загружаются с Google Fonts, а ссылки ведут на внешние сервисы, например GitHub; у этих сервисов собственные политики конфиденциальности.",
    kk: "Сайтта тіркелу де, жеке деректерді жинайтын формалар да жоқ. Сайт таңдалған тілді браузердің жергілікті жадында сақтауы мүмкін — бұл деректер құрылғыңызда қалады. Қаріптер Google Fonts-тан жүктеледі, ал сілтемелер GitHub сияқты сыртқы қызметтерге апарады; олардың өз құпиялық саясаты бар.",
  },
  fin: { en: "Fin — for now.", ru: "Конец — пока что.", kk: "Соңы — әзірге." },
} satisfies Record<string, T>;

export type Chapter = { id: string; no: string; title: T; logline: T; keywords: string };
export const chapters: Chapter[] = [
  { id: "opening", no: "01", title: { en: "Opening Scene", ru: "Первая сцена", kk: "Алғашқы сахна" },
    logline: { en: "Meet the protagonist.", ru: "Знакомство с героиней.", kk: "Кейіпкермен танысу." }, keywords: "intro about introduction perspective" },
  { id: "origins", no: "02", title: { en: "Origins", ru: "Истоки", kk: "Бастаулар" },
    logline: { en: "Where the story began.", ru: "Где началась история.", kk: "Оқиға қайдан басталды." }, keywords: "education kbtu school university gymnasium" },
  { id: "learning", no: "03", title: { en: "The Learning Curve", ru: "Кривая обучения", kk: "Білім қисығы" },
    logline: { en: "Five subjects, one map.", ru: "Пять предметов, одна карта.", kk: "Бес пән, бір карта." }, keywords: "skills subjects algorithms statistics literature networks cybersecurity" },
  { id: "experiments", no: "04", title: { en: "The Experiments", ru: "Эксперименты", kk: "Эксперименттер" },
    logline: { en: "Academic projects, on screen.", ru: "Учебные проекты на экране.", kk: "Оқу жобалары экранда." }, keywords: "projects libroshare university system github" },
  { id: "beyond", no: "05", title: { en: "Beyond the Frame", ru: "За кадром", kk: "Кадрдан тыс" },
    logline: { en: "Interests and volunteering.", ru: "Интересы и волонтёрство.", kk: "Қызығушылықтар және волонтерлік." }, keywords: "interests hobbies volunteering mentorship sports literature" },
  { id: "unwritten", no: "06", title: { en: "The Unwritten Chapter", ru: "Ненаписанная глава", kk: "Жазылмаған тарау" },
    logline: { en: "What comes next.", ru: "Что дальше.", kk: "Алда не бар." }, keywords: "future plans goals data science ai masters" },
  { id: "credits", no: "07", title: { en: "End Credits", ru: "Финальные титры", kk: "Соңғы титрлар" },
    logline: { en: "Contacts and privacy.", ru: "Контакты и конфиденциальность.", kk: "Байланыс және құпиялық." }, keywords: "contact privacy github" },
];

export const perspectives = [
  { id: "analyst", title: { en: "The Analyst", ru: "Аналитик", kk: "Талдаушы" },
    text: { en: "Data, algorithms and analytical thinking — finding the pattern inside the noise.", ru: "Данные, алгоритмы и аналитическое мышление — найти закономерность в шуме.", kk: "Деректер, алгоритмдер және аналитикалық ойлау — шудың ішінен заңдылықты табу." } },
  { id: "creative", title: { en: "The Creative", ru: "Творец", kk: "Шығармашыл" },
    text: { en: "Literature, creativity and languages — the stories people tell and the words they choose.", ru: "Литература, творчество и языки — истории людей и слова, которые они выбирают.", kk: "Әдебиет, шығармашылық және тілдер — адамдардың әңгімелері мен таңдаған сөздері." } },
  { id: "explorer", title: { en: "The Explorer", ru: "Исследователь", kk: "Зерттеуші" },
    text: { en: "Learning, sports and new experiences — always one step toward the unknown.", ru: "Обучение, спорт и новый опыт — всегда на шаг ближе к неизвестному.", kk: "Оқу, спорт және жаңа тәжірибе — әрдайым белгісізге бір қадам." } },
] as const;
export type PerspectiveId = (typeof perspectives)[number]["id"];

export const timeline = [
  { label: { en: "Scene I · School", ru: "Сцена I · Школа", kk: "I сахна · Мектеп" },
    title: { en: "School-Gymnasium No. 38", ru: "Школа-гимназия № 38", kk: "№ 38 мектеп-гимназия" },
    place: { en: "Almaty Region, Kazakhstan", ru: "Алматинская область, Казахстан", kk: "Алматы облысы, Қазақстан" } },
  { label: { en: "Scene II · University", ru: "Сцена II · Университет", kk: "II сахна · Университет" },
    title: { en: "Kazakh-British Technical University", ru: "Казахстанско-Британский технический университет", kk: "Қазақстан-Британ техникалық университеті" },
    place: { en: "KBTU", ru: "КБТУ", kk: "ҚБТУ" } },
  { label: { en: "Scene III · Now", ru: "Сцена III · Сейчас", kk: "III сахна · Қазір" },
    title: { en: "Bachelor's in Information Systems", ru: "Бакалавриат: Информационные системы", kk: "Бакалавриат: Ақпараттық жүйелер" },
    place: { en: "Currently in the third year", ru: "Сейчас на третьем курсе", kk: "Қазір үшінші курста" } },
];

export const graph = {
  nodes: [
    { id: "algo", x: 20, y: 28,
      label: { en: "Algorithms & Data Structures", ru: "Алгоритмы и структуры данных", kk: "Алгоритмдер және деректер құрылымы" },
      quote: { en: "There is always a better way.", ru: "Всегда есть способ лучше.", kk: "Әрқашан жақсырақ жол бар." },
      desc: { en: "Learning to break complex problems into smaller ones and find more efficient solutions.", ru: "Учусь разбивать сложные задачи на более простые и находить эффективные решения.", kk: "Күрделі есептерді кішігірім бөліктерге бөліп, тиімдірек шешімдер табуды үйренемін." } },
    { id: "stats", x: 50, y: 14,
      label: { en: "Advanced Statistics", ru: "Продвинутая статистика", kk: "Жоғары статистика" },
      quote: { en: "Behind every number, there is a story.", ru: "За каждым числом — история.", kk: "Әр санның артында бір оқиға бар." },
      desc: { en: "Exploring uncertainty, discovering patterns in data and making evidence-based decisions.", ru: "Изучаю неопределённость, ищу закономерности в данных и принимаю решения на основе фактов.", kk: "Белгісіздікті зерттеп, деректердегі заңдылықтарды тауып, дәлелге негізделген шешімдер қабылдаймын." } },
    { id: "lit", x: 80, y: 30,
      label: { en: "World Literature", ru: "Мировая литература", kk: "Әлем әдебиеті" },
      quote: { en: "One story. Many perspectives.", ru: "Одна история. Много взглядов.", kk: "Бір оқиға. Көп көзқарас." },
      desc: { en: "Exploring human behavior, cultures and different interpretations of stories.", ru: "Изучаю человеческое поведение, культуры и разные интерпретации историй.", kk: "Адам мінез-құлқын, мәдениеттерді және оқиғалардың түрлі түсіндірмелерін зерттеймін." } },
    { id: "net", x: 32, y: 74,
      label: { en: "Computer Networks", ru: "Компьютерные сети", kk: "Компьютерлік желілер" },
      quote: { en: "Everything is connected.", ru: "Всё связано.", kk: "Бәрі байланысты." },
      desc: { en: "Understanding how information travels and how digital infrastructure connects the world.", ru: "Понимаю, как передаётся информация и как цифровая инфраструктура соединяет мир.", kk: "Ақпараттың қалай тасымалданатынын және цифрлық инфрақұрылымның әлемді қалай байланыстыратынын түсінемін." } },
    { id: "sec", x: 70, y: 76,
      label: { en: "Cybersecurity Fundamentals", ru: "Основы кибербезопасности", kk: "Киберқауіпсіздік негіздері" },
      quote: { en: "Think beyond the obvious.", ru: "Мысли шире очевидного.", kk: "Айқыннан әрі ойла." },
      desc: { en: "Learning to recognize vulnerabilities and understand how digital systems can be protected.", ru: "Учусь распознавать уязвимости и понимать, как защищать цифровые системы.", kk: "Осал тұстарды танып, цифрлық жүйелерді қалай қорғауға болатынын түсінуді үйренемін." } },
  ],
  edges: [["algo","stats"],["algo","net"],["stats","lit"],["stats","sec"],["net","sec"],["lit","sec"],["algo","sec"]] as [string,string][],
};

export const projects = [
  { id: "libroshare", reel: same("Reel 01"), name: same("LibroShare"),
    tagline: { en: "Every book deserves another reader.", ru: "Каждая книга заслуживает нового читателя.", kk: "Әр кітап жаңа оқырманға лайық." },
    synopsis: { en: "A community-driven book-sharing and exchange platform that allows users to discover books, share their own collections, request books from other users and manage their personal libraries. The project encourages reading and sustainable book consumption.",
      ru: "Платформа для обмена книгами, созданная сообществом: пользователи могут находить книги, делиться своими коллекциями, запрашивать книги у других и вести личную библиотеку. Проект поощряет чтение и осознанное потребление книг.",
      kk: "Қауымдастыққа негізделген кітап алмасу платформасы: пайдаланушылар кітаптарды тауып, өз жинақтарымен бөлісіп, басқалардан кітап сұрап, жеке кітапханасын басқара алады. Жоба кітап оқуды және кітаптарды тиімді пайдалануды қолдайды." },
    type: { en: "Team academic project", ru: "Командный учебный проект", kk: "Командалық оқу жобасы" },
    role: { en: "Backend Development", ru: "Backend-разработка", kk: "Backend әзірлеу" },
    tech: ["Angular", "Django", "Django REST Framework"],
    repo: "https://github.com/almasayana/libroshare" },
  { id: "university", reel: same("Reel 02"), name: { en: "University System", ru: "University System", kk: "University System" },
    tagline: { en: "Modeling the complexity of academic life.", ru: "Моделируя сложность академической жизни.", kk: "Академиялық өмірдің күрделілігін модельдеу." },
    synopsis: { en: "A research-oriented university system developed as part of the Object-Oriented Programming course. The project explores how academic structures and relationships can be represented through object-oriented software design.",
      ru: "Исследовательская университетская система, созданная в рамках курса объектно-ориентированного программирования. Проект изучает, как академические структуры и связи можно представить средствами объектно-ориентированного проектирования.",
      kk: "Объектіге бағытталған бағдарламалау курсы аясында жасалған зерттеуге бағытталған университет жүйесі. Жоба академиялық құрылымдар мен байланыстарды объектіге бағытталған жобалау арқылы қалай көрсетуге болатынын зерттейді." },
    type: { en: "Academic OOP project", ru: "Учебный проект по ООП", kk: "ООП бойынша оқу жобасы" },
    role: null, tech: [] as string[],
    repo: "https://github.com/almasayana/University-System" },
];

export const interests = [
  { id: "creativity", title: { en: "Creativity", ru: "Творчество", kk: "Шығармашылық" },
    text: { en: "Making things that did not exist before — ideas, designs and small experiments.", ru: "Создавать то, чего раньше не было, — идеи, образы и небольшие эксперименты.", kk: "Бұрын болмаған нәрсені жасау — идеялар, бейнелер және шағын эксперименттер." } },
  { id: "literature", title: { en: "Literature", ru: "Литература", kk: "Әдебиет" },
    text: { en: "Books as a way to live other lives and see the world through other eyes.", ru: "Книги как способ прожить другие жизни и увидеть мир чужими глазами.", kk: "Кітап — басқа өмірлерді сүріп, әлемді өзгенің көзімен көру жолы." } },
  { id: "languages", title: { en: "Language Learning", ru: "Изучение языков", kk: "Тіл үйрену" },
    text: { en: "Every new language opens another way of thinking.", ru: "Каждый новый язык открывает новый способ мышления.", kk: "Әр жаңа тіл ойлаудың жаңа жолын ашады." } },
  { id: "sports", title: { en: "Sports", ru: "Спорт", kk: "Спорт" },
    text: { en: "Movement, discipline and the energy to keep going.", ru: "Движение, дисциплина и энергия идти дальше.", kk: "Қозғалыс, тәртіп және алға жүру қуаты." } },
] as const;

export const service = [
  { title: { en: "Graduation Ceremony — Volunteering", ru: "Выпускная церемония — волонтёрство", kk: "Бітіру салтанаты — волонтерлік" },
    text: { en: "I volunteered at KBTU's graduation ceremony, helping with event organization and supporting the team throughout the celebration.", ru: "Я была волонтёром на выпускной церемонии КБТУ: помогала с организацией мероприятия и поддерживала команду на протяжении всего праздника.", kk: "ҚБТУ-дың бітіру салтанатында волонтер болдым: іс-шараны ұйымдастыруға көмектесіп, мереке бойы командаға қолдау көрсеттім." } },
  { title: { en: "Student Mentorship — Two Years", ru: "Наставничество — два года", kk: "Тәлімгерлік — екі жыл" },
    text: { en: "For two years, I have been mentoring first-year students, helping them navigate university life, understand academic processes and adapt to a new environment.", ru: "Уже два года я наставляю первокурсников: помогаю им ориентироваться в университетской жизни, понимать учебные процессы и адаптироваться к новой среде.", kk: "Екі жыл бойы бірінші курс студенттеріне тәлімгер болып келемін: университет өміріне бейімделуге, оқу процестерін түсінуге және жаңа ортаға үйренуге көмектесемін." } },
];

export const goals = [
  { id: "ds", title: { en: "Data Science", ru: "Data Science", kk: "Data Science" },
    text: { en: "I aspire to grow in Data Science — turning data into understanding and better decisions.", ru: "Я стремлюсь развиваться в Data Science — превращать данные в понимание и лучшие решения.", kk: "Data Science саласында дамуды мақсат етемін — деректерді түсінікке және жақсы шешімдерге айналдыру." } },
  { id: "ai", title: { en: "Artificial Intelligence", ru: "Искусственный интеллект", kk: "Жасанды интеллект" },
    text: { en: "I hope to explore Artificial Intelligence more deeply and understand how intelligent systems learn.", ru: "Я надеюсь глубже изучить искусственный интеллект и понять, как учатся интеллектуальные системы.", kk: "Жасанды интеллектті тереңірек зерттеп, зияткер жүйелердің қалай үйренетінін түсінгім келеді." } },
  { id: "ms", title: { en: "Master's Degree", ru: "Магистратура", kk: "Магистратура" },
    text: { en: "A future goal: continuing my education with a Master's degree.", ru: "Цель на будущее — продолжить образование в магистратуре.", kk: "Болашақ мақсат — білімімді магистратурада жалғастыру." } },
];
