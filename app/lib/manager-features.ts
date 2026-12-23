export type Feature = {
  id: string;
  label: string;
  title: string;
  text: string;
  points: string[];
  image: string;
  alt: string;
};

const screen = (name: string) => `/assets/screens/${name}.webp`;

export const features: Feature[] = [
  {
    id: "pos",
    label: "Counter POS",
    title: "Counter POS",
    text: "Take walk-in orders without slowing the queue.",
    points: [
      "Menu search by name, category or item code",
      "Variants and add-ons on every dish",
      "Cash, UPI and card payments",
    ],
    image: screen("pos"),
    alt: "Counter POS in YoungMenu Manager",
  },
  {
    id: "kitchen",
    label: "Kitchen",
    title: "Kitchen display",
    text: "A live queue that keeps the kitchen in step with the counter.",
    points: [
      "New, cooking and ready at a glance",
      "Separate lists for each station",
      "Kitchen tickets on 58mm and 80mm thermal printers",
    ],
    image: screen("kitchen"),
    alt: "Kitchen queue in YoungMenu Manager",
  },
  {
    id: "tables",
    label: "Tables",
    title: "Tables and waiters",
    text: "Know which table is free and who is waiting for it.",
    points: [
      "Tables by floor and section",
      "A waiting list that suggests a table that fits",
      "Orders taken at the table by the waiter",
    ],
    image: screen("tables"),
    alt: "Tables and waiting guests in YoungMenu Manager",
  },
  {
    id: "orders",
    label: "Orders",
    title: "Orders and bills",
    text: "Every order in one list, whichever way it came in.",
    points: [
      "Counter, table, takeaway and delivery orders",
      "Search by order, table, guest or item",
      "Open bills that stay visible until they are settled",
    ],
    image: screen("orders"),
    alt: "Orders and bills in YoungMenu Manager",
  },
  {
    id: "menu",
    label: "Menu",
    title: "Menu",
    text: "Change a price or pause a dish, and the counter and store follow.",
    points: [
      "Categories, variants, add-ons and allergens",
      "Service periods for breakfast, lunch and dinner",
      "One switch for sold-out items",
    ],
    image: screen("menu"),
    alt: "Menu items and availability in YoungMenu Manager",
  },
  {
    id: "reports",
    label: "Reports",
    title: "Reports",
    text: "How the business is doing, for the day, the month or the year.",
    points: [
      "Gross sales, collections and open dues",
      "Tax, discounts and average ticket",
      "Reports you can export and share",
    ],
    image: screen("reports"),
    alt: "Sales report in YoungMenu Manager",
  },
  {
    id: "day-close",
    label: "Day close",
    title: "Day close",
    text: "Close the day with numbers that add up.",
    points: [
      "Sales, refunds, tax and discounts in one summary",
      "Collections by payment method",
      "A reminder if orders are still open",
    ],
    image: screen("day-close"),
    alt: "Day close summary in YoungMenu Manager",
  },
  {
    id: "staff",
    label: "Staff",
    title: "Staff and outlets",
    text: "Everyone gets the right access, at every outlet.",
    points: [
      "Owner, cashier, waiter and kitchen roles",
      "Counter PINs for quick switching",
      "Manager approval for refunds, voids and discounts",
    ],
    image: screen("staff"),
    alt: "Staff roles in YoungMenu Manager",
  },
];

export const extras = [
  {
    icon: "cake",
    title: "Custom orders",
    text: "Take cake and catering enquiries and reply with an itemised quote.",
  },
  {
    icon: "calendar-clock",
    title: "Production calendar",
    text: "Scheduled orders and accepted quotes, by the day they are due.",
  },
  {
    icon: "wallet",
    title: "Stock and expenses",
    text: "Record supplies, utilities and other costs next to your sales.",
  },
  {
    icon: "printer",
    title: "Print hubs",
    text: "Pair kitchen and billing printers once and use them from any device.",
  },
  {
    icon: "store",
    title: "Several outlets",
    text: "Switch between outlets, with separate permissions in each.",
  },
  {
    icon: "receipt",
    title: "GST billing",
    text: "Set your GST and discount limits, and print itemised receipts.",
  },
];
