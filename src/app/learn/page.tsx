import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { LearnWorkspace } from "@/components/learn/LearnWorkspace";
import { getLearnCurriculum } from "@/lib/learn";

export const metadata: Metadata = {
  title: {
    absolute: "Learn | vestment.in",
  },
  description:
    "Learn investing through clear explanations, visuals and videos at vestment.in",
  alternates: {
    canonical: "/learn/",
  },
};

export default function LearnPage() {
  const curriculum = getLearnCurriculum();

  return (
    <>
      <SiteHeader />
      <LearnWorkspace curriculum={curriculum} />
    </>
  );
}
