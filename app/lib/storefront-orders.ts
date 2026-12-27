import "server-only";

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

type Mysql2Promise = {
  createPool: (config: Record<string, unknown>) => {
    getConnection: () => Promise<{
      beginTransaction: () => Promise<void>;
      commit: () => Promise<void>;
      rollback: () => Promise<void>;
      release: () => void;
      query: <T>(sql: string, values?: unknown[]) => Promise<[T, unknown]>;
    }>;
  };
};

type StoreRow = {
  id: number;
  name: string;
};

type MenuItemRow = {
  id: number;
  name: string;
  base_price: string | number;
  offer_price: string | number | null;
  is_offer_active: number | null;
  offer_start_at: Date | string | null;
  offer_end_at: Date | string | null;
};

type InsertResult = {
  insertId: number;
};

export type StorefrontOrderInput = {
  subdomain: string;
  customerName: string;
  customerPhone: string;
  orderType: "takeaway" | "delivery" | "dine_in";
  address?: string;
  note?: string;
  items: {
    id: string;
    quantity: number;
    notes?: string;
  }[];
};

export type StorefrontOrderResult = {
  orderId: number;
  orderNumber: string;
  total: number;
};

function parseEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) {
    return new Map<string, string>();
  }

  const content = fs.readFileSync(filePath, "utf8");
  const entries = new Map<string, string>();

  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex < 0) continue;

    const key = trimmed.slice(0, separatorIndex).trim();
    const rawValue = trimmed.slice(separatorIndex + 1).trim();
    const value =
      rawValue.startsWith('"') && rawValue.endsWith('"')
        ? rawValue.slice(1, -1)
        : rawValue;

    entries.set(key, value);
  }

  return entries;
}

function buildDbConfig() {
  const haveOwn = Boolean(
    process.env.DATABASE_HOST &&
      process.env.DATABASE_USERNAME &&
      process.env.DATABASE_NAME
  );

  if (haveOwn || process.env.NODE_ENV === "production") {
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

  const cmsRoot = path.resolve(
    process.env.CMS_ROOT ??
      path.resolve(/* turbopackIgnore: true */ process.cwd(), "../youngmenu-cms")
  );
  const cmsEnv = parseEnvFile(path.join(cmsRoot, ".env"));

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

const requireFromStore = createRequire(path.join(process.cwd(), "package.json"));
let cachedPool: ReturnType<Mysql2Promise["createPool"]> | null = null;

function getPool(): ReturnType<Mysql2Promise["createPool"]> {
  if (cachedPool) return cachedPool;
  const mysql2 = requireFromStore("mysql2/promise") as Mysql2Promise;
  cachedPool = mysql2.createPool(buildDbConfig());
  return cachedPool;
}

function cleanText(value: unknown, maxLength: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function activePrice(row: MenuItemRow) {
  const base = Number(row.base_price);
  const offer = Number(row.offer_price);
  const now = Date.now();
  const startsAt = row.offer_start_at ? new Date(row.offer_start_at).getTime() : null;
  const endsAt = row.offer_end_at ? new Date(row.offer_end_at).getTime() : null;
  const inWindow = (!startsAt || startsAt <= now) && (!endsAt || endsAt >= now);

  if (row.is_offer_active && Number.isFinite(offer) && inWindow) {
    return offer;
  }

  return Number.isFinite(base) ? base : 0;
}

function orderNumber() {
  const suffix = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `WEB-${Date.now()}-${suffix}`;
}

export async function createStorefrontOrder(
  input: StorefrontOrderInput
): Promise<StorefrontOrderResult> {
  const subdomain = cleanText(input.subdomain, 80).toLowerCase();
  const customerName = cleanText(input.customerName, 120);
  const customerPhone = cleanText(input.customerPhone, 40);
  const address = cleanText(input.address, 1000);
  const note = cleanText(input.note, 1500);
  const orderType = input.orderType;

  if (!subdomain) throw new Error("Missing store.");
  if (!customerName) throw new Error("Enter your name.");
  if (!customerPhone) throw new Error("Enter your phone number.");
  if (!["takeaway", "delivery", "dine_in"].includes(orderType)) {
    throw new Error("Choose a valid order type.");
  }

  const requestedItems = input.items
    .map((item) => ({
      id: Number(item.id),
      quantity: Math.max(0, Math.min(99, Math.floor(Number(item.quantity)))),
      notes: cleanText(item.notes, 500),
    }))
    .filter((item) => Number.isInteger(item.id) && item.id > 0 && item.quantity > 0);

  if (requestedItems.length === 0) {
    throw new Error("Add at least one item.");
  }

  const connection = await getPool().getConnection();

  try {
    await connection.beginTransaction();

    const [stores] = await connection.query<StoreRow[]>(
      `
        SELECT id, name
        FROM stores
        WHERE subdomain = ?
          AND (is_active IS NULL OR is_active = 1)
        LIMIT 1
      `,
      [subdomain]
    );

    const store = stores[0];
    if (!store) {
      throw new Error("Store not found.");
    }

    const itemIds = requestedItems.map((item) => item.id);
    const [menuRows] = await connection.query<MenuItemRow[]>(
      `
        SELECT
          m.id,
          m.name,
          m.base_price,
          m.offer_price,
          m.is_offer_active,
          m.offer_start_at,
          m.offer_end_at
        FROM menu_items m
        INNER JOIN menu_items_store_links msl
          ON msl.menu_item_id = m.id
          AND msl.store_id = ?
        WHERE m.id IN (?)
          AND (m.is_available IS NULL OR m.is_available = 1)
      `,
      [store.id, itemIds]
    );

    const itemById = new Map(menuRows.map((row) => [row.id, row]));

    if (itemById.size !== new Set(itemIds).size) {
      throw new Error("Some selected items are no longer available.");
    }

    const lines = requestedItems.map((item) => {
      const menuItem = itemById.get(item.id);
      if (!menuItem) throw new Error("Selected item is no longer available.");

      const price = activePrice(menuItem);
      const total = Number((price * item.quantity).toFixed(2));

      return {
        ...item,
        menuItem,
        price,
        total,
      };
    });

    const subtotal = Number(lines.reduce((sum, line) => sum + line.total, 0).toFixed(2));
    const total = subtotal;
    const number = orderNumber();

    const [orderResultRaw] = await connection.query<InsertResult>(
      `
        INSERT INTO orders
          (created_at, updated_at, order_number, order_type, status, customer_name, customer_phone, address, subtotal, discount, loyalty_discount, tax, total, is_paid, payment_status, tax_amount, discount_amount, total_amount, note)
        VALUES
          (NOW(6), NOW(6), ?, ?, 'pending', ?, ?, ?, ?, 0, 0, 0, ?, 0, 'unpaid', 0, 0, ?, ?)
      `,
      [
        number,
        orderType,
        customerName,
        customerPhone,
        address || null,
        subtotal,
        total,
        total,
        note || null,
      ]
    );

    const orderId = (orderResultRaw as InsertResult).insertId;

    await connection.query(
      `
        INSERT INTO orders_store_links
          (order_id, store_id, order_order)
        VALUES
          (?, ?, 1)
      `,
      [orderId, store.id]
    );

    for (const [index, line] of lines.entries()) {
      const [orderItemResultRaw] = await connection.query<InsertResult>(
        `
          INSERT INTO order_items
            (quantity, created_at, updated_at, menu_item_id, menu_item_name, name_snapshot, price, price_snapshot, total, notes, kitchen_status)
          VALUES
            (?, NOW(6), NOW(6), ?, ?, ?, ?, ?, ?, ?, 'pending')
        `,
        [
          line.quantity,
          line.menuItem.id,
          line.menuItem.name,
          line.menuItem.name,
          line.price,
          line.price,
          line.total,
          line.notes || null,
        ]
      );

      const orderItemId = (orderItemResultRaw as InsertResult).insertId;

      await connection.query(
        `
          INSERT INTO order_items_order_links
            (order_item_id, order_id, order_item_order)
          VALUES
            (?, ?, ?)
        `,
        [orderItemId, orderId, index + 1]
      );

      await connection.query(
        `
          INSERT INTO order_items_store_links
            (order_item_id, store_id, order_item_order)
          VALUES
            (?, ?, ?)
        `,
        [orderItemId, store.id, index + 1]
      );
    }

    await connection.commit();

    return {
      orderId,
      orderNumber: number,
      total,
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}
