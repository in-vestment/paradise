import type { Metadata } from "next";
import { ExploreTopics } from "@/components/landing/ExploreTopics";
import { HeroBanner } from "@/components/landing/HeroBanner";
import { IntroSection } from "@/components/landing/IntroSection";
import { LatestArticles } from "@/components/landing/LatestArticles";
import { PerspectiveBanner } from "@/components/landing/PerspectiveBanner";
import { PageShell } from "@/components/layout/PageShell";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: `Home | ${siteConfig.name}`,
  description: siteConfig.defaultDescription,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <PageShell fullBleed>
      <HeroBanner />
      <IntroSection />
      <ExploreTopics />
      <LatestArticles posts={[]} />
      <PerspectiveBanner />
    </PageShell>
  );
}
