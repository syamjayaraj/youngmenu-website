import { NextResponse } from "next/server";
import { createStorefrontOrder } from "@/app/lib/storefront-orders";

function requestSubdomain(request: Request) {
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const hostname = host?.split(",")[0]?.trim().split(":")[0].toLowerCase();
  const rootDomains = (
    process.env.ROOT_DOMAINS ??
    process.env.ROOT_DOMAIN ??
    "youngmenu.com"
  )
    .split(",")
    .map((domain) => domain.trim().toLowerCase())
    .filter(Boolean);

  if (!hostname) return undefined;

  for (const rootDomain of rootDomains) {
    if (hostname.endsWith(`.${rootDomain}`)) {
      const subdomain = hostname.slice(0, hostname.length - rootDomain.length - 1);
      return subdomain && subdomain !== "www" ? subdomain : undefined;
    }
  }

  if (/^[^.]+\.localhost$/.test(hostname)) {
    return hostname.replace(".localhost", "");
  }

  return undefined;
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const order = await createStorefrontOrder({
      ...payload,
      subdomain: requestSubdomain(request) ?? payload.subdomain,
    });

    return NextResponse.json({ data: order }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to place order.";

    return NextResponse.json({ error: message }, { status: 400 });
  }
}
