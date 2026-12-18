import type { Metadata } from "next";
import { LearnWorkspace } from "@/components/learn/LearnWorkspace";
import { siteConfig } from "@/data/siteConfig";
import { strings } from "@/data/strings";
import { getLearnCurriculum } from "@/lib/learn";

export const metadata: Metadata = {
  title: {
    absolute: `${strings.pages.learn.title} | ${siteConfig.brandDisplay}`,
  },
  description: strings.pages.learn.description,
  alternates: {
    canonical: "/learn/",
  },
};

export default function LearnPage() {
  const curriculum = getLearnCurriculum();

  return <LearnWorkspace curriculum={curriculum} />;
}
