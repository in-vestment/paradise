import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";

interface PageShellProps {
  children: ReactNode;
  fullBleed?: boolean;
}

export function PageShell({
  children,
  fullBleed = false,
}: PageShellProps) {
  return (
    <>
      <main id="main-content" className={fullBleed ? undefined : "page-content"}>
        {fullBleed ? children : <div className="wrapper">{children}</div>}
      </main>
      <SiteFooter />
    </>
  );
}
