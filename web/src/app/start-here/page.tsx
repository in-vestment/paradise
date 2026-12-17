import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ProseArticle } from "@/components/layout/ProseArticle";
import { getStaticPage } from "@/lib/markdown";

const page = getStaticPage("start-here");

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: {
    canonical: "/start-here/",
  },
};

export default function StartHerePage() {
  return (
    <PageShell>
      <ProseArticle title={page.title} html={page.html} />
    </PageShell>
  );
}
