export type ThemeId = "warm" | "forest" | "slate";

export type DietaryTag = "v" | "vg" | "gf" | "df";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string;
  priceAmount: number;
  dietary?: DietaryTag[];
  servicePeriods?: string[];
  isSignature?: boolean;
  isPopular?: boolean;
  homepageSortOrder?: number;
  image?: string;
  imageAlt?: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};

export type RestaurantGalleryImage = {
  image: string;
  imageAlt?: string;
};

export type RestaurantBranch = {
  name: string;
  address?: string;
  phone?: string;
  email?: string;
  openingHours?: string;
  googleMapsUrl?: string;
  whatsappNumber?: string;
};

export type RestaurantDeliveryApp = {
  name: string;
  url?: string;
  logo?: string;
  note?: string;
  isActive?: boolean;
};

export type RestaurantBlogPost = {
  title: string;
  slug: string;
  excerpt?: string;
  publishedDate?: string;
  coverImage?: string;
  coverImageAlt?: string;
};

export type Restaurant = {
  subdomain: string;
  name: string;
  currency: string;
  tagline?: string;
  description?: string;
  seo: {
    title?: string;
    description?: string;
    keywords?: string;
  };
  theme: ThemeId;
  logo?: {
    image: string;
    imageAlt?: string;
  };
  hero: {
    image?: string;
    imageAlt?: string;
  };
  contact: {
    address?: string;
    phone?: string;
    email?: string;
    openingHours?: string;
    googleMapsUrl?: string;
    whatsappNumber?: string;
    orderUrl?: string;
  };
  social: {
    instagramUrl?: string;
    facebookUrl?: string;
    youtubeUrl?: string;
  };
  gallery: RestaurantGalleryImage[];
  branches: RestaurantBranch[];
  deliveryApps: RestaurantDeliveryApp[];
  servicePeriods: string[];
  blogPosts: RestaurantBlogPost[];
  categoryCount: number;
  itemCount: number;
  menu: MenuCategory[];
};

export function getThemeForStore(subdomain: string): ThemeId {
  const themes: ThemeId[] = ["warm", "forest", "slate"];
  const hash = subdomain
    .split("")
    .reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return themes[hash % themes.length];
}
