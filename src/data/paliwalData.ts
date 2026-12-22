export interface Chapter {
  id: string;
  title: string;
  unit: string;
  tag: string;
  topics: string;
}

export interface FormulaItem {
  name: string;
  expr: string;
  note: string;
}

export interface QuizQuestion {
  topic: string;
  q: string;
  options: string[];
  answer: number;
  trick: string;
}

export interface StudentDoubt {
  id: number;
  name: string;
  chapter: string;
  text: string;
  votes: number;
  voted: boolean;
  reply?: string;
  resolved?: boolean;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  handle: string;
  youtubeUrl: string;
  heroBadge: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroTitleSuffix: string;
  heroDescription: string;
  isLiveBadge: boolean;
}

export interface LiveSession {
  id: string;
  badge: string;
  tag: string;
  title: string;
  description: string;
  bullets: string[];
  variant: "light" | "dark";
}

export interface SiteData {
  site: SiteConfig;
  liveSessions: LiveSession[];
  chapters: Chapter[];
  formulas: Record<string, FormulaItem[]>;
  quizQuestions: QuizQuestion[];
  doubts: StudentDoubt[];
}

export const YOUTUBE_URL = "https://www.youtube.com/@PaliwalPathshalaa";

export const UNITS = [
  "All Chapters",
  "Trigonometry",
  "Coordinate Geometry",
  "Algebra",
  "Geometry & Mensuration",
  "Stats & Probability",
] as const;

export const CHAPTERS: Chapter[] = [
  {
    id: "trig",
    title: "Introduction to Trigonometry",
    unit: "Trigonometry",
    tag: "Most Popular",
    topics: "Ratios, Identities, 7 Most Important Questions",
  },
  {
    id: "coord",
    title: "Coordinate Geometry",
    unit: "Coordinate Geometry",
    tag: "High Weightage",
    topics: "Distance Formula, Section Formula, Midpoint",
  },
  {
    id: "quad",
    title: "Quadratic Equations",
    unit: "Algebra",
    tag: "Board Favorite",
    topics: "Factorisation, Quadratic Formula, Discriminant",
  },
  {
    id: "ap",
    title: "Arithmetic Progressions",
    unit: "Algebra",
    tag: "Scoring",
    topics: "nth Term, Sum of n Terms, Word Problems",
  },
  {
    id: "tri",
    title: "Triangles & Similarity",
    unit: "Geometry & Mensuration",
    tag: "Proof Focus",
    topics: "BPT Theorem, AA/SAS/SSS Criteria",
  },
  {
    id: "sav",
    title: "Surface Areas & Volumes",
    unit: "Geometry & Mensuration",
    tag: "Formula Heavy",
    topics: "Combinations of Solids, Cone, Cylinder, Sphere",
  },
  {
    id: "stat",
    title: "Statistics",
    unit: "Stats & Probability",
    tag: "Guaranteed Marks",
    topics: "Mean, Median, Mode of Grouped Data",
  },
  {
    id: "prob",
    title: "Probability",
    unit: "Stats & Probability",
    tag: "Quick Marks",
    topics: "Cards, Dice, Coins, Complementary Events",
  },
];

export const FORMULAS: Record<string, FormulaItem[]> = {
  Trigonometry: [
    {
      name: "Fundamental Identity 1",
      expr: "sin²θ + cos²θ = 1",
      note: "Use to convert between sin θ and cos θ quickly.",
    },
    {
      name: "Secant–Tangent Identity",
      expr: "1 + tan²θ = sec²θ",
      note: "Also written as sec²θ − tan²θ = 1.",
    },
    {
      name: "Cosecant–Cotangent Identity",
      expr: "1 + cot²θ = cosec²θ",
      note: "Useful for LHS = RHS board proof questions.",
    },
    {
      name: "Ratio Definitions",
      expr: "sin θ = P/H,  cos θ = B/H,  tan θ = P/B",
      note: "Mnemonic: Pandit Badri Prasad / Har Har Bole.",
    },
    {
      name: "Standard Values (30°, 45°, 60°)",
      expr: "sin 30° = 1/2,  sin 45° = 1/√2,  sin 60° = √3/2",
      note: "Reverse order gives cos values.",
    },
    {
      name: "Reciprocal Relations",
      expr: "cosec θ = 1/sin θ,  sec θ = 1/cos θ,  cot θ = 1/tan θ",
      note: "Always simplify LHS to sin & cos when stuck.",
    },
  ],
  "Coordinate Geometry": [
    {
      name: "Distance Formula",
      expr: "d = √[(x₂ − x₁)² + (y₂ − y₁)²]",
      note: "Finds length between two points A(x₁,y₁) and B(x₂,y₂).",
    },
    {
      name: "Distance from Origin",
      expr: "d = √(x² + y²)",
      note: "Special case when one point is (0, 0).",
    },
    {
      name: "Section Formula (Internal)",
      expr: "P = ((m₁x₂ + m₂x₁)/(m₁+m₂), (m₁y₂ + m₂y₁)/(m₁+m₂))",
      note: "Divides line segment in ratio m₁ : m₂.",
    },
    {
      name: "Midpoint Formula",
      expr: "M = ((x₁ + x₂)/2, (y₁ + y₂)/2)",
      note: "Used for diagonals of parallelograms & circles.",
    },
  ],
  Algebra: [
    {
      name: "Quadratic Formula",
      expr: "x = [−b ± √(b² − 4ac)] / 2a",
      note: "Works for every quadratic equation ax² + bx + c = 0.",
    },
    {
      name: "Discriminant (Nature of Roots)",
      expr: "D = b² − 4ac",
      note: "D > 0: 2 distinct real roots; D = 0: equal roots; D < 0: no real roots.",
    },
    {
      name: "nth Term of an AP",
      expr: "aₙ = a + (n − 1)d",
      note: "a = first term, d = common difference.",
    },
    {
      name: "Sum of n Terms of an AP",
      expr: "Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)",
      note: "Use the second form when last term l is given.",
    },
  ],
  "Geometry & Mensuration": [
    {
      name: "Cylinder Surface Area & Volume",
      expr: "CSA = 2πrh,   Volume = πr²h",
      note: "Add 2πr² for Total Surface Area.",
    },
    {
      name: "Cone Surface Area & Volume",
      expr: "CSA = πrl,   l = √(r² + h²),   V = (1/3)πr²h",
      note: "Always find slant height l first.",
    },
    {
      name: "Sphere & Hemisphere",
      expr: "Sphere V = (4/3)πr³,   Hemisphere TSA = 3πr²",
      note: "Hemisphere CSA is 2πr², TSA adds circular base πr².",
    },
  ],
  "Stats & Probability": [
    {
      name: "Empirical Relationship",
      expr: "3 Median = Mode + 2 Mean",
      note: "High-frequency 1-mark & 2-mark board question.",
    },
    {
      name: "Probability of Event E",
      expr: "P(E) = Favourable Outcomes / Total Outcomes",
      note: "0 ≤ P(E) ≤ 1 always.",
    },
    {
      name: "Complementary Event",
      expr: "P(not E) = 1 − P(E)",
      note: 'Fastest trick for "at least one" questions.',
    },
  ],
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    topic: "Trigonometry",
    q: "If sin θ = 3/5 (for acute angle θ), what is the value of cos θ?",
    options: ["4/5", "3/4", "5/4", "2/5"],
    answer: 0,
    trick:
      "Use the 3-4-5 Pythagorean triplet: H = 5, P = 3 ⇒ B = 4, so cos θ = B/H = 4/5.",
  },
  {
    topic: "Trigonometry",
    q: "What is the value of 9 sec²A − 9 tan²A?",
    options: ["1", "9", "8", "0"],
    answer: 1,
    trick:
      "Factor out 9: 9(sec²A − tan²A). Since sec²A − tan²A = 1, the answer is 9 × 1 = 9.",
  },
  {
    topic: "Coordinate Geometry",
    q: "What is the distance of the point P(6, −8) from the origin (0, 0)?",
    options: ["14 units", "2 units", "10 units", "12 units"],
    answer: 2,
    trick:
      "Distance from origin = √(6² + (−8)²) = √(36 + 64) = √100 = 10 units.",
  },
  {
    topic: "Quadratic Equations",
    q: "For what value of k does x² − 4x + k = 0 have real and equal roots?",
    options: ["k = 2", "k = 4", "k = −4", "k = 8"],
    answer: 1,
    trick:
      "For equal roots, Discriminant D = b² − 4ac = 0 ⇒ (−4)² − 4(1)(k) = 0 ⇒ k = 4.",
  },
  {
    topic: "Arithmetic Progressions",
    q: "Find the 10th term of the AP: 2, 7, 12, ...",
    options: ["45", "47", "52", "42"],
    answer: 1,
    trick: "Here a = 2, d = 5. a₁₀ = a + 9d = 2 + 9(5) = 47.",
  },
  {
    topic: "Probability",
    q: 'If P(E) = 0.05, what is the probability of "not E"?',
    options: ["0.05", "0.50", "0.95", "0.90"],
    answer: 2,
    trick: "P(not E) = 1 − P(E) = 1 − 0.05 = 0.95.",
  },
];

export const INITIAL_DOUBTS: StudentDoubt[] = [
  {
    id: 1,
    name: "Riya Verma",
    chapter: "Trigonometry",
    text: "Sir, how do we decide when to convert everything to sin and cos in identity proof questions?",
    votes: 12,
    voted: false,
  },
  {
    id: 2,
    name: "Kabir Meena",
    chapter: "Coordinate Geometry",
    text: "Please cover a ratio-finding question using the Section Formula in the next Live class!",
    votes: 9,
    voted: false,
  },
  {
    id: 3,
    name: "Ananya Joshi",
    chapter: "Quadratic Equations",
    text: "Can we practice 2–3 speed/boat word problems for Board Exams?",
    votes: 7,
    voted: false,
  },
];

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brandName: "Paliwal Pathshala",
  tagline: "Empowering Maths",
  handle: "@PaliwalPathshalaa",
  youtubeUrl: YOUTUBE_URL,
  heroBadge: "FREE CLASS 10TH MATHS • YOUTUBE LIVE CLASSES",
  heroTitlePrefix: "Master Class 10th Maths with",
  heroTitleHighlight: "Clear Concepts",
  heroTitleSuffix: "& Live Doubt Solving",
  heroDescription:
    "Whether you're starting from scratch or aiming for 95+ in Board Exams, join Paliwal Pathshala for 100% free Marathon Sessions, Sunday Special Revision, high-weightage board questions, and instant live doubt clearing.",
  isLiveBadge: true,
};

export const DEFAULT_LIVE_SESSIONS: LiveSession[] = [
  {
    id: "daily-marathon",
    badge: "FREE MARATHON CLASSES",
    tag: "100% FREE",
    title: "Class 10th Maths Daily Live",
    description:
      "Build complete board-exam confidence from zero prep to full revision with step-by-step explanations and live student Q&A.",
    bullets: [
      "Core concepts explained clearly from basics",
      "Most important NCERT & PYQ board questions",
      "Exam-oriented practice & live doubt solving",
    ],
    variant: "light",
  },
  {
    id: "sunday-special",
    badge: "SUNDAY SPECIAL",
    tag: "SCORE BOOSTER",
    title: "Sunday Special Maths Live Session",
    description:
      "Turn your Sunday into a score-boosting power session. Clear the entire week's doubts in one focused live class.",
    bullets: [
      "Quick revision of the week's key topics",
      "High-weightage board questions & smart tricks",
      "Dedicated live doubt clearing for 95+ target",
    ],
    variant: "dark",
  },
];

export const DEFAULT_SITE_DATA: SiteData = {
  site: DEFAULT_SITE_CONFIG,
  liveSessions: DEFAULT_LIVE_SESSIONS,
  chapters: CHAPTERS,
  formulas: FORMULAS,
  quizQuestions: QUIZ_QUESTIONS,
  doubts: INITIAL_DOUBTS,
};
