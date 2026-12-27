"use client";

import Image from "next/image";
import { useState } from "react";
import {
  MenuItemDetailsModal,
  type MenuItemDetails,
} from "@/app/components/menu-item-details-modal";
import type { MenuItem } from "@/app/lib/restaurants";

export type SignatureCarouselItem = MenuItem & {
  categoryName: string;
};

export function SignatureCarousel({
  items,
}: {
  items: SignatureCarouselItem[];
}) {
  const [selectedItem, setSelectedItem] = useState<MenuItemDetails | null>(null);
  const visibleItems = items.slice(0, 9);
  const carouselItems =
    visibleItems.length > 1 ? [...visibleItems, ...visibleItems] : visibleItems;

  if (visibleItems.length === 0) {
    return null;
  }

  return (
    <div className="-mx-5 mt-14 overflow-hidden sm:-mx-6 lg:-mx-8">
      <div
        className="signature-marquee flex w-max gap-4 px-5 sm:gap-5 sm:px-6 lg:px-8"
        aria-label="Signature dishes carousel"
        style={{
          animationDuration: `${Math.max(visibleItems.length * 5, 24)}s`,
        }}
      >
        {carouselItems.map((item, index) => (
          <article
            key={`${item.id}-${index}`}
            data-reveal={index < visibleItems.length ? true : undefined}
            role="button"
            tabIndex={index >= visibleItems.length ? -1 : 0}
            onClick={() =>
              setSelectedItem({ item, categoryName: item.categoryName })
            }
            onKeyDown={(event) => {
              if (
                index < visibleItems.length &&
                (event.key === "Enter" || event.key === " ")
              ) {
                event.preventDefault();
                setSelectedItem({ item, categoryName: item.categoryName });
              }
            }}
            className={`${index < visibleItems.length ? "reveal" : ""} flex w-[82vw] shrink-0 cursor-pointer flex-col overflow-hidden rounded-[1.8rem] sm:w-[24rem] lg:w-[28rem]`}
            aria-hidden={index >= visibleItems.length}
            style={{
              backgroundColor: "var(--theme-bg)",
              border: "1px solid var(--theme-border)",
            }}
          >
            <div className="relative min-h-[15rem] overflow-hidden">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.imageAlt ?? item.name}
                  fill
                  sizes="(max-width: 640px) 82vw, (max-width: 1024px) 24rem, 28rem"
                  className="object-cover"
                />
              ) : (
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--theme-pill-bg), var(--theme-bg-surface))",
                  }}
                />
              )}
              <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[#241813]">
                Signature
              </div>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p
                className="text-[0.62rem] font-semibold uppercase tracking-[0.22em]"
                style={{ color: "var(--theme-accent)" }}
              >
                {item.categoryName}
              </p>
              <h3
                className="display-title mt-3 text-3xl leading-none"
                style={{ color: "var(--theme-fg)" }}
              >
                {item.name}
              </h3>
              {item.description && (
                <p
                  className="mt-5 line-clamp-3 text-sm leading-7"
                  style={{ color: "var(--theme-muted)" }}
                >
                  {item.description}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
      <MenuItemDetailsModal
        details={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
