import Link from "next/link";
import Image from "next/image";
import type { Restaurant } from "@/app/lib/restaurants";
import { buildStoreHref } from "@/app/lib/subdomain";

export async function StoreFooter({ restaurant }: { restaurant: Restaurant }) {
  const menuHref = await buildStoreHref(restaurant.subdomain, "/menu");

  return (
    <footer
      className="py-10"
      style={{
        borderTop: "1px solid var(--theme-border)",
        backgroundColor: "var(--theme-bg)",
        color: "var(--theme-muted)",
      }}
    >
      <div className="site-shell flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex min-w-0 items-center gap-3">
        {restaurant.logo && (
          <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border p-1.5"
            style={{
              backgroundColor: "var(--theme-bg-surface)",
              borderColor: "var(--theme-border)",
            }}
          >
            <Image
              src={restaurant.logo.image}
              alt={restaurant.logo.imageAlt ?? restaurant.name}
              width={34}
              height={34}
              className="h-full w-full object-contain"
            />
          </span>
        )}
          <div className="min-w-0">
            <p
              className="truncate font-display text-2xl leading-none tracking-[-0.04em]"
              style={{ color: "var(--theme-fg)" }}
            >
              {restaurant.name}
            </p>
            <p className="mt-1 text-[0.62rem] uppercase tracking-[0.22em] opacity-70">
              Powered by YoungMenu
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.24em]">
          <Link
            href={menuHref}
            className="transition hover:opacity-70"
          >
            Menu
          </Link>
          <span aria-hidden="true">·</span>
          <Link
            href="https://youngmenu.com"
            className="transition hover:opacity-70"
          >
            YoungMenu
          </Link>
        </div>
      </div>
    </footer>
  );
}
