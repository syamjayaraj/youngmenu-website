export const EMAIL = "info@floyet.com";
export const PHONE = "+91 9746742650";
export const PHONE_HREF = "tel:+919746742650";

export const SOCIALS = [
  { name: "Instagram", href: "https://www.instagram.com/youngmenu.app" },
  { name: "Facebook", href: "https://www.facebook.com/youngmenu" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/floyet" },
] as const;

export const MANAGER_APP_STORE_URL =
  process.env.NEXT_PUBLIC_APP_STORE_URL ??
  "https://apps.apple.com/in/app/youngmenu-manager-pos/id6766444665";

export const MANAGER_PLAY_STORE_URL =
  process.env.NEXT_PUBLIC_PLAY_STORE_URL ??
  "https://play.google.com/store/apps/details?id=com.youngmenu.manager";
