export interface FlowStep {
  id: string;
  label: string;
  image: string;
}

export interface MobileGoal {
  id: string;
  lines: readonly string[];
  image: string;
}

export interface ExploreTopic {
  id: string;
  symbol: string;
  title: string;
  summary: string;
  detail: string;
  linkLabel: string;
  linkHref: string;
}

export interface ArticleSummary {
  url: string;
  title: string;
  excerpt: string;
  dateIso: string;
  dateFormatted: string;
  category: string;
}

export const heroBannerData = {
  ariaLabel: "Investing supports the important parts of our lives",
  desktopGif: "/images/desktop/vestment-banner-hd.gif",
  desktopPoster: "/images/desktop/vestment-banner-poster.webp",
  desktopAlt:
    "Vestment: earnings flow through expenses, savings and investments to support vacations, a home, child education and marriage, and financial independence.",
  mobileBrandOnce: "/images/mobile/mobile-brand-once.webp",
  mobileBrandFinal: "/images/mobile/mobile-brand-final.webp",
} as const;

export const mobileFlowSteps: readonly FlowStep[] = [
  { id: "earnings", label: "Earnings", image: "/images/mobile/earnings.webp" },
  { id: "expenses", label: "Expenses", image: "/images/mobile/expenses.webp" },
  { id: "savings", label: "Savings", image: "/images/mobile/savings.webp" },
  { id: "investments", label: "Investments", image: "/images/mobile/investments.webp" },
];

export const mobileGoals: readonly MobileGoal[] = [
  {
    id: "vacations",
    lines: ["Vacations &", "Experiences"],
    image: "/images/mobile/vacations.webp",
  },
  {
    id: "home",
    lines: ["Home"],
    image: "/images/mobile/home.webp",
  },
  {
    id: "education",
    lines: ["Child Education", "& Marriage"],
    image: "/images/mobile/education.webp",
  },
  {
    id: "independence",
    lines: ["Financial", "Independence"],
    image: "/images/mobile/independence.webp",
  },
];

export const introSectionData = {
  eyebrow: "Start with the bigger picture",
  headingLines: ["Your life comes first.", "Investing follows."] as const,
  body: "Everyday needs. A home. Your children’s future. The life you want to sustain. These are the reasons we earn, save, and invest.",
  ctaLabel: "Where does investing fit in our lives?",
  ctaHref: "/start-here/",
} as const;

export const exploreTopics: readonly ExploreTopic[] = [
  {
    id: "investing-basics",
    symbol: "↗",
    title: "Investing basics",
    summary: "Understand the ideas before the instruments.",
    detail:
      "Start with why you invest: the needs and responsibilities your money must support.",
    linkLabel: "Start here →",
    linkHref: "/start-here/",
  },
  {
    id: "building-a-portfolio",
    symbol: "▤",
    title: "Building a portfolio",
    summary: "See how the pieces work together.",
    detail:
      "A portfolio brings your investments together. Begin by understanding what you need them to do.",
    linkLabel: "Explore the blog →",
    linkHref: "/blog/",
  },
  {
    id: "financial-goals",
    symbol: "⚑",
    title: "Financial goals",
    summary: "Connect your money to what matters.",
    detail:
      "A home, education, experiences, and everyday life give your financial decisions a purpose.",
    linkLabel: "See the bigger picture →",
    linkHref: "/start-here/",
  },
  {
    id: "understanding-risk",
    symbol: "◇",
    title: "Understanding risk",
    summary: "Make room for life’s uncertainties.",
    detail:
      "Income can stop unexpectedly. Planning starts with recognising that uncertainty.",
    linkLabel: "Read the introduction →",
    linkHref: "/start-here/",
  },
];

export const introductionCardData = {
  eyebrow: "The bigger picture",
  title: "Where does investing fit in our lives?",
  excerpt: "The needs our earnings support—and why investing plays a crucial role.",
  ctaLabel: "Read the introduction →",
  href: "/start-here/",
} as const;

export const perspectiveSectionData = {
  eyebrow: "The Vestment perspective",
  headingLines: ["Investing begins with the life", "your money needs to support."] as const,
  body: "Clear ideas. Thoughtful decisions. A lifetime in view.",
} as const;
