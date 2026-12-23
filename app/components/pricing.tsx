"use client";

import Link from "next/link";
import { useState } from "react";
import { Checks } from "@/app/components/checks";
import {
  lifetimeOffer,
  pricingPlans,
  type BillingPeriod,
} from "@/app/lib/manager-pricing";

export function Pricing({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const [billing, setBilling] = useState<BillingPeriod>("yearly");
  const Heading = heading;
  const PlanHeading = heading === "h1" ? "h2" : "h3";

  return (
    <section className="wrap section pricing" id="pricing">
      <div className="pricing-head enter" data-reveal>
        <div>
          <p className="label">Pricing</p>
          <Heading>Simple pricing for food businesses.</Heading>
          <p className="copy">
            Pay by the month, or by the year for 17% less.
          </p>
        </div>
        <fieldset className="segmented">
          <legend className="sr-only">Billing period</legend>
          {(["monthly", "yearly"] as const).map((period) => (
            <label key={period}>
              <input
                type="radio"
                name="period"
                checked={billing === period}
                onChange={() => setBilling(period)}
              />
              <span>{period === "monthly" ? "Monthly" : "Yearly"}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className="plans enter">
        {pricingPlans.map((plan) => {
          const { price, billingLine } = plan[billing];
          return (
            <div
              key={plan.id}
              className={plan.featured ? "plan plan-main" : "plan"}
              data-reveal
            >
              <PlanHeading className="plan-name">{plan.name}</PlanHeading>
              <p>{plan.subtitle}</p>
              <p className="plan-price">
                <strong key={price}>{price}</strong>
                {plan.enterprise ? null : " a month"}
              </p>
              <p>{billingLine}</p>
              <Link
                href={plan.href}
                className={plan.featured ? "button" : "button button-quiet"}
              >
                {plan.cta}
              </Link>
              <Checks items={plan.features} />
            </div>
          );
        })}
      </div>

      <div className="lifetime" data-reveal>
        <div>
          <PlanHeading className="plan-name">{lifetimeOffer.title}</PlanHeading>
          <p>{lifetimeOffer.description}</p>
        </div>
        <p className="lifetime-price">
          <strong>{lifetimeOffer.price}</strong>
          <span>
            <span className="sr-only">Regular price </span>
            <s>{lifetimeOffer.originalPrice}</s> one time
          </span>
        </p>
        <Link href={lifetimeOffer.href} className="button button-quiet">
          {lifetimeOffer.cta}
        </Link>
      </div>
    </section>
  );
}
