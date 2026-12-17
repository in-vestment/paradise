import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

interface PageShellProps {
  children: ReactNode;
  fullBleed?: boolean;
  showFooter?: boolean;
}

export function PageShell({
  children,
  fullBleed = false,
  showFooter = true,
}: PageShellProps) {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className={fullBleed ? undefined : "page-content"}>
        {fullBleed ? children : <div className="wrapper">{children}</div>}
      </main>
      {showFooter && <SiteFooter />}
    </>
  );
}
