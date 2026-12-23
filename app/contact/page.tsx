import type { Metadata } from "next";
import { ContactForm } from "@/app/components/contact-form";
import { Site } from "@/app/components/site";
import { EMAIL, PHONE, PHONE_HREF } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the YoungMenu team for demos, partnerships, and support for restaurants, cafes, and home bakers.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <Site>
      <section className="wrap contact">
        <div>
          <p className="label">Contact</p>
          <h1>Tell us about your food business.</h1>
          <p className="copy">
            Request a demo, ask about plans or get help with the app. We usually
            reply within one business day.
          </p>
          <dl className="details">
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={PHONE_HREF}>{PHONE}</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </dd>
            </div>
            <div>
              <dt>Office</dt>
              <dd>
                Floyet Labs &amp; Technologies LLP
                <br />
                Door No: 2211, 2/1149/I 100
                <br />
                Hilite Business Park
                <br />
                Kozhikode 673014
              </dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </section>
    </Site>
  );
}
