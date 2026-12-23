import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/app/components/site-header';
import { SiteFooter } from '@/app/components/site-footer';
export const metadata: Metadata = {
  title: 'YoungMenu Store — order directly from your favourite business',
  description: 'Browse menus, customize your order, choose pickup or local delivery, and request custom cakes or catering through a business’s Youngmenu link.',
  alternates: { canonical: '/youngmenu' },
};
export default function OrderingPage() {
  return <><SiteHeader /><main id="content-root" className="texture-soft min-h-screen pt-32">
    <section className="site-shell py-16 text-center">
      <p className="kicker">Youngmenu Store</p>
      <h1 className="display-title mx-auto mt-6 max-w-3xl text-5xl text-[#241813]">Good food. Direct from the people who make it.</h1>
      <p className="section-heading__desc mx-auto mt-6 max-w-2xl">Open your favourite restaurant, café or baker’s link. Choose your items and a pickup or delivery time, then follow your order in the YoungMenu app or browser.</p>
      <div className="mt-8"><Link href="/open-customer" className="framed-button" data-tone="dark">Open YoungMenu app</Link></div>
      <form action="/order" method="get" className="paper-card mx-auto mt-10 flex max-w-xl flex-col gap-4 p-8 text-left">
        <label htmlFor="store-link" className="font-semibold">Business link name</label>
        <input id="store-link" name="store" required maxLength={100} pattern="[a-zA-Z0-9-]+" placeholder="the-neighbourhood-bakery" className="rounded-xl border border-stone-300 bg-white p-4 text-stone-900" />
        <button className="framed-button" data-tone="amber">Open menu →</button>
        <p className="text-sm text-stone-600">Use the name from the business’s Youngmenu link, or scan the QR code they shared.</p>
      </form>
    </section>
    <section className="site-shell grid gap-6 py-12 md:grid-cols-3">
      {[
        ['Make it yours', 'Browse products, dietary information, sizes and add-ons before adding to your basket.'],
        ['Plan your pickup', 'Choose from the business’s available times. Delivery availability and fees are shown before you order.'],
        ['Something special?', 'Send a cake or catering enquiry, review the business’s itemized quote, and approve it through your private link.'],
      ].map(([title, body]) => <article className="paper-card p-8" key={title}><h2 className="display-title text-2xl">{title}</h2><p className="mt-4 leading-7 text-stone-700">{body}</p></article>)}
    </section>
    <section className="site-shell py-16 text-center"><h2 className="display-title text-3xl">Run a food business?</h2><p className="my-5">Manage your menu, incoming orders and custom requests with Youngmenu Manager.</p><Link href="/youngmenu-manager" className="framed-button" data-tone="amber">Explore Manager</Link></section>
  </main><SiteFooter /></>;
}
