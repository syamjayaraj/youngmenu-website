import Link from "next/link";
import { Checks } from "@/app/components/checks";
import { Glyph } from "@/app/components/glyph";
import { SectionHead } from "@/app/components/section-head";

const open = [
  { mark: "T2", name: "Table 2", detail: "2 items", status: "New" },
  { mark: "T7", name: "Table 7", detail: "2 items", status: "Cooking" },
  { mark: "C", name: "Counter", detail: "1 item", status: "Ready" },
];

export function Overview() {
  return (
    <section className="wrap section split" id="overview">
      <div data-reveal>
        <SectionHead
          label="Overview"
          title="Know how the day is going."
          copy="See what sold, what is still unpaid and what the kitchen is working on, without waiting for the day to end."
        />
        <Checks
          items={[
            "Sales, collections and dues for any period",
            "Every open order, from the counter, tables and online",
            "A day-close report when you finish for the night",
          ]}
        />
        <Link href="/features" className="button button-quiet">
          See all features
          <Glyph name="arrow-up-right" size={16} />
        </Link>
      </div>
      <div
        className="overview-art"
        data-reveal
        role="img"
        aria-label="Illustration of a weekly sales chart and a list of open orders, with sample figures"
      >
        <div className="sheet sheet-chart">
          <p className="slab-top">
            <span>Sales</span>
            <em>This week</em>
          </p>
          <p className="figure">₹1,38,200</p>
          <svg viewBox="0 0 380 120">
            <path className="rule" d="M0 20h380M0 60h380M0 100h380" />
            <path
              className="spark-fill"
              d="M0 80C40 78 60 38 100 40s50 40 88 38 50-50 96-54 60 34 96 28v68H0z"
            />
            <path
              className="spark-line"
              d="M0 80C40 78 60 38 100 40s50 40 88 38 50-50 96-54 60 34 96 28"
            />
            <path className="mark" d="M284 24v76" />
            <circle cx="284" cy="24" r="6" />
          </svg>
          <p className="days">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </p>
        </div>
        <div className="sheet sheet-list">
          <p className="slab-top">
            <b>Open orders</b>
            <span>View all</span>
          </p>
          {open.map((o) => (
            <p key={o.name} className="line-item">
              <i>{o.mark}</i>
              <b>{o.name}</b>
              <span>{o.detail}</span>
              <em>{o.status}</em>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
