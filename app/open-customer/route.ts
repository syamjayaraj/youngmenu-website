import { productOrigin } from '@/app/lib/product-links';

export function GET(request: Request) {
  return Response.redirect(
    productOrigin('CUSTOMER_APP_URL') ||
      productOrigin('STOREFRONT_URL') ||
      new URL('/contact?subject=customer-app', request.url),
    303,
  );
}
