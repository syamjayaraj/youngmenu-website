import { productOrigin } from '@/app/lib/product-links';
export function GET(request: Request) {
  return Response.redirect(productOrigin('MANAGER_URL') || new URL('/contact?subject=manager-access', request.url), 303);
}
