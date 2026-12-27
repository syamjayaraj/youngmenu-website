"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { RestaurantGalleryImage } from "@/app/lib/restaurants";

export function GalleryLightbox({
  images,
  restaurantName,
}: {
  images: RestaurantGalleryImage[];
  restaurantName: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeImage = activeIndex === null ? undefined : images[activeIndex];

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((index) =>
          index === null ? index : (index + 1) % images.length
        );
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((index) =>
          index === null ? index : (index - 1 + images.length) % images.length
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, images.length]);

  function move(delta: number) {
    setActiveIndex((index) =>
      index === null ? index : (index + delta + images.length) % images.length
    );
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <button
            key={`${image.image}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group relative min-h-[15rem] overflow-hidden rounded-[1.5rem] text-left"
            aria-label={`Open ${image.imageAlt ?? `${restaurantName} gallery image`}`}
          >
            <Image
              src={image.image}
              alt={image.imageAlt ?? `${restaurantName} gallery image`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition duration-500 group-hover:scale-[1.04]"
            />
            <span className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/18" />
          </button>
        ))}
      </div>

      <div
        className={`fixed inset-0 z-[80] grid place-items-center overflow-hidden p-4 transition duration-300 ${
          activeImage
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!activeImage}
      >
        {activeImage && (
          <>
            <Image
              src={activeImage.image}
              alt=""
              fill
              sizes="100vw"
              aria-hidden="true"
              className="scale-125 object-cover blur-3xl saturate-150"
            />
            <div className="absolute inset-0 bg-black/42" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.18),rgba(0,0,0,0.62)_72%)]" />
          </>
        )}
        <button
          type="button"
          aria-label="Close gallery"
          className="absolute inset-0 cursor-default"
          onClick={() => setActiveIndex(null)}
        />

        {activeImage && (
          <div className="relative z-10 w-full max-w-5xl translate-y-0 transition duration-300">
            <div className="relative min-h-[62svh] overflow-hidden rounded-[1.5rem] border border-white/18 bg-white/10 shadow-2xl backdrop-blur-xl sm:min-h-[74svh]">
              <Image
                src={activeImage.image}
                alt={activeImage.imageAlt ?? `${restaurantName} gallery image`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => move(-1)}
                className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-white/10"
              >
                Prev
              </button>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                {activeIndex! + 1} / {images.length}
              </p>
              <button
                type="button"
                onClick={() => move(1)}
                className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-white/10"
              >
                Next
              </button>
            </div>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute right-3 top-3 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#241813] shadow-xl transition hover:bg-white"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </>
  );
}
