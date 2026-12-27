import "server-only";

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { unstable_cache } from "next/cache";
import {
  getThemeForStore,
  type DietaryTag,
  type MenuCategory,
  type ThemeId,
  type Restaurant,
} from "@/app/lib/restaurants";

type Mysql2Promise = {
  createPool: (config: Record<string, unknown>) => {
    query: <T>(sql: string, values?: unknown[]) => Promise<[T[], unknown]>;
  };
};

type CmsRow = {
  store_id: number;
  store_name: string | null;
  store_subdomain: string | null;
  store_tagline: string | null;
  store_description: string | null;
  store_currency: string | null;
  store_theme: string | null;
  store_phone: string | null;
  store_email: string | null;
  store_address: string | null;
  store_opening_hours: string | null;
  store_google_maps_url: string | null;
  store_whatsapp_number: string | null;
  store_order_url: string | null;
  store_instagram_url: string | null;
  store_facebook_url: string | null;
  store_youtube_url: string | null;
  store_seo_title: string | null;
  store_seo_description: string | null;
  store_seo_keywords: string | null;
  store_gallery_raw: string | null;
  category_id: number | null;
  category_name: string | null;
  category_sort_order: number | null;
  menu_item_id: number | null;
  menu_item_name: string | null;
  menu_item_description: string | null;
  menu_item_price: string | number | null;
  menu_item_is_veg: number | null;
  menu_item_service_period_tags: string | null;
  image_url: string | null;
  image_alt: string | null;
  store_logo_url: string | null;
  store_logo_alt: string | null;
  store_hero_url: string | null;
  store_hero_alt: string | null;
  store_cover_url: string | null;
  store_cover_alt: string | null;
};

type SlugRow = {
  subdomain: string | null;
};

type BlogRow = {
  title: string | null;
  slug: string | null;
  excerpt: string | null;
  published_date: string | Date | null;
  cover_url: string | null;
  cover_alt: string | null;
};

type BranchRow = {
  name: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  opening_hours: string | null;
  google_maps_url: string | null;
  whatsapp_number: string | null;
  is_active: number | null;
};

type DeliveryAppRow = {
  name: string | null;
  url: string | null;
  note: string | null;
  is_active: number | null;
  logo_url: string | null;
  logo_alt: string | null;
};

type MenuItemHomeHighlightRow = {
  menu_item_id: number;
  is_signature: number | null;
  is_popular: number | null;
  homepage_sort_order: number | null;
};

type LegacyStorefrontRows = {
  branches: string | null;
  delivery_apps: string | null;
};

const requireFromStore = createRequire(path.join(process.cwd(), "package.json"));

let hasLoggedCmsError = false;

function logCmsError(message: string, details?: unknown) {
  if (hasLoggedCmsError) {
    return;
  }

  hasLoggedCmsError = true;
  console.warn(`[youngmenu-cms] ${message}`, details ?? "");
}

function parseEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) {
    return new Map<string, string>();
  }

  const content = fs.readFileSync(filePath, "utf8");
  const entries = new Map<string, string>();

  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex < 0) {
      continue;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    const rawValue = trimmed.slice(separatorIndex + 1).trim();
    const isDoubleQuoted = rawValue.startsWith('"') && rawValue.endsWith('"');
    const isSingleQuoted = rawValue.startsWith("'") && rawValue.endsWith("'");
    const value =
      isDoubleQuoted || isSingleQuoted ? rawValue.slice(1, -1) : rawValue;

    entries.set(key, value);
  }

  return entries;
}

function resolveCmsRoot() {
  const candidates = [
    process.env.CMS_ROOT,
    path.resolve(/* turbopackIgnore: true */ process.cwd(), "../youngmenu-cms"),
    "/root/youngmenu-cms",
    "/var/www/youngmenu/youngmenu-cms",
  ].filter((value): value is string => Boolean(value && value.trim()));

  for (const candidate of candidates) {
    const normalized = path.resolve(candidate);
    if (fs.existsSync(path.join(normalized, ".env"))) {
      return normalized;
    }
  }

  return path.resolve(candidates[0] ?? process.cwd());
}

function buildDbConfig() {
  const haveOwn = Boolean(
    process.env.DATABASE_HOST &&
      process.env.DATABASE_USERNAME &&
      process.env.DATABASE_NAME
  );

  if (haveOwn) {
    return {
      host: process.env.DATABASE_HOST || "127.0.0.1",
      port: Number(process.env.DATABASE_PORT || 3306),
      user: process.env.DATABASE_USERNAME || "root",
      password: process.env.DATABASE_PASSWORD || "",
      database: process.env.DATABASE_NAME || "strapi",
      ssl:
        process.env.DATABASE_SSL === "true"
          ? { rejectUnauthorized: true }
          : undefined,
      connectionLimit: 10,
      waitForConnections: true,
    };
  }

  // Fallback: reach into sibling CMS .env when store DB vars are absent.
  // This keeps production instances working during env migrations.
  const cmsRoot = resolveCmsRoot();
  const cmsEnv = parseEnvFile(path.join(cmsRoot, ".env"));
  if (process.env.NODE_ENV === "production") {
    logCmsError(
      `DATABASE_* vars are missing in storefront env; using CMS .env fallback at ${cmsRoot}.`
    );
  }
  return {
    host: cmsEnv.get("DATABASE_HOST") || "127.0.0.1",
    port: Number(cmsEnv.get("DATABASE_PORT") || 3306),
    user: cmsEnv.get("DATABASE_USERNAME") || "root",
    password: cmsEnv.get("DATABASE_PASSWORD") || "",
    database: cmsEnv.get("DATABASE_NAME") || "strapi",
    connectionLimit: 5,
    waitForConnections: true,
  };
}

const dbConfig = buildDbConfig();

let cachedPool: ReturnType<Mysql2Promise["createPool"]> | null = null;

function getPool(): ReturnType<Mysql2Promise["createPool"]> | null {
  if (cachedPool) return cachedPool;
  try {
    const mysql2 = requireFromStore("mysql2/promise") as Mysql2Promise;
    cachedPool = mysql2.createPool(dbConfig);
    return cachedPool;
  } catch (err) {
    logCmsError("Unable to load mysql2; install it in youngmenu-store.", err);
    return null;
  }
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeCurrency(value: string | null | undefined) {
  const normalized = value?.trim().toUpperCase();
  return normalized && /^[A-Z]{3}$/.test(normalized) ? normalized : "INR";
}

function formatPrice(
  value: number | string | null | undefined,
  currency: string
) {
  const numeric = Number(value);

  if (!Number.isFinite(numeric)) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(0);
  }

  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      minimumFractionDigits: Number.isInteger(numeric) ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(numeric);
  } catch {
    return `${currency} ${numeric.toFixed(Number.isInteger(numeric) ? 0 : 2)}`;
  }
}

function parsePriceAmount(value: number | string | null | undefined) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : 0;
}

function mapDietaryTags(isVeg?: number | null): DietaryTag[] | undefined {
  if (isVeg) {
    return ["v"];
  }

  return undefined;
}

function toMediaUrl(fileUrl?: string | null) {
  if (!fileUrl) {
    return undefined;
  }

  return `/cms-media${fileUrl.startsWith("/") ? fileUrl : `/${fileUrl}`}`;
}

function cleanOptionalText(value?: string | null) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

function parseJsonArray<T>(value?: string | null): T[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value) as unknown;
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function parseDelimitedMedia(value?: string | null) {
  if (!value) return [];
  const media = value
    .split("::")
    .map((entry) => {
      const [url, alt] = entry.split("||");
      const image = toMediaUrl(cleanOptionalText(url));
      if (!image) return undefined;
      return {
        image,
        imageAlt: cleanOptionalText(alt),
      };
    });

  return media.filter(
    (entry): entry is NonNullable<(typeof media)[number]> => Boolean(entry)
  );
}

function parseServicePeriods(tagValue?: string | null) {
  const fromTags = (tagValue ?? "")
    .split(",")
    .map((value) => cleanOptionalText(value))
    .filter((value): value is string => Boolean(value));

  return Array.from(new Set(fromTags));
}

function parseTheme(value: string | null | undefined, subdomain: string): ThemeId {
  if (value === "warm" || value === "forest" || value === "slate") {
    return value;
  }

  return getThemeForStore(subdomain);
}

async function queryCms<T>(sql: string, values: unknown[] = []): Promise<T[]> {
  const pool = getPool();
  if (!pool) {
    return [];
  }

  const [rows] = await pool.query<T>(sql, values);
  return (rows ?? []) as T[];
}

async function fetchRestaurantRows(subdomain: string): Promise<CmsRow[]> {
  try {
    return await queryCms<CmsRow>(
      `
        SELECT
          s.id AS store_id,
          s.name AS store_name,
          s.subdomain AS store_subdomain,
          s.tagline AS store_tagline,
          s.description AS store_description,
          s.currency AS store_currency,
          s.theme AS store_theme,
          s.phone AS store_phone,
          s.email AS store_email,
          s.address AS store_address,
          s.opening_hours AS store_opening_hours,
          s.google_maps_url AS store_google_maps_url,
          s.whatsapp_number AS store_whatsapp_number,
          s.order_url AS store_order_url,
          s.instagram_url AS store_instagram_url,
          s.facebook_url AS store_facebook_url,
          s.youtube_url AS store_youtube_url,
          s.seo_title AS store_seo_title,
          s.seo_description AS store_seo_description,
          s.seo_keywords AS store_seo_keywords,
          (
            SELECT GROUP_CONCAT(
              CONCAT_WS('||', gf.url, COALESCE(gf.alternative_text, s.name))
              ORDER BY gfrm.\`order\`, gfrm.id
              SEPARATOR '::'
            )
            FROM files_related_morphs gfrm
            INNER JOIN files gf
              ON gf.id = gfrm.file_id
            WHERE gfrm.related_id = s.id
              AND gfrm.related_type = 'api::store.store'
              AND gfrm.field = 'galleryImages'
          ) AS store_gallery_raw,
          c.id AS category_id,
          c.name AS category_name,
          c.sort_order AS category_sort_order,
          m.id AS menu_item_id,
          m.name AS menu_item_name,
          m.description AS menu_item_description,
          CASE
            WHEN m.is_offer_active = 1
              AND m.offer_price IS NOT NULL
              AND (m.offer_start_at IS NULL OR m.offer_start_at <= NOW())
              AND (m.offer_end_at IS NULL OR m.offer_end_at >= NOW())
            THEN m.offer_price
            ELSE m.base_price
          END AS menu_item_price,
          m.is_veg AS menu_item_is_veg,
          (
            SELECT GROUP_CONCAT(sp.name ORDER BY sp.sort_order, sp.id SEPARATOR ',')
            FROM menu_items_service_period_tags_links misptl
            INNER JOIN service_periods sp
              ON sp.id = misptl.service_period_id
              AND (sp.is_active IS NULL OR sp.is_active = 1)
            WHERE misptl.menu_item_id = m.id
          ) AS menu_item_service_period_tags,
          f.url AS image_url,
          COALESCE(f.alternative_text, m.name) AS image_alt,
          sf.url AS store_logo_url,
          COALESCE(sf.alternative_text, s.name) AS store_logo_alt,
          hf.url AS store_hero_url,
          COALESCE(hf.alternative_text, s.name) AS store_hero_alt,
          cf.url AS store_cover_url,
          COALESCE(cf.alternative_text, s.name) AS store_cover_alt
        FROM stores s
        LEFT JOIN categories_store_links csl
          ON csl.store_id = s.id
        LEFT JOIN categories c
          ON c.id = csl.category_id
          AND (c.is_active IS NULL OR c.is_active = 1)
        LEFT JOIN menu_items m
          ON m.category_id = c.id
          AND (m.is_available IS NULL OR m.is_available = 1)
        LEFT JOIN menu_items_store_links msl
          ON msl.menu_item_id = m.id
          AND msl.store_id = s.id
        LEFT JOIN files_related_morphs frm
          ON frm.related_id = m.id
          AND frm.related_type = 'api::menu-item.menu-item'
          AND frm.field = 'image'
        LEFT JOIN files f
          ON f.id = frm.file_id
        LEFT JOIN files_related_morphs sfrm
          ON sfrm.related_id = s.id
          AND sfrm.related_type = 'api::store.store'
          AND sfrm.field = 'logo'
        LEFT JOIN files sf
          ON sf.id = sfrm.file_id
        LEFT JOIN files_related_morphs hfrm
          ON hfrm.related_id = s.id
          AND hfrm.related_type = 'api::store.store'
          AND hfrm.field = 'heroImage'
        LEFT JOIN files hf
          ON hf.id = hfrm.file_id
        LEFT JOIN files_related_morphs cfrm
          ON cfrm.related_id = s.id
          AND cfrm.related_type = 'api::store.store'
          AND cfrm.field = 'coverImage'
        LEFT JOIN files cf
          ON cf.id = cfrm.file_id
        WHERE s.subdomain = ?
          AND (s.is_active IS NULL OR s.is_active = 1)
        ORDER BY s.id, c.sort_order, csl.category_order, c.id, msl.menu_item_order, m.id, frm.\`order\`
      `,
      [subdomain]
    );
  } catch (error) {
    logCmsError("Unable to query the Strapi database for restaurant rows by subdomain.", error);
    return [];
  }
}

async function fetchStoreSubdomains(): Promise<string[]> {
  try {
    const rows = await queryCms<SlugRow>(
      `
        SELECT DISTINCT s.subdomain AS subdomain
        FROM stores s
        WHERE s.subdomain IS NOT NULL
          AND s.subdomain <> ''
          AND (s.is_active IS NULL OR s.is_active = 1)
        ORDER BY s.subdomain
      `
    );

    return rows
      .map((row) => row.subdomain?.trim().toLowerCase())
      .filter((subdomain): subdomain is string => Boolean(subdomain));
  } catch (error) {
    logCmsError("Unable to query the Strapi database for store subdomains.", error);
    return [];
  }
}

async function fetchBlogRows(storeId: number): Promise<BlogRow[]> {
  try {
    return await queryCms<BlogRow>(
      `
        SELECT
          bp.title AS title,
          bp.slug AS slug,
          bp.excerpt AS excerpt,
          bp.published_date AS published_date,
          bf.url AS cover_url,
          COALESCE(bf.alternative_text, bp.title) AS cover_alt
        FROM blog_posts bp
        INNER JOIN blog_posts_store_links bpsl
          ON bpsl.blog_post_id = bp.id
          AND bpsl.store_id = ?
        LEFT JOIN files_related_morphs bfrm
          ON bfrm.related_id = bp.id
          AND bfrm.related_type = 'api::blog-post.blog-post'
          AND bfrm.field = 'coverImage'
        LEFT JOIN files bf
          ON bf.id = bfrm.file_id
        WHERE bp.published_at IS NOT NULL
        ORDER BY bp.is_featured DESC, bp.sort_order, bp.published_date DESC, bp.id DESC
        LIMIT 6
      `,
      [storeId]
    );
  } catch {
    return [];
  }
}

async function fetchBranchRows(storeId: number): Promise<BranchRow[]> {
  try {
    return await queryCms<BranchRow>(
      `
        SELECT
          b.name AS name,
          b.address AS address,
          b.phone AS phone,
          b.email AS email,
          b.opening_hours AS opening_hours,
          b.google_maps_url AS google_maps_url,
          b.whatsapp_number AS whatsapp_number,
          b.is_active AS is_active
        FROM stores_components sc
        INNER JOIN components_store_branches b
          ON b.id = sc.component_id
        WHERE sc.entity_id = ?
          AND sc.component_type = 'store.branch'
          AND sc.field = 'branches'
          AND (b.is_active IS NULL OR b.is_active = 1)
        ORDER BY b.sort_order, sc.\`order\`, b.id
      `,
      [storeId]
    );
  } catch {
    return [];
  }
}

async function fetchDeliveryAppRows(storeId: number): Promise<DeliveryAppRow[]> {
  try {
    return await queryCms<DeliveryAppRow>(
      `
        SELECT
          da.name AS name,
          da.url AS url,
          da.note AS note,
          da.is_active AS is_active,
          lf.url AS logo_url,
          COALESCE(lf.alternative_text, da.name) AS logo_alt
        FROM stores_components sc
        INNER JOIN components_store_delivery_apps da
          ON da.id = sc.component_id
        LEFT JOIN files_related_morphs lfrm
          ON lfrm.related_id = da.id
          AND lfrm.related_type = 'store.delivery-app'
          AND lfrm.field = 'logo'
        LEFT JOIN files lf
          ON lf.id = lfrm.file_id
        WHERE sc.entity_id = ?
          AND sc.component_type = 'store.delivery-app'
          AND sc.field = 'deliveryApps'
          AND (da.is_active IS NULL OR da.is_active = 1)
        ORDER BY da.sort_order, sc.\`order\`, da.id
      `,
      [storeId]
    );
  } catch {
    return [];
  }
}

async function fetchLegacyStorefrontRows(
  storeId: number
): Promise<LegacyStorefrontRows | undefined> {
  try {
    const rows = await queryCms<LegacyStorefrontRows>(
      `
        SELECT
          s.branches AS branches,
          s.delivery_apps AS delivery_apps
        FROM stores s
        WHERE s.id = ?
        LIMIT 1
      `,
      [storeId]
    );

    return rows[0];
  } catch {
    return undefined;
  }
}

async function fetchMenuItemHomeHighlightRows(
  storeId: number
): Promise<MenuItemHomeHighlightRow[]> {
  try {
    return await queryCms<MenuItemHomeHighlightRow>(
      `
        SELECT
          m.id AS menu_item_id,
          m.is_signature AS is_signature,
          m.is_popular AS is_popular,
          m.homepage_sort_order AS homepage_sort_order
        FROM menu_items m
        INNER JOIN menu_items_store_links msl
          ON msl.menu_item_id = m.id
          AND msl.store_id = ?
        WHERE (m.is_available IS NULL OR m.is_available = 1)
          AND (m.is_signature = 1 OR m.is_popular = 1)
      `,
      [storeId]
    );
  } catch {
    return [];
  }
}

function mapRowsToRestaurant(
  rows: CmsRow[],
  blogRows: BlogRow[] = [],
  branchRows: BranchRow[] = [],
  deliveryAppRows: DeliveryAppRow[] = [],
  legacyRows?: LegacyStorefrontRows,
  highlightRows: MenuItemHomeHighlightRow[] = []
): Restaurant | undefined {
  const firstRow = rows[0];
  const subdomain = firstRow?.store_subdomain?.trim().toLowerCase();

  if (!firstRow || !subdomain) {
    return undefined;
  }

  const categoryMap = new Map<string, MenuCategory>();
  const currency = normalizeCurrency(firstRow.store_currency);
  const homeHighlightByItemId = new Map(
    highlightRows.map((row) => [
      row.menu_item_id,
      {
        isSignature: row.is_signature === 1,
        isPopular: row.is_popular === 1,
        homepageSortOrder: Number(row.homepage_sort_order ?? 0),
      },
    ])
  );

  for (const row of rows) {
    if (!row.category_id || !row.category_name) {
      continue;
    }

    const categoryKey = String(row.category_id);

    if (!categoryMap.has(categoryKey)) {
      categoryMap.set(categoryKey, {
        id: slugify(row.category_name) || categoryKey,
        name: row.category_name,
        items: [],
      });
    }

    if (!row.menu_item_id || !row.menu_item_name) {
      continue;
    }

    const category = categoryMap.get(categoryKey);
    if (!category) {
      continue;
    }

    if (category.items.some((item) => item.name === row.menu_item_name)) {
      continue;
    }

    category.items.push({
      id: String(row.menu_item_id),
      name: row.menu_item_name,
      description: row.menu_item_description ?? "",
      price: formatPrice(row.menu_item_price, currency),
      priceAmount: parsePriceAmount(row.menu_item_price),
      dietary: mapDietaryTags(row.menu_item_is_veg),
      servicePeriods: parseServicePeriods(
        row.menu_item_service_period_tags
      ),
      isSignature: homeHighlightByItemId.get(row.menu_item_id)?.isSignature,
      isPopular: homeHighlightByItemId.get(row.menu_item_id)?.isPopular,
      homepageSortOrder:
        homeHighlightByItemId.get(row.menu_item_id)?.homepageSortOrder,
      image: toMediaUrl(row.image_url),
      imageAlt: row.image_alt ?? row.menu_item_name,
    });
  }

  const menu = Array.from(categoryMap.values()).filter(
    (category) => category.items.length > 0
  );

  const name = cleanOptionalText(firstRow.store_name) ?? subdomain;
  const tagline = cleanOptionalText(firstRow.store_tagline);
  const cmsDescription = cleanOptionalText(firstRow.store_description);
  const mappedBranches = branchRows.map((branch) => {
    const name = cleanOptionalText(branch.name);
    if (!name || branch.is_active === 0) return undefined;
    return {
      name,
      address: cleanOptionalText(branch.address),
      phone: cleanOptionalText(branch.phone),
      email: cleanOptionalText(branch.email),
      openingHours: cleanOptionalText(branch.opening_hours),
      googleMapsUrl: cleanOptionalText(branch.google_maps_url),
      whatsappNumber: cleanOptionalText(branch.whatsapp_number),
    };
  });
  const componentBranches = mappedBranches.filter(
    (branch): branch is NonNullable<(typeof mappedBranches)[number]> =>
      Boolean(branch)
  );
  const mappedDeliveryApps = deliveryAppRows.map((app) => {
    const name = cleanOptionalText(app.name);
    if (!name || app.is_active === 0) return undefined;
    return {
      name,
      url: cleanOptionalText(app.url),
      note: cleanOptionalText(app.note),
      logo: toMediaUrl(app.logo_url),
      isActive: app.is_active !== 0,
    };
  });
  const componentDeliveryApps = mappedDeliveryApps.filter(
    (app): app is NonNullable<(typeof mappedDeliveryApps)[number]> =>
      Boolean(app)
  );
  const legacyBranches = parseJsonArray<Restaurant["branches"][number]>(
    legacyRows?.branches
  ).filter((branch) => cleanOptionalText(branch?.name));
  const legacyDeliveryApps = parseJsonArray<Restaurant["deliveryApps"][number]>(
    legacyRows?.delivery_apps
  ).filter((app) => cleanOptionalText(app?.name) && app.isActive !== false);
  const branches =
    componentBranches.length > 0 ? componentBranches : legacyBranches;
  const deliveryApps =
    componentDeliveryApps.length > 0
      ? componentDeliveryApps
      : legacyDeliveryApps;
  const gallery = parseDelimitedMedia(firstRow.store_gallery_raw);
  const mappedBlogPosts = blogRows
    .map((row) => {
      const title = cleanOptionalText(row.title);
      const slug = cleanOptionalText(row.slug);
      if (!title || !slug) return undefined;
      return {
        title,
        slug,
        excerpt: cleanOptionalText(row.excerpt),
        publishedDate:
          row.published_date instanceof Date
            ? row.published_date.toISOString().slice(0, 10)
            : cleanOptionalText(String(row.published_date ?? "")),
        coverImage: toMediaUrl(row.cover_url),
        coverImageAlt: cleanOptionalText(row.cover_alt) ?? title,
      };
    });
  const blogPosts = mappedBlogPosts.filter(
    (post): post is NonNullable<(typeof mappedBlogPosts)[number]> =>
      Boolean(post)
  );
  const contact = {
    address: cleanOptionalText(firstRow.store_address),
    phone: cleanOptionalText(firstRow.store_phone),
    email: cleanOptionalText(firstRow.store_email),
    openingHours: cleanOptionalText(firstRow.store_opening_hours),
    googleMapsUrl: cleanOptionalText(firstRow.store_google_maps_url),
    whatsappNumber: cleanOptionalText(firstRow.store_whatsapp_number),
    orderUrl: cleanOptionalText(firstRow.store_order_url),
  };
  const itemCount = menu.reduce(
    (count, category) => count + category.items.length,
    0
  );
  const heroImage =
    toMediaUrl(firstRow.store_hero_url) ??
    toMediaUrl(firstRow.store_cover_url) ??
    menu.flatMap((category) => category.items).find((item) => item.image)?.image;
  const logoImage = toMediaUrl(firstRow.store_logo_url);
  const servicePeriods = Array.from(
    new Set(
      menu.flatMap((category) =>
        category.items.flatMap((item) => item.servicePeriods ?? [])
      )
    )
  );

  return {
    subdomain,
    name,
    currency,
    tagline,
    description: cmsDescription,
    seo: {
      title: cleanOptionalText(firstRow.store_seo_title),
      description: cleanOptionalText(firstRow.store_seo_description),
      keywords: cleanOptionalText(firstRow.store_seo_keywords),
    },
    theme: parseTheme(firstRow.store_theme, subdomain),
    logo: logoImage
      ? {
          image: logoImage,
          imageAlt: cleanOptionalText(firstRow.store_logo_alt) ?? name,
        }
      : undefined,
    hero: {
      image: heroImage,
      imageAlt:
        cleanOptionalText(firstRow.store_hero_alt) ??
        cleanOptionalText(firstRow.store_cover_alt) ??
        cleanOptionalText(firstRow.store_logo_alt) ??
        name,
    },
    contact,
    social: {
      instagramUrl: cleanOptionalText(firstRow.store_instagram_url),
      facebookUrl: cleanOptionalText(firstRow.store_facebook_url),
      youtubeUrl: cleanOptionalText(firstRow.store_youtube_url),
    },
    gallery,
    branches,
    deliveryApps,
    servicePeriods,
    blogPosts,
    categoryCount: menu.length,
    itemCount,
    menu,
  };
}

function buildRestaurantCache(subdomain: string) {
  const normalizedSubdomain = subdomain.trim().toLowerCase();

  return unstable_cache(
    async () => {
      const rows = await fetchRestaurantRows(normalizedSubdomain);
      const firstRow = rows[0];
      const [
        blogRows,
        branchRows,
        deliveryAppRows,
        legacyRows,
        highlightRows,
      ] = firstRow?.store_id
        ? await Promise.all([
            fetchBlogRows(firstRow.store_id),
            fetchBranchRows(firstRow.store_id),
            fetchDeliveryAppRows(firstRow.store_id),
            fetchLegacyStorefrontRows(firstRow.store_id),
            fetchMenuItemHomeHighlightRows(firstRow.store_id),
          ])
        : [[], [], [], undefined, []];
      return mapRowsToRestaurant(
        rows,
        blogRows,
        branchRows,
        deliveryAppRows,
        legacyRows,
        highlightRows
      );
    },
    ["cms-restaurant-data-by-subdomain", normalizedSubdomain],
    { revalidate: 60, tags: [`restaurant:${normalizedSubdomain}`] }
  );
}

const getCachedStoreSubdomains = unstable_cache(
  async () => await fetchStoreSubdomains(),
  ["cms-store-subdomains"],
  { revalidate: 60, tags: ["store-subdomains"] }
);

export async function getRestaurantData(
  subdomain: string
): Promise<Restaurant | undefined> {
  return await buildRestaurantCache(subdomain)();
}

export async function getAllStoreSubdomains(): Promise<string[]> {
  return await getCachedStoreSubdomains();
}
