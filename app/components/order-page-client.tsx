"use client";

import Image from "next/image";
import { useMemo, useState, type ReactNode } from "react";
import type { MenuCategory, MenuItem } from "@/app/lib/restaurants";
import {
  MenuItemDetailsModal,
  type MenuItemDetails,
} from "@/app/components/menu-item-details-modal";

type CartLine = {
  item: MenuItem;
  quantity: number;
  notes: string;
};

type OrderType = "takeaway" | "delivery" | "dine_in";
type DietFilter = "all" | "veg" | "non_veg";

type OrderResponse = {
  data?: {
    orderNumber: string;
    total: number;
  };
  error?: string;
};

function formatMoney(value: number, currency: string) {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `${currency} ${value.toFixed(Number.isInteger(value) ? 0 : 2)}`;
  }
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

function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <p
      className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em]"
      style={{ color: "var(--theme-muted)" }}
    >
      {children}
    </p>
  );
}

export function OrderPageClient({
  restaurantName,
  subdomain,
  currency,
  menu,
}: {
  restaurantName: string;
  subdomain: string;
  currency: string;
  menu: MenuCategory[];
}) {
  const [activeCategory, setActiveCategory] = useState(menu[0]?.id ?? "");
  const [dietFilter, setDietFilter] = useState<DietFilter>("all");
  const [servicePeriodFilter, setServicePeriodFilter] = useState("all");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [cart, setCart] = useState<Record<string, CartLine>>({});
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderType, setOrderType] = useState<OrderType>("takeaway");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItemDetails | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const lines = useMemo(() => Object.values(cart), [cart]);
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce(
    (sum, line) => sum + line.item.priceAmount * line.quantity,
    0
  );
  const filteredMenu = useMemo(
    () => filterMenu(menu, dietFilter, servicePeriodFilter),
    [menu, dietFilter, servicePeriodFilter]
  );
  const servicePeriods = useMemo(
    () =>
      Array.from(
        new Set(
          menu.flatMap((category) =>
            category.items.flatMap((item) => item.servicePeriods ?? [])
          )
        )
      ),
    [menu]
  );

  function updateDietFilter(nextFilter: DietFilter) {
    const nextMenu = filterMenu(menu, nextFilter, servicePeriodFilter);
    setDietFilter(nextFilter);
    setActiveCategory(nextMenu[0]?.id ?? "");
  }

  function updateServicePeriodFilter(nextFilter: string) {
    const nextMenu = filterMenu(menu, dietFilter, nextFilter);
    setServicePeriodFilter(nextFilter);
    setActiveCategory(nextMenu[0]?.id ?? "");
  }

  function scrollToCategory(categoryId: string) {
    setActiveCategory(categoryId);
    document.getElementById(categoryId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function updateQuantity(item: MenuItem, nextQuantity: number) {
    setMessage(null);
    setError(null);
    setCart((current) => {
      const quantity = Math.max(0, Math.min(99, nextQuantity));
      const next = { ...current };

      if (quantity === 0) {
        delete next[item.id];
        return next;
      }

      next[item.id] = {
        item,
        quantity,
        notes: current[item.id]?.notes ?? "",
      };
      return next;
    });
  }

  function updateNotes(itemId: string, notes: string) {
    setCart((current) => {
      const line = current[itemId];
      if (!line) return current;

      return {
        ...current,
        [itemId]: {
          ...line,
          notes,
        },
      };
    });
  }

  async function submitOrder() {
    setIsSubmitting(true);
    setMessage(null);
    setError(null);

    try {
      const response = await fetch("/api/storefront-orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subdomain,
          customerName,
          customerPhone,
          orderType,
          address,
          note,
          items: lines.map((line) => ({
            id: line.item.id,
            quantity: line.quantity,
            notes: line.notes,
          })),
        }),
      });
      const body = (await response.json()) as OrderResponse;

      if (!response.ok || !body.data) {
        throw new Error(body.error ?? "Unable to place order.");
      }

      setCart({});
      setAddress("");
      setNote("");
      setIsCartOpen(false);
      setMessage(
        `Order ${body.data.orderNumber} placed. Total: ${formatMoney(body.data.total, currency)}.`
      );
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to place order."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const cartPanel = (
    <div
      className="rounded-[1.6rem] p-6"
      style={{
        backgroundColor: "var(--theme-bg-surface)",
        border: "1px solid var(--theme-border)",
      }}
    >
      <p
        className="text-xs font-semibold uppercase tracking-[0.24em]"
        style={{ color: "var(--theme-accent)" }}
      >
        {restaurantName} cart
      </p>
      <h2
        className="display-title mt-3 text-4xl leading-none"
        style={{ color: "var(--theme-fg)" }}
      >
        {itemCount} item{itemCount === 1 ? "" : "s"}
      </h2>

      {lines.length === 0 ? (
        <p className="mt-5 text-sm leading-7" style={{ color: "var(--theme-muted)" }}>
          Add items from the menu to start an order.
        </p>
      ) : (
        <div className="mt-6 space-y-4">
          {lines.map((line) => (
            <div key={line.item.id} className="border-b pb-4 last:border-b-0"
              style={{ borderColor: "var(--theme-border)" }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold" style={{ color: "var(--theme-fg)" }}>
                    {line.quantity} x {line.item.name}
                  </p>
                  <p className="mt-1 text-xs" style={{ color: "var(--theme-muted)" }}>
                    {formatMoney(line.item.priceAmount * line.quantity, currency)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    updateQuantity(line.item, 0);
                  }}
                  className="text-xs font-semibold uppercase tracking-[0.18em] opacity-70 transition hover:opacity-100"
                  style={{ color: "var(--theme-muted)" }}
                >
                  Remove
                </button>
              </div>
              <input
                value={line.notes}
                onClick={(event) => event.stopPropagation()}
                onChange={(event) => updateNotes(line.item.id, event.target.value)}
                placeholder="Item note"
                className="mt-3 w-full rounded-full border bg-transparent px-4 py-2 text-sm outline-none"
                style={{
                  borderColor: "var(--theme-border)",
                  color: "var(--theme-fg)",
                }}
              />
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 border-t pt-5" style={{ borderColor: "var(--theme-border)" }}>
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold" style={{ color: "var(--theme-muted)" }}>
            Total
          </span>
          <span className="text-xl font-semibold" style={{ color: "var(--theme-fg)" }}>
            {formatMoney(subtotal, currency)}
          </span>
        </div>
      </div>

      <div className="mt-6 grid gap-3">
        <input
          value={customerName}
          onChange={(event) => setCustomerName(event.target.value)}
          placeholder="Your name"
          className="rounded-full border bg-transparent px-4 py-3 text-sm outline-none"
          style={{ borderColor: "var(--theme-border)", color: "var(--theme-fg)" }}
        />
        <input
          value={customerPhone}
          onChange={(event) => setCustomerPhone(event.target.value)}
          placeholder="Phone number"
          className="rounded-full border bg-transparent px-4 py-3 text-sm outline-none"
          style={{ borderColor: "var(--theme-border)", color: "var(--theme-fg)" }}
        />
        <select
          value={orderType}
          onChange={(event) => setOrderType(event.target.value as OrderType)}
          className="rounded-full border bg-transparent px-4 py-3 text-sm outline-none"
          style={{ borderColor: "var(--theme-border)", color: "var(--theme-fg)" }}
        >
          <option value="takeaway">Takeaway</option>
          <option value="delivery">Delivery</option>
          <option value="dine_in">Dine in</option>
        </select>
        {orderType === "delivery" && (
          <textarea
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Delivery address"
            rows={3}
            className="rounded-[1.2rem] border bg-transparent px-4 py-3 text-sm outline-none"
            style={{ borderColor: "var(--theme-border)", color: "var(--theme-fg)" }}
          />
        )}
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Order note"
          rows={3}
          className="rounded-[1.2rem] border bg-transparent px-4 py-3 text-sm outline-none"
          style={{ borderColor: "var(--theme-border)", color: "var(--theme-fg)" }}
        />
      </div>

      {message && (
        <p className="mt-4 rounded-[1rem] px-4 py-3 text-sm" style={{ backgroundColor: "var(--theme-pill-bg)", color: "var(--theme-pill-fg)" }}>
          {message}
        </p>
      )}
      {error && (
        <p className="mt-4 rounded-[1rem] bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={submitOrder}
        disabled={isSubmitting || lines.length === 0}
        className="mt-6 w-full rounded-full px-5 py-4 text-sm font-semibold uppercase tracking-[0.22em] transition disabled:cursor-not-allowed disabled:opacity-45"
        style={{
          backgroundColor: "var(--theme-fg)",
          color: "var(--theme-bg)",
        }}
      >
        {isSubmitting ? "Placing order..." : "Place order"}
      </button>
      <p className="mt-3 text-center text-xs leading-5" style={{ color: "var(--theme-muted)" }}>
        Payment is collected by the restaurant.
      </p>
    </div>
  );

  const dietOptions: Array<{ label: string; value: DietFilter }> = [
    { label: "All", value: "all" },
    { label: "Veg", value: "veg" },
    { label: "Non-veg", value: "non_veg" },
  ];

  return (
    <div className="grid gap-8 pb-28 lg:grid-cols-[minmax(0,1fr)_390px] lg:pb-0">
      <section>
        <div
          className="sticky top-[5.75rem] z-20 -mx-5 mb-8 space-y-2 border-y px-4 py-3 backdrop-blur-xl sm:top-[7.25rem] sm:mx-0 sm:rounded-[1.6rem] sm:border"
          style={{
            backgroundColor: "color-mix(in srgb, var(--theme-bg) 88%, transparent)",
            borderColor: "var(--theme-border)",
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <FieldLabel>Categories</FieldLabel>
              <p className="truncate text-[0.68rem]" style={{ color: "var(--theme-muted)" }}>
                {activeCategory
                  ? filteredMenu.find((category) => category.id === activeCategory)?.name ?? "Menu"
                  : "Menu"}
                {" / "}
                {dietFilter === "all"
                  ? "All"
                  : dietFilter === "veg"
                    ? "Veg"
                    : "Non-veg"}
                {" / "}
                {servicePeriodFilter === "all" ? "All day" : servicePeriodFilter}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowMobileFilters((isOpen) => !isOpen)}
              className="shrink-0 rounded-full border px-3 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.12em] sm:px-3.5 sm:text-[0.62rem]"
              style={{
                backgroundColor: showMobileFilters
                  ? "var(--theme-pill-bg)"
                  : "var(--theme-bg-surface)",
                borderColor: "var(--theme-border)",
                color: showMobileFilters
                  ? "var(--theme-pill-fg)"
                  : "var(--theme-muted)",
              }}
            >
              Filters
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {filteredMenu.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => scrollToCategory(category.id)}
                className="shrink-0 rounded-full px-3 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.12em] transition hover:opacity-80 sm:px-4 sm:text-[0.68rem] sm:tracking-[0.16em]"
                style={{
                  backgroundColor:
                    activeCategory === category.id
                      ? "var(--theme-pill-bg)"
                      : "var(--theme-bg-surface)",
                  color:
                    activeCategory === category.id
                      ? "var(--theme-pill-fg)"
                      : "var(--theme-muted)",
                  border: "1px solid var(--theme-border)",
                }}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className={`${showMobileFilters ? "block" : "hidden"}`}>
            <FieldLabel>Diet</FieldLabel>
            <div
              className="mb-3 flex flex-wrap gap-1.5"
              style={{
                color: "var(--theme-muted)",
              }}
            >
              {dietOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    updateDietFilter(option.value);
                    setShowMobileFilters(false);
                  }}
                  className="rounded-full border px-2 py-1 text-[0.54rem] font-semibold uppercase tracking-[0.08em] transition hover:opacity-80"
                  style={{
                    backgroundColor:
                      dietFilter === option.value
                        ? "var(--theme-pill-bg)"
                        : "var(--theme-bg-surface)",
                    borderColor: "var(--theme-border)",
                    color:
                      dietFilter === option.value
                        ? "var(--theme-pill-fg)"
                        : "var(--theme-muted)",
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>

            {servicePeriods.length > 0 && (
              <div>
                <FieldLabel>Service period</FieldLabel>
                <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                  {["all", ...servicePeriods].map((period) => (
                    <button
                      key={period}
                      type="button"
                      onClick={() => {
                        updateServicePeriodFilter(period);
                        setShowMobileFilters(false);
                      }}
                      className="min-w-0 rounded-full border px-3 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.1em] transition hover:opacity-80 sm:px-3.5 sm:text-[0.62rem]"
                      style={{
                        backgroundColor:
                          servicePeriodFilter === period
                            ? "var(--theme-pill-bg)"
                            : "var(--theme-bg-surface)",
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
              </div>
            )}
          </div>
        </div>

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
            {filteredMenu.map((category) => (
            <section key={category.id} id={category.id} className="scroll-mt-36 sm:scroll-mt-40">
              <h2
                className="display-title text-3xl leading-none sm:text-5xl"
                style={{ color: "var(--theme-fg)" }}
              >
                {category.name}
              </h2>
              <div className="mt-6 grid gap-4">
                {category.items.map((item) => {
                  const quantity = cart[item.id]?.quantity ?? 0;

                  return (
                    <article
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedItem({ item, categoryName: category.name })}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setSelectedItem({ item, categoryName: category.name });
                        }
                      }}
                      className="cursor-pointer overflow-hidden rounded-[1.6rem] transition hover:-translate-y-0.5 hover:shadow-xl"
                      style={{
                        backgroundColor: "var(--theme-bg-surface)",
                        border: "1px solid var(--theme-border)",
                      }}
                    >
                      <div
                        className={`grid ${item.image ? "sm:grid-cols-[150px_minmax(0,1fr)]" : ""}`}
                      >
                        {item.image && (
                          <div className="relative min-h-[10rem] sm:min-h-full">
                            <Image
                              src={item.image}
                              alt={item.imageAlt ?? item.name}
                              fill
                              sizes="(max-width: 640px) 100vw, 150px"
                              className="object-cover"
                            />
                          </div>
                        )}
                        <div className="grid gap-5 p-4 sm:p-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
                          <div className="min-w-0">
                            <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                              <h3
                                className="display-title text-2xl leading-none sm:text-3xl"
                                style={{ color: "var(--theme-fg)" }}
                              >
                                {item.name}
                              </h3>
                              <p
                                className="shrink-0 text-sm font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em]"
                                style={{ color: "var(--theme-accent-deep)" }}
                              >
                                {item.price}
                              </p>
                            </div>
                            {item.description && (
                              <p
                                className="mt-4 text-sm leading-7"
                                style={{ color: "var(--theme-muted)" }}
                              >
                                {item.description}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center justify-between gap-3 rounded-full border p-1 sm:justify-start sm:border-0 sm:p-0"
                            style={{ borderColor: "var(--theme-border)" }}
                          >
                            <button
                              type="button"
                              aria-label={`Remove ${item.name}`}
                              onClick={(event) => {
                                event.stopPropagation();
                                updateQuantity(item, quantity - 1);
                              }}
                              className="h-10 w-10 rounded-full border text-lg transition hover:opacity-70"
                              style={{
                                borderColor: "var(--theme-border)",
                                color: "var(--theme-fg)",
                              }}
                            >
                              -
                            </button>
                            <span
                              className="min-w-8 text-center text-sm font-semibold"
                              style={{ color: "var(--theme-fg)" }}
                            >
                              {quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Add ${item.name}`}
                              onClick={(event) => {
                                event.stopPropagation();
                                updateQuantity(item, quantity + 1);
                              }}
                              className="h-10 w-10 rounded-full border text-lg transition hover:opacity-70"
                              style={{
                                borderColor: "var(--theme-border)",
                                backgroundColor: "var(--theme-pill-bg)",
                                color: "var(--theme-pill-fg)",
                              }}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
            ))}
          </div>
        )}
      </section>

      <aside className="hidden lg:sticky lg:top-[7.25rem] lg:block lg:self-start">
        {cartPanel}
      </aside>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden"
        style={{
          backgroundColor: "color-mix(in srgb, var(--theme-bg) 94%, transparent)",
          borderColor: "var(--theme-border)",
        }}
      >
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="flex w-full items-center justify-between gap-4 rounded-full px-5 py-4 text-left shadow-2xl"
          style={{
            backgroundColor: "var(--theme-fg)",
            color: "var(--theme-bg)",
          }}
        >
          <span className="min-w-0">
            <span className="block text-xs font-semibold uppercase tracking-[0.18em] opacity-75">
              Cart
            </span>
            <span className="block truncate text-sm font-semibold">
              {itemCount} item{itemCount === 1 ? "" : "s"} · {formatMoney(subtotal, currency)}
            </span>
          </span>
          <span className="shrink-0 text-sm font-semibold uppercase tracking-[0.18em]">
            View
          </span>
        </button>
      </div>

      {isCartOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Close cart"
            className="absolute inset-0 bg-black/35"
            onClick={() => setIsCartOpen(false)}
          />
          <div
            className="absolute inset-x-0 bottom-0 max-h-[85svh] overflow-y-auto rounded-t-[1.6rem] p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
            style={{
              backgroundColor: "var(--theme-bg)",
            }}
          >
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em]"
                style={{
                  borderColor: "var(--theme-border)",
                  color: "var(--theme-fg)",
                }}
              >
                Close
              </button>
            </div>
            {cartPanel}
          </div>
        </div>
      )}
      <MenuItemDetailsModal
        details={selectedItem}
        onClose={() => setSelectedItem(null)}
        quantity={selectedItem ? cart[selectedItem.item.id]?.quantity ?? 0 : 0}
        onQuantityChange={updateQuantity}
      />
    </div>
  );
}
