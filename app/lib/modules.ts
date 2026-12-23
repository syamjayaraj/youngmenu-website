import type { Module } from "@/app/components/modules";

const screen = (name: string) => `/assets/screens/${name}.webp`;

/** Parts of YoungMenu Manager. The home page shows the first four. */
export const managerModules: Module[] = [
  {
    icon: "monitor",
    title: "Counter POS",
    text: "Search the menu, add variants and add-ons, and take payment.",
    image: screen("pos"),
    alt: "Counter POS in YoungMenu Manager with dishes and prices",
  },
  {
    icon: "armchair",
    title: "Tables",
    text: "See which tables are free, seat waiting guests and take their order.",
    image: screen("tables"),
    alt: "Tables and waiting guests in YoungMenu Manager",
  },
  {
    icon: "chef-hat",
    title: "Kitchen",
    text: "A live queue by station, from new to cooking to ready.",
    image: screen("kitchen"),
    alt: "Kitchen queue in YoungMenu Manager",
  },
  {
    icon: "chart-line",
    title: "Reports",
    text: "Sales, collections and dues for today, the month or the year.",
    image: screen("reports"),
    alt: "Sales report in YoungMenu Manager",
  },
  {
    icon: "book-open",
    title: "Menu",
    text: "Prices, photos and service periods. Pause a dish when it sells out.",
    image: screen("menu"),
    alt: "Menu items with prices and availability in YoungMenu Manager",
  },
  {
    icon: "users",
    title: "Staff",
    text: "Give each person a role and a PIN, so they see only what they need.",
    image: screen("staff"),
    alt: "Staff roles in YoungMenu Manager",
  },
];
