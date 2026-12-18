export const strings = {
  site: {
    defaultDescription:
      "Investing begins with the life your money needs to support. Clear ideas, thoughtful decisions, and a lifetime in view.",
    disclaimer:
      "For financial education. Content does not constitute personalised investment advice. Investments involve risk.",
    tagline: "Clear ideas. Thoughtful decisions. A lifetime in view.",
  },
  a11y: {
    skipToContent: "Skip to content",
    homeLink: "Vestment home",
    openNavigation: "Open navigation",
    closeNavigation: "Close navigation",
    mainNavigation: "Main navigation",
    footerNavigation: "Footer navigation",
  },
  navigation: {
    header: {
      startHere: "Start here",
      explore: "Explore",
      blogs: "Blogs",
      learn: "Learn",
      about: "About",
    },
    footer: {
      blogs: "Blogs",
      about: "About",
      contact: "Contact",
      rss: "RSS",
    },
  },
  pages: {
    home: {
      title: "Home",
    },
    blog: {
      title: "Blog",
      description: "Articles and essays on thoughtful investing from vestment.in.",
      postsHeading: "Blog Posts",
      defaultCategory: "From the blog",
    },
    learn: {
      title: "Learn",
      description:
        "Learn investing through clear explanations, visuals and videos at vestment.in",
    },
  },
  landing: {
    hero: {
      ariaLabel: "Investing supports the important parts of our lives",
      flowAriaLabel: "Earnings, expenses, savings, then investments",
      goalsAriaLabel:
        "Life goals supported by investing: vacations and experiences, a home, child education and marriage, and financial independence",
      taglines: [
        "Expertise meets Participation.",
        "You bring the IN.",
        "Together, we make it happen.",
      ],
      steps: {
        earnings: "Earnings",
        expenses: "Expenses",
        savings: "Savings",
        investments: "Investments",
      },
      goals: {
        vacations: ["Vacations &", "Experiences"],
        home: ["Home"],
        education: ["Child Education", "& Marriage"],
        independence: ["Financial", "Independence"],
      },
    },
    intro: {
      eyebrow: "Start with the bigger picture",
      heading: ["Your life comes first.", "Investing follows."],
      body:
        "Everyday needs. A home. Your children’s future. The life you want to sustain. These are the reasons we earn, save, and invest.",
      cta: "Where does investing fit in our lives?",
    },
    explore: {
      heading: ["A little clarity.", "A better place to begin."],
      topics: {
        basics: {
          title: "Investing basics",
          summary: "Understand the ideas before the instruments.",
          detail:
            "Start with why you invest: the needs and responsibilities your money must support.",
          link: "Start here",
        },
        portfolio: {
          title: "Building a portfolio",
          summary: "See how the pieces work together.",
          detail:
            "A portfolio brings your investments together. Begin by understanding what you need them to do.",
          link: "Explore the blog",
        },
        goals: {
          title: "Financial goals",
          summary: "Connect your money to what matters.",
          detail:
            "A home, education, experiences, and everyday life give your financial decisions a purpose.",
          link: "See the bigger picture",
        },
        risk: {
          title: "Understanding risk",
          summary: "Make room for life’s uncertainties.",
          detail:
            "Income can stop unexpectedly. Planning starts with recognising that uncertainty.",
          link: "Read the introduction",
        },
      },
    },
    articles: {
      heading: "Ideas worth spending time with.",
      allBlogsCta: "All blogs",
    },
    introCard: {
      eyebrow: "The bigger picture",
      title: "Where does investing fit in our lives?",
      excerpt:
        "The needs our earnings support—and why investing plays a crucial role.",
      cta: "Read the introduction",
    },
    perspective: {
      eyebrow: "The Vestment perspective",
      heading: ["Investing begins with the life", "your money needs to support."],
      body: "Clear ideas. Thoughtful decisions. A lifetime in view.",
    },
  },
  learn: {
    sidebarAriaLabel: "Learn topics",
    closeTopicsAriaLabel: "Close topics",
    heading: "Learn",
    sidebarIntro:
      "A structured library to help you understand investing better — through clear explanations, visuals, and videos.",
    searchAriaLabel: "Search topics",
    searchPlaceholder: "Search topics…",
    emptySearch: "No matching lessons.",
    browseLessons: "Browse lessons",
    breadcrumbRoot: "Learn",
    lessonCounter: "Lesson {current} of {total}",
    previousLesson: "Previous",
    nextLesson: "Next",
    sectionsAriaLabel: "Lesson sections",
    comingSoonBody:
      "This lesson is coming soon. Its structure is ready for original articles, diagrams and Vestment YouTube videos.",
    fallbackLeadTemplate:
      "Explore {topic} through clear explanations, practical examples and videos. Full lesson coming soon.",
    video: {
      brandLabel: "Learn",
      playLesson: "Play lesson",
      comingSoon: "Video coming soon",
    },
  },
} as const;

type DeepString<T> = T extends string
  ? string
  : T extends readonly string[]
    ? readonly string[]
    : { readonly [K in keyof T]: DeepString<T[K]> };

export type AppStrings = DeepString<typeof strings>;

export function formatString(
  template: string,
  values: Readonly<Record<string, string | number>>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    Object.prototype.hasOwnProperty.call(values, key)
      ? String(values[key])
      : match,
  );
}
