import Link from "next/link";
import { Glyph } from "@/app/components/glyph";

const points = [
  {
    icon: "clipboard-list",
    title: "One live queue",
    text: "Counter, table and online orders reach the kitchen screen as they are placed.",
  },
  {
    icon: "layers",
    title: "Split by station",
    text: "Send drinks to the bar and mains to the main kitchen, each with its own list.",
  },
  {
    icon: "printer",
    title: "Tickets and bills, printed",
    text: "Pair 58mm or 80mm thermal printers for kitchen tickets and customer bills.",
  },
  {
    icon: "bell",
    title: "Ready means ready",
    text: "The kitchen marks an order ready and the front of house sees it.",
  },
];

export function Kitchen() {
  return (
    <section className="wrap section" id="kitchen">
      <div className="night" data-reveal>
        <div className="grid-lines" aria-hidden="true" />
        <div
          className="rings"
          role="img"
          aria-label="Illustration of an order moving through the kitchen"
        >
          <span />
          <span />
          <span />
          <i>
            <Glyph name="chef-hat" size={56} />
          </i>
          <p>
            <Glyph name="utensils" size={15} /> New order, Table 7
          </p>
          <p>
            <Glyph name="check" size={15} /> Ready to serve
          </p>
          <p>
            <Glyph name="printer" size={15} /> Ticket printed
          </p>
        </div>
        <div className="night-text">
          <p className="label">Kitchen and printing</p>
          <h2>The kitchen knows before you ask.</h2>
          <p className="copy">
            Orders go straight from the counter to the kitchen screen, and to
            the printer if you use one.
          </p>
          <ul>
            {points.map((p) => (
              <li key={p.title}>
                <i>
                  <Glyph name={p.icon} size={18} />
                </i>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
          <p className="after">
            Not sure your printer will work?{" "}
            <Link href="/contact">Send us the model name</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
