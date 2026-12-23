export type BillingPeriod = "monthly" | "yearly";

export type PricingPlan = {
  id: string;
  name: string;
  subtitle: string;
  featured?: boolean;
  features: string[];
  cta: string;
  href: string;
  monthly: {
    price: string;
    billingLine: string;
  };
  yearly: {
    price: string;
    billingLine: string;
  };
  enterprise?: boolean;
};

export const lifetimeOffer = {
  title: "Lifetime access",
  description:
    "Pay once and keep every Automated feature, plus future updates. Includes free onboarding and priority support. Open to the first 100 restaurants.",
  price: "₹17,999",
  originalPrice: "₹49,999",
  href: "/contact",
  cta: "Get lifetime access",
};

export const pricingPlans: PricingPlan[] = [
  {
    id: "smart",
    name: "Smart",
    subtitle: "For small restaurants starting out",
    monthly: {
      price: "₹200",
      billingLine: "Billed every month",
    },
    yearly: {
      price: "₹166",
      billingLine: "Billed ₹1,990 a year",
    },
    features: [
      "Unlimited menu items",
      "Counter POS and billing",
      "Payment recording",
      "Itemized payment receipts",
      "Kitchen display",
      "Basic reports",
    ],
    cta: "Get started",
    href: "/contact",
  },
  {
    id: "automated",
    name: "Automated",
    subtitle: "Complete automation suite",
    featured: true,
    monthly: {
      price: "₹501",
      billingLine: "Billed every month",
    },
    yearly: {
      price: "₹416",
      billingLine: "Billed ₹4,990 a year",
    },
    features: [
      "Everything in Smart",
      "Counter, waiter, kitchen and manager roles",
      "Direct app and storefront ordering",
      "Advanced analytics and trends",
      "Custom order quotes and production calendar",
      "Advanced reports",
      "Priority support",
    ],
    cta: "Get started",
    href: "/contact",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    subtitle: "For chains and franchises",
    enterprise: true,
    monthly: {
      price: "Custom",
      billingLine: "Priced for your outlets",
    },
    yearly: {
      price: "Custom",
      billingLine: "Priced for your outlets",
    },
    features: [
      "Everything in Automated",
      "Custom rollout and data migration",
      "Custom reporting scope",
      "Priority implementation support",
    ],
    cta: "Contact sales",
    href: "/contact",
  },
];
