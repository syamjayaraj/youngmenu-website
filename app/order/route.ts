import { productOrigin } from '@/app/lib/product-links';
export function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get('store')?.trim() || '';
  if (slug && !/^[a-zA-Z0-9-]{1,100}$/.test(slug)) return Response.json({ error: 'Enter the business link name using letters, numbers and hyphens.' }, { status: 400 });
  const destination = productOrigin('STOREFRONT_URL');
  if (!destination) return Response.redirect(new URL('/contact?subject=ordering-link', request.url), 303);
  if (slug) destination.pathname = `/s/${encodeURIComponent(slug)}`;
  return Response.redirect(destination, 303);
}
