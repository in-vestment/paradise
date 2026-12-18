import { strings } from "./strings";

export interface FlowStep {
  id: string;
  label: string;
  image: string;
}

export interface HeroGoal {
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
  ariaLabel: strings.landing.hero.ariaLabel,
  desktopBackdrop: "/images/desktop/hero-backdrop.webp",
  desktopBackdropWidth: 1344,
  desktopBackdropHeight: 610,
  flowAriaLabel: strings.landing.hero.flowAriaLabel,
  goalsAriaLabel: strings.landing.hero.goalsAriaLabel,
} as const;

export const heroFlowSteps: readonly FlowStep[] = [
  { id: "earnings", label: strings.landing.hero.steps.earnings, image: "/images/mobile/earnings.webp" },
  { id: "expenses", label: strings.landing.hero.steps.expenses, image: "/images/mobile/expenses.webp" },
  { id: "savings", label: strings.landing.hero.steps.savings, image: "/images/mobile/savings.webp" },
  { id: "investments", label: strings.landing.hero.steps.investments, image: "/images/mobile/investments.webp" },
];

export const heroGoals: readonly HeroGoal[] = [
  {
    id: "vacations",
    lines: strings.landing.hero.goals.vacations,
    image: "/images/mobile/vacations.webp",
  },
  {
    id: "home",
    lines: strings.landing.hero.goals.home,
    image: "/images/mobile/home.webp",
  },
  {
    id: "education",
    lines: strings.landing.hero.goals.education,
    image: "/images/mobile/education.webp",
  },
  {
    id: "independence",
    lines: strings.landing.hero.goals.independence,
    image: "/images/mobile/independence.webp",
  },
];

export const introSectionData = {
  eyebrow: strings.landing.intro.eyebrow,
  headingLines: strings.landing.intro.heading,
  body: strings.landing.intro.body,
  ctaLabel: strings.landing.intro.cta,
  ctaHref: "/start-here/",
} as const;

export const exploreSectionData = {
  headingLines: strings.landing.explore.heading,
} as const;

export const exploreTopics: readonly ExploreTopic[] = [
  {
    id: "investing-basics",
    symbol: "↗",
    title: strings.landing.explore.topics.basics.title,
    summary: strings.landing.explore.topics.basics.summary,
    detail: strings.landing.explore.topics.basics.detail,
    linkLabel: strings.landing.explore.topics.basics.link,
    linkHref: "/start-here/",
  },
  {
    id: "building-a-portfolio",
    symbol: "▤",
    title: strings.landing.explore.topics.portfolio.title,
    summary: strings.landing.explore.topics.portfolio.summary,
    detail: strings.landing.explore.topics.portfolio.detail,
    linkLabel: strings.landing.explore.topics.portfolio.link,
    linkHref: "/blog/",
  },
  {
    id: "financial-goals",
    symbol: "⚑",
    title: strings.landing.explore.topics.goals.title,
    summary: strings.landing.explore.topics.goals.summary,
    detail: strings.landing.explore.topics.goals.detail,
    linkLabel: strings.landing.explore.topics.goals.link,
    linkHref: "/start-here/",
  },
  {
    id: "understanding-risk",
    symbol: "◇",
    title: strings.landing.explore.topics.risk.title,
    summary: strings.landing.explore.topics.risk.summary,
    detail: strings.landing.explore.topics.risk.detail,
    linkLabel: strings.landing.explore.topics.risk.link,
    linkHref: "/start-here/",
  },
];

export const latestArticlesSectionData = {
  heading: strings.landing.articles.heading,
  allBlogsLabel: strings.landing.articles.allBlogsCta,
  allBlogsHref: "/blog/",
} as const;

export const introductionCardData = {
  eyebrow: strings.landing.introCard.eyebrow,
  title: strings.landing.introCard.title,
  excerpt: strings.landing.introCard.excerpt,
  ctaLabel: strings.landing.introCard.cta,
  href: "/start-here/",
} as const;

export const perspectiveSectionData = {
  eyebrow: strings.landing.perspective.eyebrow,
  headingLines: strings.landing.perspective.heading,
  body: strings.landing.perspective.body,
} as const;
