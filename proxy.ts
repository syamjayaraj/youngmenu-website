import { NextRequest, NextResponse } from "next/server";

/**
 * Store pages now live at youngmenu.com/store/<slug>.
 * The old per-restaurant subdomains (dine-house-restaurant.youngmenu.com) are
 * retired: any request that still arrives on one is redirected permanently to
 * the path form, keeping the rest of the URL (menu, order, …).
 */
const ROOT_DOMAINS = (process.env.ROOT_DOMAINS ?? process.env.ROOT_DOMAIN ?? "youngmenu.com")
  .split(",")
  .map((d) => d.trim().toLowerCase())
  .filter(Boolean);

const SITE_URL = (process.env.SITE_URL ?? "https://youngmenu.com").replace(/\/+$/, "");

function hostnameOf(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-host");
  const host = forwarded?.split(",")[0]?.trim() || request.headers.get("host") || "";
  return host.split(":")[0].toLowerCase();
}

function legacyStoreSlug(hostname: string): string | null {
  for (const root of ROOT_DOMAINS) {
    if (hostname === root || hostname === `www.${root}`) return null;
    if (hostname.endsWith(`.${root}`)) {
      const sub = hostname.slice(0, hostname.length - root.length - 1);
      if (!sub || sub === "www" || sub === "manager" || sub === "cms" || sub === "api" || sub === "app") return null;
      return sub;
    }
  }
  return null;
}

export function proxy(request: NextRequest): NextResponse {
  const slug = legacyStoreSlug(hostnameOf(request));
  if (!slug) return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  const target = `${SITE_URL}/store/${slug}${pathname === "/" ? "" : pathname}${search}`;
  return NextResponse.redirect(target, 301);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|cms-media/|api/).*)"],
};
