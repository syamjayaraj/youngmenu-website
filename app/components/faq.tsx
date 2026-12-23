import Link from "next/link";
import { SectionHead } from "@/app/components/section-head";
import type { Question } from "@/app/lib/faq";

export function Faq({ items }: { items: Question[] }) {
  return (
    <section className="wrap section faq" id="questions">
      <div data-reveal>
        <SectionHead label="FAQ" title="Questions, answered." />
        <p className="copy">
          Something else on your mind? <Link href="/contact">Write to us</Link>.
        </p>
      </div>
      <div data-reveal>
        {items.map(({ q, a }) => (
          <details key={q}>
            <summary>
              <h3>{q}</h3>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
