import Link from "next/link";
import { Icon } from "@/app/components/brand-icon";
import { Logo } from "@/app/components/logo";
import { EMAIL, PHONE, PHONE_HREF, SOCIALS } from "@/app/lib/site";

const columns = [
  {
    title: "YoungMenu Manager",
    links: [
      { href: "/youngmenu-manager", label: "Overview" },
      { href: "/features", label: "Features" },
      { href: "/youngmenu-manager/pricing", label: "Pricing" },
    ],
  },
  {
    title: "YoungMenu Store",
    links: [{ href: "/youngmenu", label: "Order from a business" }],
  },
  {
    title: "Company",
    links: [
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy-policy", label: "Privacy policy" },
      { href: "/terms-of-service", label: "Terms of service" },
      { href: "/cookie-policy", label: "Cookie policy" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-about">
            <Logo />
            <p>
              Management software for restaurants, cafes and home bakers, and
              direct ordering for their customers.
            </p>
            <address>
              Floyet Labs &amp; Technologies LLP
              <br />
              Door No: 2211, 2/1149/I 100
              <br />
              Hilite Business Park, Kozhikode 673014
            </address>
            <p>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <br />
              <a href={PHONE_HREF}>{PHONE}</a>
            </p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-end">
          <p>
            © {new Date().getFullYear()} YoungMenu. All rights reserved. Powered
            by <a href="https://floyet.com">Floyet</a>.
          </p>
          <ul>
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`YoungMenu on ${s.name}`}
                >
                  <Icon name={s.name} size={19} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
