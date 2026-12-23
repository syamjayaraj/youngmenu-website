"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/app/components/brand-icon";
import { Logo } from "@/app/components/logo";

const links = [
  { href: "/youngmenu-manager", label: "For businesses" },
  { href: "/youngmenu", label: "For customers" },
  { href: "/features", label: "Features" },
  { href: "/youngmenu-manager/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const read = () => setScrolled(window.scrollY > 24);
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header" data-solid={scrolled || open}>
      <div className="wrap">
        <Logo />
        <nav id="site-nav" className={open ? "is-open" : ""} aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={
                pathname === link.href
                  ? "page"
                  : link.href === "/blog" && pathname.startsWith("/blog/")
                    ? "true"
                    : undefined
              }
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {/* A route handler that redirects, so it must not be prefetched. */}
          <a href="/open-manager" className="nav-sign-in">
            Sign in
          </a>
        </nav>
        <div className="header-end">
          <a href="/open-manager">Sign in</a>
          <Link href="/contact" className="button button-small">
            Contact us
          </Link>
          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} size={open ? 18 : 24} />
          </button>
        </div>
      </div>
    </header>
  );
}
