import { SectionHead } from "@/app/components/section-head";

const testimonials = [
  {
    quote:
      "YoungMenu gives our counter team a cleaner way to handle orders, receipts, and menu updates during busy hours.",
    name: "Riyas",
    role: "Owner, DineHouse Restaurant",
  },
  {
    quote:
      "The POS flow is simple — search the menu, add to cart, and send orders to the kitchen without slowing the queue.",
    name: "Harisagar",
    role: "Owner, Chaya Makkani Cafe",
  },
  {
    quote:
      "Orders, payments, and reports in one app. We finally have clarity without spreadsheets.",
    name: "Thejasa",
    role: "Founder, M Bakes",
  },
];

export function Testimonials() {
  return (
    <section className="wrap section" id="testimonials">
      <div data-reveal>
        <SectionHead label="Food businesses" title="What owners say." />
      </div>
      <ul className="quotes" data-count={testimonials.length}>
        {testimonials.map((t) => (
          <li key={t.name} data-reveal>
            <figure>
              <blockquote>
                <p>{t.quote}</p>
              </blockquote>
              <figcaption>
                <i aria-hidden="true">{t.name[0]}</i>
                <span>
                  <strong>{t.name}</strong>
                  {t.role}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
