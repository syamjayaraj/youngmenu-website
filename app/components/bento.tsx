"use client";

import Link from "next/link";
import { useState } from "react";
import { Glyph } from "@/app/components/glyph";
import { SectionHead } from "@/app/components/section-head";

const sides = {
  business: {
    tab: "Business",
    tiles: [
      ["Brownie Sundae", "Paused"],
      ["Order #54", "Cooking"],
      ["Pickup", "7:30 pm"],
      ["Payment", "Due at pickup"],
    ],
  },
  customer: {
    tab: "Customer",
    tiles: [
      ["Brownie Sundae", "Sold out"],
      ["Your order", "Being prepared"],
      ["Ready by", "7:30 pm"],
      ["To pay", "₹480 at pickup"],
    ],
  },
} as const;

type Side = keyof typeof sides;

export function Bento() {
  const [side, setSide] = useState<Side>("business");

  return (
    <section className="wrap section">
      <div data-reveal>
        <SectionHead
          center
          label="Features"
          title="Less running around, every service."
          copy="Set up your menu once. The counter, the kitchen and your online store all work from it."
        />
      </div>
      <div className="bento">
        <article className="tile" data-reveal>
          <h3>Customers order from you, not from a marketplace.</h3>
          <p>
            Share your own YoungMenu link. People browse the menu, pick a time
            and order in the app or the browser.
          </p>
          <div className="tile-art tickets" aria-hidden="true">
            <div className="slab slab-dark">
              <p className="slab-top">
                <b>Custom cake</b>
                <span>Quote sent</span>
              </p>
              <p className="small">For Saturday, 11:00 am</p>
              <p className="figure">₹1,850</p>
            </div>
            <div className="slab slab-light">
              <p className="slab-top">
                <b>Order #54</b>
                <span>Pickup</span>
              </p>
              <p className="small">Butter croissant, 2 more</p>
              <p className="figure">₹480</p>
            </div>
          </div>
        </article>
        <article className="tile" data-reveal>
          <h3>Every bill is settled, and every due is remembered.</h3>
          <p>
            Take cash, card or UPI at the counter. A bill that is still open
            stays on the list until someone settles it.
          </p>
          <div className="tile-art stairs" aria-hidden="true">
            {[
              ["indian-rupee", "Table 2", "Paid by UPI", "₹358"],
              ["wallet", "Counter", "Paid in cash", "₹110"],
              ["clock", "Table 7", "Still open", "₹249"],
            ].map(([icon, name, what, sum]) => (
              <div key={name} className="chip-card">
                <i>
                  <Glyph name={icon} size={17} />
                </i>
                <b>{name}</b>
                <span>{what}</span>
                <strong>{sum}</strong>
              </div>
            ))}
          </div>
        </article>
        <article className="tile tile-wide" data-reveal>
          <div>
            <h3>What you change, your customer sees.</h3>
            <p>
              Mark a dish as sold out or move an order to cooking in YoungMenu
              Manager, and your store shows it too.
            </p>
          </div>
          <div className="swap">
            <div className="segmented" role="group" aria-label="Show as">
              {(Object.keys(sides) as Side[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={side === key}
                  onClick={() => setSide(key)}
                >
                  {sides[key].tab}
                </button>
              ))}
            </div>
            <dl key={side}>
              {sides[side].tiles.map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Link href="/youngmenu" className="tile-dark">
            <b>Direct</b>
            <span>Your menu, your link, your customers.</span>
            <em>
              See the store
              <Glyph name="arrow-up-right" size={16} />
            </em>
          </Link>
        </article>
      </div>
    </section>
  );
}
