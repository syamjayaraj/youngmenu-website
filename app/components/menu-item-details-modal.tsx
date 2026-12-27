"use client";

import Image from "next/image";
import { useEffect } from "react";
import type { MenuItem } from "@/app/lib/restaurants";

export type MenuItemDetails = {
  item: MenuItem;
  categoryName?: string;
};

export function MenuItemDetailsModal({
  details,
  onClose,
  quantity,
  onQuantityChange,
}: {
  details: MenuItemDetails | null;
  onClose: () => void;
  quantity?: number;
  onQuantityChange?: (item: MenuItem, nextQuantity: number) => void;
}) {
  const item = details?.item;
  const canAdjustQuantity = Boolean(item && onQuantityChange);

  useEffect(() => {
    if (!item) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  return (
    <div
      className={`fixed inset-0 z-[90] grid place-items-center overflow-hidden p-4 transition duration-300 ${
        item ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!item}
    >
      {item?.image && (
        <>
          <Image
            src={item.image}
            alt=""
            fill
            sizes="100vw"
            aria-hidden="true"
            className="scale-125 object-cover blur-3xl saturate-150"
          />
          <div className="absolute inset-0 bg-black/42" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2),rgba(0,0,0,0.66)_72%)]" />
        </>
      )}
      {!item?.image && (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--theme-pill-bg),rgba(0,0,0,0.72)_72%)]" />
      )}

      <button
        type="button"
        aria-label="Close menu item details"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
      />

      {item && (
        <article className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-[1.5rem] border border-white/18 bg-white/10 shadow-2xl backdrop-blur-xl md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className="relative min-h-[18rem] bg-black/20 md:min-h-[34rem]">
            {item.image ? (
              <Image
                src={item.image}
                alt={item.imageAlt ?? item.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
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
          </div>

          <div className="flex flex-col bg-[color-mix(in_srgb,var(--theme-bg)_90%,transparent)] p-6 sm:p-8">
            {details.categoryName && (
              <p
                className="text-[0.65rem] font-semibold uppercase tracking-[0.24em]"
                style={{ color: "var(--theme-accent)" }}
              >
                {details.categoryName}
              </p>
            )}
            <h2
              className="display-title mt-3 text-4xl leading-none sm:text-5xl"
              style={{ color: "var(--theme-fg)" }}
            >
              {item.name}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.isSignature && (
                <span
                  className="rounded-full px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em]"
                  style={{
                    backgroundColor: "var(--theme-pill-bg)",
                    color: "var(--theme-pill-fg)",
                  }}
                >
                  Signature
                </span>
              )}
              {item.isPopular && (
                <span className="rounded-full border border-current/15 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em]">
                  Popular
                </span>
              )}
              {item.dietary?.includes("v") && (
                <span
                  className="rounded-full px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em]"
                  style={{
                    backgroundColor: "var(--theme-pill-bg)",
                    color: "var(--theme-pill-fg)",
                  }}
                >
                  Veg
                </span>
              )}
            </div>

            {item.description && (
              <p
                className="mt-6 text-base leading-8"
                style={{ color: "var(--theme-muted)" }}
              >
                {item.description}
              </p>
            )}

            {item.servicePeriods && item.servicePeriods.length > 0 && (
              <div className="mt-6">
                <p
                  className="text-[0.65rem] font-semibold uppercase tracking-[0.24em]"
                  style={{ color: "var(--theme-accent)" }}
                >
                  Available
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.servicePeriods.map((period) => (
                    <span
                      key={period}
                      className="rounded-full border px-3 py-1 text-xs"
                      style={{
                        borderColor: "var(--theme-border)",
                        color: "var(--theme-muted)",
                      }}
                    >
                      {period}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-auto flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p
                className="text-sm font-semibold uppercase tracking-[0.2em]"
                style={{ color: "var(--theme-accent-deep)" }}
              >
                {item.price}
              </p>
              <div className="flex items-center justify-between gap-3 sm:justify-end">
                {canAdjustQuantity && (
                  <div
                    className="flex items-center gap-3 rounded-full border p-1"
                    style={{ borderColor: "var(--theme-border)" }}
                  >
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() =>
                        onQuantityChange?.(item, Math.max(0, (quantity ?? 0) - 1))
                      }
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
                      {quantity ?? 0}
                    </span>
                    <button
                      type="button"
                      aria-label={`Add ${item.name}`}
                      onClick={() => onQuantityChange?.(item, (quantity ?? 0) + 1)}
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
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#241813] shadow-xl transition hover:bg-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </article>
      )}
    </div>
  );
}
