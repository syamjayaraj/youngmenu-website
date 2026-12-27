import { NextRequest, NextResponse } from "next/server";

import { getAllStoreSubdomains, getRestaurantData } from "@/app/lib/cms-restaurants";

export const revalidate = 60;

/** Public store directory for the YoungMenu customer app: GET /api/stores?q=biryani */
export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") ?? "").trim().toLowerCase();
  const slugs = await getAllStoreSubdomains();
  const stores = (await Promise.all(slugs.map((slug) => getRestaurantData(slug).catch(() => undefined))))
    .filter((r): r is NonNullable<typeof r> => Boolean(r))
    .map((r) => ({
      slug: r.subdomain,
      name: r.name,
      tagline: r.tagline,
      address: r.contact.address,
      phone: r.contact.phone,
      logo: r.logo?.image,
      hero: r.hero.image,
      openingHours: r.contact.openingHours,
      whatsappNumber: r.contact.whatsappNumber,
      googleMapsUrl: r.contact.googleMapsUrl,
      instagramUrl: r.social.instagramUrl,
      ordersOnline: Boolean(r.contact.orderUrl),
    }))
    .filter((s) => !q || [s.name, s.tagline, s.address].some((v) => v?.toLowerCase().includes(q)))
    .sort((a, b) => a.name.localeCompare(b.name));
  return NextResponse.json({ stores }, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
}
