import type { Metadata } from "next";
import { ExploreTopics } from "@/components/landing/ExploreTopics";
import { HeroBanner } from "@/components/landing/HeroBanner";
import { IntroSection } from "@/components/landing/IntroSection";
import { LatestArticles } from "@/components/landing/LatestArticles";
import { PerspectiveBanner } from "@/components/landing/PerspectiveBanner";
import { PageShell } from "@/components/layout/PageShell";
import { siteConfig } from "@/data/siteConfig";
import { strings } from "@/data/strings";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: `${strings.pages.home.title} | ${siteConfig.name}`,
  description: siteConfig.defaultDescription,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <PageShell fullBleed>
      <HeroBanner />
      <IntroSection />
      <ExploreTopics />
      <LatestArticles posts={latestPosts} />
      <PerspectiveBanner />
    </PageShell>
  );
}
