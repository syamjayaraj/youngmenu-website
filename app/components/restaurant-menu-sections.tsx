"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Image from "next/image";
import type {
  DietaryTag,
  MenuCategory,
  MenuItem,
  Restaurant,
} from "@/app/lib/restaurants";
import {
  MenuItemDetailsModal,
  type MenuItemDetails,
} from "@/app/components/menu-item-details-modal";

type DietFilter = "all" | "veg" | "non_veg";

const dietaryMeta: Record<DietaryTag, { label: string; title: string }> = {
  v: { label: "V", title: "Vegetarian" },
  vg: { label: "VG", title: "Vegan" },
  gf: { label: "GF", title: "Gluten Free" },
  df: { label: "DF", title: "Dairy Free" },
};

function revealStyle(delay: string): CSSProperties {
  return { "--reveal-delay": delay } as CSSProperties;
}

function isVegItem(item: MenuItem) {
  return Boolean(item.dietary?.includes("v"));
}

function filterMenu(
  menu: MenuCategory[],
  dietFilter: DietFilter,
  servicePeriodFilter: string
) {
  return menu
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => {
        const matchesDiet =
          dietFilter === "all" ||
          (dietFilter === "veg" ? isVegItem(item) : !isVegItem(item));
        const matchesServicePeriod =
          servicePeriodFilter === "all" ||
          item.servicePeriods?.includes(servicePeriodFilter);

        return matchesDiet && matchesServicePeriod;
      }),
    }))
    .filter((category) => category.items.length > 0);
}

function DietFilterControl({
  filter,
  onFilterChange,
}: {
  filter: DietFilter;
  onFilterChange: (filter: DietFilter) => void;
}) {
  const options: Array<{ label: string; value: DietFilter }> = [
    { label: "All", value: "all" },
    { label: "Veg", value: "veg" },
    { label: "Non-veg", value: "non_veg" },
  ];

  return (
    <div
      className="mb-8 inline-flex max-w-full overflow-x-auto rounded-full border p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      style={{
        backgroundColor: "var(--theme-bg-surface)",
        borderColor: "var(--theme-border)",
      }}
      aria-label="Filter menu by diet"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onFilterChange(option.value)}
          className="shrink-0 rounded-full px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] transition hover:opacity-80"
          style={{
            backgroundColor:
              filter === option.value ? "var(--theme-pill-bg)" : "transparent",
            color:
              filter === option.value
                ? "var(--theme-pill-fg)"
                : "var(--theme-muted)",
          }}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function MenuDietaryLegend({ restaurant }: { restaurant: Restaurant }) {
  const usedTags = Array.from(
    new Set(
      restaurant.menu.flatMap((category) =>
        category.items.flatMap((item) => item.dietary ?? [])
      )
    )
  );

  if (usedTags.length === 0) {
    return null;
  }

  return (
    <div
      className="flex flex-wrap gap-x-6 gap-y-3 rounded-[1.5rem] p-5"
      style={{
        backgroundColor: "var(--theme-bg-surface)",
        border: "1px solid var(--theme-border)",
      }}
    >
      <p
        className="w-full text-[0.68rem] font-semibold uppercase tracking-[0.3em]"
        style={{ color: "var(--theme-muted)" }}
      >
        Dietary guide
      </p>
      {usedTags.map((tag) => (
        <div key={tag} className="flex items-center gap-2">
          <span
            className="rounded-full px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em]"
            style={{
              backgroundColor: "var(--theme-pill-bg)",
              color: "var(--theme-pill-fg)",
            }}
          >
            {dietaryMeta[tag]?.label ?? tag.toUpperCase()}
          </span>
          <span className="text-xs" style={{ color: "var(--theme-muted)" }}>
            {dietaryMeta[tag]?.title ?? tag.toUpperCase()}
          </span>
        </div>
      ))}
    </div>
  );
}

export function RestaurantMenuSections({
  animate = true,
  restaurant,
}: {
  animate?: boolean;
  restaurant: Restaurant;
}) {
  const [dietFilter, setDietFilter] = useState<DietFilter>("all");
  const [servicePeriodFilter, setServicePeriodFilter] = useState("all");
  const [selectedItem, setSelectedItem] = useState<MenuItemDetails | null>(null);
  const filteredMenu = useMemo(
    () => filterMenu(restaurant.menu, dietFilter, servicePeriodFilter),
    [restaurant.menu, dietFilter, servicePeriodFilter]
  );

  if (restaurant.menu.length === 0) {
    return (
      <div
        className="rounded-[1.5rem] p-6 text-sm leading-7"
        style={{
          backgroundColor: "var(--theme-bg-surface)",
          border: "1px solid var(--theme-border)",
          color: "var(--theme-muted)",
        }}
      >
        This restaurant has not published menu items yet.
      </div>
    );
  }

  return (
    <div>
      <DietFilterControl filter={dietFilter} onFilterChange={setDietFilter} />

      {restaurant.servicePeriods.length > 0 && (
        <div
          className="-mt-4 mb-8 flex max-w-full gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Filter menu by service period"
        >
          {["all", ...restaurant.servicePeriods].map((period) => (
            <button
              key={period}
              type="button"
              onClick={() => setServicePeriodFilter(period)}
              className="shrink-0 rounded-full border px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition hover:opacity-80"
              style={{
                backgroundColor:
                  servicePeriodFilter === period
                    ? "var(--theme-pill-bg)"
                    : "transparent",
                borderColor: "var(--theme-border)",
                color:
                  servicePeriodFilter === period
                    ? "var(--theme-pill-fg)"
                    : "var(--theme-muted)",
              }}
            >
              {period === "all" ? "All day" : period}
            </button>
          ))}
        </div>
      )}

      {filteredMenu.length === 0 ? (
        <div
          className="rounded-[1.5rem] p-6 text-sm leading-7"
          style={{
            backgroundColor: "var(--theme-bg-surface)",
            border: "1px solid var(--theme-border)",
            color: "var(--theme-muted)",
          }}
        >
          No {dietFilter === "veg" ? "veg" : "non-veg"} items are available.
        </div>
      ) : (
        <div className="space-y-14">
          {filteredMenu.map((category, categoryIndex) => (
        <section key={category.id} id={category.id} className="scroll-mt-36">
          <div
            data-reveal={animate ? true : undefined}
            className={`${animate ? "reveal" : ""} mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between`}
            style={revealStyle(`${categoryIndex * 0.05}s`)}
          >
            <div>
              <p
                className="text-[0.68rem] font-semibold uppercase tracking-[0.3em]"
                style={{ color: "var(--theme-accent)" }}
              >
                {category.items.length} dishes
              </p>
              <h2
                className="display-title mt-3 text-4xl leading-none sm:text-5xl"
                style={{ color: "var(--theme-fg)" }}
              >
                {category.name}
              </h2>
            </div>
            <div
              className="h-px flex-1 sm:ml-6"
              style={{ backgroundColor: "var(--theme-border)" }}
            />
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            {category.items.map((item, itemIndex) => (
              <article
                key={item.id}
                data-reveal={animate ? true : undefined}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedItem({ item, categoryName: category.name })}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedItem({ item, categoryName: category.name });
                  }
                }}
                className={`${animate ? "reveal" : ""} cursor-pointer overflow-hidden rounded-[1.8rem] transition hover:-translate-y-0.5 hover:shadow-xl`}
                style={{
                  ...revealStyle(
                    `${categoryIndex * 0.05 + itemIndex * 0.04 + 0.04}s`
                  ),
                  backgroundColor: "var(--theme-bg-surface)",
                  border: "1px solid var(--theme-border)",
                }}
              >
                <div
                  className={`grid h-full gap-0 ${
                    item.image ? "md:grid-cols-[200px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)]" : ""
                  }`}
                >
                  {item.image && (
                    <div className="relative min-h-[11rem] sm:min-h-[14rem]">
                      <Image
                        src={item.image}
                        alt={item.imageAlt ?? item.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 220px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,8,6,0.06),rgba(12,8,6,0.28))]" />
                    </div>
                  )}

                  <div className="flex min-w-0 flex-col p-5 sm:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <h3
                          className="display-title text-2xl leading-none sm:text-3xl"
                          style={{ color: "var(--theme-fg)" }}
                        >
                          {item.name}
                        </h3>
                        {(item.isSignature || item.isPopular) && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {item.isSignature && (
                              <span
                                className="rounded-full px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.18em]"
                                style={{
                                  backgroundColor: "var(--theme-pill-bg)",
                                  color: "var(--theme-pill-fg)",
                                }}
                              >
                                Signature
                              </span>
                            )}
                            {item.isPopular && (
                              <span
                                className="rounded-full px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.18em]"
                                style={{
                                  backgroundColor: "var(--theme-bg)",
                                  color: "var(--theme-accent-deep)",
                                  border: "1px solid var(--theme-border)",
                                }}
                              >
                                Popular
                              </span>
                            )}
                          </div>
                        )}
                        {item.dietary && item.dietary.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {item.dietary.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.18em]"
                                style={{
                                  backgroundColor: "var(--theme-pill-bg)",
                                  color: "var(--theme-pill-fg)",
                                }}
                                title={dietaryMeta[tag]?.title}
                              >
                                {dietaryMeta[tag]?.label ?? tag.toUpperCase()}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <span
                        className="shrink-0 text-sm font-semibold uppercase tracking-[0.24em]"
                        style={{ color: "var(--theme-accent-deep)" }}
                      >
                        {item.price}
                      </span>
                    </div>

                    {item.description && (
                      <p
                        className="mt-5 text-sm leading-7"
                        style={{ color: "var(--theme-muted)" }}
                      >
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
          ))}
        </div>
      )}
      <MenuItemDetailsModal
        details={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
