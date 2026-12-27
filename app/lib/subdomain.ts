import "server-only";

import { headers } from "next/headers";

/**
 * Returns the store subdomain if this request arrived via a subdomain rewrite
 * (i.e. proxy.ts set the x-store-subdomain header), or null otherwise.
 *
 * Usage in any async Server Component:
 *
 *   const subdomain = await getRequestSubdomain();
 *   const isSubdomain = subdomain !== null;
 */
export async function getRequestSubdomain(): Promise<string | null> {
  const headersList = await headers();
  return headersList.get("x-store-subdomain");
}

/**
 * Build an href for a store-scoped path that works under both routing modes:
 *
 *   Subdomain mode  (dine-house.youngmenu.com): buildStoreHref("dine-house", "/menu") -> "/menu"
 *   Path mode       (youngmenu.com/store/...): buildStoreHref("dine-house", "/menu") -> "/store/dine-house/menu"
 *
 * Pass "" or "/" as `path` to get the store root.
 */
export async function buildStoreHref(
  subdomain: string,
  path: string = "/"
): Promise<string> {
  const requestSubdomain = await getRequestSubdomain();
  const normPath =
    path.startsWith("/") || path.startsWith("#") ? path : `/${path}`;

  if (requestSubdomain) {
    // Running under the store's own subdomain — use root-relative paths so
    // the browser stays on the same subdomain.
    return normPath === "/" ? "/" : normPath;
  }

  // Running under the shared domain path routing.
  const base = `/store/${subdomain}`;
  return normPath === "/" ? base : `${base}${normPath}`;
}
