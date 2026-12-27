import Image from "next/image";
import Link from "next/link";
import type { Restaurant } from "@/app/lib/restaurants";
import { buildStoreHref } from "@/app/lib/subdomain";

export async function StoreHeader({ restaurant }: { restaurant: Restaurant }) {
  const storeHref = await buildStoreHref(restaurant.subdomain);
  const visitHref = await buildStoreHref(restaurant.subdomain, "#visit");
  const menuHref = await buildStoreHref(restaurant.subdomain, "/menu");
  const orderHref = await buildStoreHref(restaurant.subdomain, "/order");

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div className="site-shell">
        <div
          className="flex items-center justify-between gap-3 rounded-[1.4rem] border px-3 py-3 shadow-[0_14px_60px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:gap-4 sm:rounded-[2rem] sm:px-4"
          style={{
            backgroundColor: "var(--theme-header-bg)",
            color: "var(--theme-header-fg)",
            borderColor: "rgba(255,255,255,0.10)",
          }}
        >
          <Link
            href={storeHref}
            className="flex min-w-0 items-center gap-3 transition hover:opacity-80"
          >
            {restaurant.logo && (
              <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/90 p-1.5 sm:h-10 sm:w-10">
                <Image
                  src={restaurant.logo.image}
                  alt={restaurant.logo.imageAlt ?? restaurant.name}
                  width={32}
                  height={32}
                  className="h-full w-full object-contain"
                />
              </span>
            )}
            <span className="flex min-w-0 flex-col">
              <span className="max-w-[9.5rem] truncate font-display text-[1.12rem] leading-none tracking-[-0.04em] sm:max-w-none sm:text-[1.3rem]">
                {restaurant.name}
              </span>
            </span>
          </Link>

          <nav
            aria-label="Store navigation"
            className="flex shrink-0 items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] sm:text-[0.74rem] sm:tracking-[0.24em]"
          >
            <Link
              href={orderHref}
              className="rounded-full px-3 py-2 opacity-95 transition hover:opacity-100"
              style={{
                backgroundColor: "#ffffff",
                color: "#241813",
              }}
            >
              Order
            </Link>
            <Link
              href={visitHref}
              className="hidden rounded-full px-3 py-2 opacity-75 transition hover:bg-white/10 hover:opacity-100 sm:block"
            >
              Visit
            </Link>
            <Link
              href={menuHref}
              className="rounded-full border border-white/25 px-3 py-2 opacity-90 transition hover:bg-white/10 hover:opacity-100 sm:px-4"
            >
              <span className="sm:hidden">Menu</span>
              <span className="hidden sm:inline">Full Menu</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
