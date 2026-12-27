import { notFound } from "next/navigation";
import { getRestaurantData } from "@/app/lib/cms-restaurants";
import { StoreHeader } from "@/app/components/store-header";
import { StoreFooter } from "@/app/components/store-footer";

export default async function StoreSiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ subdomain: string }>;
}) {
  const { subdomain } = await params;
  const restaurant = await getRestaurantData(subdomain);
  if (!restaurant) notFound();

  return (
    <div className="flex min-h-screen flex-col">
      <StoreHeader restaurant={restaurant} />
      <div id="content-root" className="flex-1">
        {children}
      </div>
      <StoreFooter restaurant={restaurant} />
    </div>
  );
}
