import fs from "node:fs/promises";
import fsSync from "node:fs";
import path from "node:path";

function resolveCmsPublicRoot() {
  const candidates = [
    process.env.CMS_PUBLIC_ROOT,
    path.resolve(process.cwd(), "../youngmenu-cms/public"),
    "/root/youngmenu-cms/public",
    "/var/www/youngmenu/youngmenu-cms/public",
  ].filter((value): value is string => Boolean(value && value.trim()));

  for (const candidate of candidates) {
    const resolved = path.resolve(candidate);
    if (fsSync.existsSync(resolved)) {
      return resolved;
    }
  }

  return path.resolve(process.cwd(), "../youngmenu-cms/public");
}

const CMS_PUBLIC_ROOT = resolveCmsPublicRoot();

const CMS_URL = process.env.CMS_URL?.replace(/\/+$/, "");

const MIME_BY_EXTENSION: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

const cacheHeaders = {
  "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
};

async function readFromFilesystem(segments: string[]) {
  const resolved = path.resolve(CMS_PUBLIC_ROOT, ...segments);
  if (!resolved.startsWith(CMS_PUBLIC_ROOT)) {
    return null;
  }
  try {
    const file = await fs.readFile(resolved);
    const ext = path.extname(resolved).toLowerCase();
    return { body: file, ext };
  } catch {
    return null;
  }
}

async function proxyFromCms(segments: string[]) {
  if (!CMS_URL) return null;
  const url = `${CMS_URL}/${segments.map(encodeURIComponent).join("/")}`;
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    const arrayBuffer = await res.arrayBuffer();
    const contentType =
      res.headers.get("Content-Type") || "application/octet-stream";
    return { body: Buffer.from(arrayBuffer), contentType };
  } catch {
    return null;
  }
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await context.params;

  if (!segments.length || segments.some((segment) => segment.includes(".."))) {
    return new Response("Not found", { status: 404 });
  }

  const fsResult = await readFromFilesystem(segments);
  if (fsResult) {
    return new Response(fsResult.body, {
      status: 200,
      headers: {
        "Content-Type":
          MIME_BY_EXTENSION[fsResult.ext] || "application/octet-stream",
        ...cacheHeaders,
      },
    });
  }

  const cmsResult = await proxyFromCms(segments);
  if (cmsResult) {
    return new Response(cmsResult.body, {
      status: 200,
      headers: {
        "Content-Type": cmsResult.contentType,
        ...cacheHeaders,
      },
    });
  }

  return new Response("Not found", { status: 404 });
}
