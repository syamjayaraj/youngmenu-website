import { notFound } from "next/navigation";
import {
  getAllStoreSubdomains,
  getRestaurantData,
} from "@/app/lib/cms-restaurants";
import { RevealObserver } from "@/app/components/reveal-observer";
import "../store.css";

export const revalidate = 60;

export async function generateStaticParams() {
  const subdomains = await getAllStoreSubdomains();
  return subdomains.map((subdomain) => ({ subdomain }));
}

export default async function StoreLayout({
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
    <div
      data-theme={restaurant.theme}
      style={{ backgroundColor: "var(--theme-bg)", color: "var(--theme-fg)" }}
    >
      <RevealObserver />
      {children}
    </div>
  );
}
