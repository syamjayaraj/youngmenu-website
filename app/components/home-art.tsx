import { Glyph } from "@/app/components/glyph";
import { Logo } from "@/app/components/logo";

/** Hero illustration: a day's sales in Manager, and an order in the store. */
export function HomeArt() {
  return (
    <div
      className="art"
      role="img"
      aria-label="Illustration with sample figures: a business’s sales for the day in YoungMenu Manager, and a customer’s pickup order in YoungMenu Store"
    >
      <div className="float art-back">
        <div className="slab slab-dark">
          <p className="slab-top">
            <b>YoungMenu Store</b>
            <span>Accepted</span>
          </p>
          <p className="small">Pickup order</p>
          <p className="figure">Today, 7:30 pm</p>
        </div>
      </div>
      <div className="float art-front">
        <div className="slab slab-light">
          <p className="slab-top">
            <b>
              <Logo mark />
              YoungMenu Manager
            </b>
            <span>Today</span>
          </p>
          <p className="small">Sales</p>
          <p className="figure figure-big">₹24,850</p>
          <svg viewBox="0 0 360 80" className="spark">
            <path
              className="spark-fill"
              d="M0 66C40 62 58 48 96 52s56-16 94-14 52 6 86-10 52-20 84-24v76H0z"
            />
            <path
              className="spark-line"
              d="M0 66C40 62 58 48 96 52s56-16 94-14 52 6 86-10 52-20 84-24"
            />
          </svg>
        </div>
      </div>
      <div className="float art-note">
        <div className="chip-card">
          <i>
            <Glyph name="printer" size={18} />
          </i>
          <p>
            <span>Kitchen ticket printed</span>
            <b>Table 7, 2 items</b>
          </p>
        </div>
      </div>
      <div className="float art-ring">
        <div className="chip-card">
          <svg viewBox="0 0 44 44" width="44" height="44" className="dial">
            <circle cx="22" cy="22" r="18" />
            <circle cx="22" cy="22" r="18" pathLength="100" />
          </svg>
          <p>
            <span>Tables in use</span>
            <b>10 of 12</b>
          </p>
        </div>
      </div>
    </div>
  );
}
