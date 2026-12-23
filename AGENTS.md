<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes - APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# YoungMenu website

Marketing site, blog and contact form for YoungMenu itself. Ecosystem context: `../CLAUDE.md`.

- App Router in `app/`; shared UI in `app/components/`; helpers in `app/lib/`.
- CMS access only through `app/lib/cms.ts` (`cmsFetch`, `CMS_URL`, optional `CMS_API_TOKEN`). Blog: `app/lib/blog.ts`. Contact: Server Action `app/actions/submit-contact.ts` → `POST /api/contacts`.
- Product links (`MANAGER_URL`, `STOREFRONT_URL`, `CUSTOMER_APP_URL`) are validated in `app/lib/product-links.ts`; see `.env.example`.
- Verify: `npm run lint && npm run build`. Ignore `.next/` and `tsconfig.tsbuildinfo`.
