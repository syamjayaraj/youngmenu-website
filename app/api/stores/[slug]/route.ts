import { NextResponse } from "next/server";

import { getRestaurantData } from "@/app/lib/cms-restaurants";

export const revalidate = 60;

/** One store's public profile for the customer app: GET /api/stores/<slug> */
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!/^[a-zA-Z0-9-]{1,100}$/.test(slug)) return NextResponse.json({ error: "Store not found." }, { status: 404 });
  const r = await getRestaurantData(slug).catch(() => undefined);
  if (!r) return NextResponse.json({ error: "Store not found." }, { status: 404 });
  return NextResponse.json({
    store: {
      slug: r.subdomain,
      name: r.name,
      tagline: r.tagline,
      description: r.description,
      address: r.contact.address,
      phone: r.contact.phone,
      email: r.contact.email,
      logo: r.logo?.image,
      hero: r.hero.image,
      openingHours: r.contact.openingHours,
      whatsappNumber: r.contact.whatsappNumber,
      googleMapsUrl: r.contact.googleMapsUrl,
      instagramUrl: r.social.instagramUrl,
      facebookUrl: r.social.facebookUrl,
      ordersOnline: Boolean(r.contact.orderUrl),
      gallery: r.gallery.map((g) => ({ image: g.image, alt: g.imageAlt })),
      branches: r.branches,
      deliveryApps: r.deliveryApps,
    },
  }, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
}
