import type { ReactNode } from "react";
import { Reveal } from "@/app/components/reveal";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";

/** Page shell: header, content, footer. */
export function Site({ children }: { children: ReactNode }) {
  return (
    <div className="site">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="content">{children}</main>
      <SiteFooter />
      <Reveal />
    </div>
  );
}
