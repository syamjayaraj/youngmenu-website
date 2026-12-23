"use client";

import { useState, type ReactNode } from "react";
import { Glyph } from "@/app/components/glyph";

export type Module = {
  icon: string;
  title: string;
  text: string;
  image: string;
  alt: string;
};

/** Parts of an app as cards. Choosing one shows its screen in the phone. */
export function Modules({
  head,
  items,
}: {
  head: ReactNode;
  items: Module[];
}) {
  const [active, setActive] = useState(0);

  return (
    <section className="band">
      <div className="wrap modules">
        <div>
          <div data-reveal>{head}</div>
          <ul data-reveal>
            {items.map((item, i) => (
              <li key={item.title}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  <i>
                    <Glyph name={item.icon} />
                  </i>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="modules-phone" data-reveal>
          <div className="phone">
            {items.map((item, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={item.image}
                src={item.image}
                alt={item.alt}
                width={540}
                height={1170}
                loading="lazy"
                aria-hidden={i !== active}
                data-state={i === active ? "now" : i < active ? "past" : "next"}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
