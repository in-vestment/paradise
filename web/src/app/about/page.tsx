import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ProseArticle } from "@/components/layout/ProseArticle";
import { getStaticPage } from "@/lib/markdown";

const page = getStaticPage("about");

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: {
    canonical: "/about/",
  },
};

export default function AboutPage() {
  return (
    <PageShell>
      <ProseArticle title={page.title} html={page.html} />
    </PageShell>
  );
}
