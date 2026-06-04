import type { Metadata } from 'next';
import SectionLabel from '@/components/SectionLabel';
import CTAStrip from '@/components/CTAStrip';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'The Platform — Forecourt',
  description: 'A detailed look at the three modules that make up the Forecourt platform: bespoke dealer websites, unified stock control, and live platform syndication.',
};

export default function PlatformPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-48 pb-24 border-b border-border-subtle bg-root">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <SectionLabel>THE PLATFORM IN DETAIL</SectionLabel>
          <h1 className="font-display font-light text-[52px] lg:text-[80px] leading-[0.95] mt-6 max-w-3xl">
            Three modules.<br />Built for dealers.
          </h1>
          <p className="font-sans font-light text-[16px] text-secondary mt-6 max-w-xl leading-[1.75]">
            A detailed look at every component of the Forecourt platform.
          </p>
        </div>
      </section>

      {/* Section 1: The Dealer Website */}
      <section id="website" className="py-20 lg:py-32 border-b border-border-subtle">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <div className="font-display font-light text-[80px] lg:text-[120px] leading-none text-tertiary opacity-40">01</div>
              <SectionLabel>THE DEALER WEBSITE</SectionLabel>
              <h2 className="font-display font-light text-[36px] lg:text-[48px] leading-[1.05] mt-4">
                A website built for how buyers actually browse.
              </h2>
              <div className="font-sans font-light text-[16px] text-secondary leading-[1.75] mt-6 space-y-4">
                <p>
                  Every dealership website includes a homepage, stock listing page with filter and sort, individual vehicle detail page with gallery, finance calculator widget, part-exchange form, about page, contact page, and sitemap.
                </p>
                <p>
                  All pages are server-rendered via Next.js for maximum SEO performance. Your Google rankings improve from day one — not after months of waiting for a WordPress plugin to catch up.
                </p>
                <p>
                  Built for how modern buyers actually browse — on mobile, in the evening, filtering by make, model, and budget. Every vehicle page is dynamically generated from your live stock.
                </p>
              </div>

              <div className="mt-10 space-y-3">
                {[
                  ['Bespoke visual design', 'No templates, no themes. Every dealership website is built to your brand.'],
                  ['Vehicle search, filter & sort', 'Make, model, year, price, mileage, fuel type — every combination works instantly.'],
                  ['Finance calculator', 'Live monthly payment estimates on every vehicle page.'],
                  ['Part-exchange flow', 'Built-in valuation request form, integrated with your enquiry inbox.'],
                  ['Core Web Vitals optimised', 'Target score of 95+ on Google PageSpeed. Under two seconds on mobile.'],
                  ['Local SEO architecture', 'Structured data, canonical URLs, and location-specific landing pages built in.'],
                ].map(([title, desc], i) => (
                  <div key={i} className="border-l-2 border-border-default pl-5 py-2">
                    <div className="font-sans font-medium text-[13px] text-primary">{title}</div>
                    <div className="font-sans font-light text-[13px] text-secondary mt-0.5">{desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:sticky lg:top-32">
              <div className="bg-surface border border-border-subtle aspect-[4/3] flex items-center justify-center">
                <div className="text-center px-8">
                  <div className="font-sans text-[11px] tracking-[0.14em] uppercase text-tertiary">DEALER WEBSITE MODULE</div>
                  <div className="font-display font-light text-[22px] text-secondary mt-4 leading-[1.4]">
                    "Your website is the first forecourt a buyer visits."
                  </div>
                </div>
              </div>
              <div className="mt-px grid grid-cols-3 gap-px bg-border-subtle">
                {[['95+', 'Core Web Vitals'], ['&lt;2s', 'Mobile load time'], ['100%', 'Server-rendered']].map(([num, label], i) => (
                  <div key={i} className="bg-surface p-5 text-center">
                    <div className="font-display text-[28px] text-primary" dangerouslySetInnerHTML={{ __html: num }} />
                    <div className="font-sans text-[10px] tracking-[0.14em] uppercase text-secondary mt-1">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Stock Control Centre */}
      <section id="stock-admin" className="py-20 lg:py-32 border-b border-border-subtle bg-surface">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div className="lg:order-2">
              <div className="font-display font-light text-[80px] lg:text-[120px] leading-none text-tertiary opacity-40">02</div>
              <SectionLabel>STOCK CONTROL CENTRE</SectionLabel>
              <h2 className="font-display font-light text-[36px] lg:text-[48px] leading-[1.05] mt-4">
                One admin. Every platform. Zero duplication.
              </h2>
              <div className="font-sans font-light text-[16px] text-secondary leading-[1.75] mt-6 space-y-4">
                <p>
                  The stock admin is a browser-based dashboard accessible on any device. Add vehicles via manual entry or bulk CSV import from any existing dealer management system or spreadsheet export.
                </p>
                <p>
                  The AI description generator analyses make, model, mileage, spec, and pricing data to generate compelling vehicle descriptions in seconds — editable before publishing, always on-brand.
                </p>
                <p>
                  Every vehicle you add becomes the single source of truth. Price updates propagate across your website and every connected marketplace within sixty seconds.
                </p>
              </div>

              <div className="mt-10 space-y-3">
                {[
                  ['Single-entry stock management', 'Add once. Publish everywhere simultaneously.'],
                  ['Bulk CSV import', 'Migrate your existing stock in minutes, not days.'],
                  ['AI vehicle descriptions', 'Compelling copy generated from spec data. Always editable.'],
                  ['Photography tools', 'Upload, reorder, and manage vehicle photo sets from the admin.'],
                  ['Days-on-site tracking', 'Know exactly how long every car has been live and on which platforms.'],
                  ['Archive and reactivation', 'Sold stock is archived, not deleted. Reactivate seasonal or returned vehicles instantly.'],
                ].map(([title, desc], i) => (
                  <div key={i} className="border-l-2 border-border-default pl-5 py-2">
                    <div className="font-sans font-medium text-[13px] text-primary">{title}</div>
                    <div className="font-sans font-light text-[13px] text-secondary mt-0.5">{desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:order-1 lg:sticky lg:top-32">
              <div className="bg-elevated border border-border-subtle aspect-[4/3] flex items-center justify-center">
                <div className="text-center px-8">
                  <div className="font-sans text-[11px] tracking-[0.14em] uppercase text-tertiary">STOCK ADMIN MODULE</div>
                  <div className="font-display font-light text-[22px] text-secondary mt-4 leading-[1.4]">
                    "Add a vehicle once. Update a price in five seconds."
                  </div>
                </div>
              </div>
              <div className="mt-px grid grid-cols-3 gap-px bg-border-subtle">
                {[['&lt;60s', 'Price sync time'], ['AI', 'Description gen'], ['CSV', 'Import format']].map(([num, label], i) => (
                  <div key={i} className="bg-elevated p-5 text-center">
                    <div className="font-display text-[28px] text-primary" dangerouslySetInnerHTML={{ __html: num }} />
                    <div className="font-sans text-[10px] tracking-[0.14em] uppercase text-secondary mt-1">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Platform Sync */}
      <section id="sync" className="py-20 lg:py-32 border-b border-border-subtle">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <div className="font-display font-light text-[80px] lg:text-[120px] leading-none text-tertiary opacity-40">03</div>
              <SectionLabel>PLATFORM SYNC</SectionLabel>
              <h2 className="font-display font-light text-[36px] lg:text-[48px] leading-[1.05] mt-4">
                Every platform fed live from one admin.
              </h2>
              <div className="font-sans font-light text-[16px] text-secondary leading-[1.75] mt-6 space-y-4">
                <p>
                  Forecourt maintains direct API integrations with all eight major UK marketplaces. Stock data is formatted to each platform's specification automatically — so a vehicle uploaded once appears correctly on Autotrader, Motors.co.uk, and CarGurus without any manual reformatting.
                </p>
                <p>
                  Enquiries from each platform are pulled into a unified inbox with lead source tagging. You see immediately which platform sent the lead, which vehicle they enquired about, and what their message was — all in one place.
                </p>
              </div>

              <div className="mt-10 space-y-3">
                {[
                  ['Real-time platform feeds', 'Stock updates propagate to all connected platforms in under 60 seconds.'],
                  ['Unified enquiry inbox', 'All leads from all platforms in one inbox, tagged by source.'],
                  ['Cost-per-lead reporting', 'Know exactly which platforms are delivering value and which are not.'],
                  ['Automated lead sequences', 'Instant acknowledgement emails and follow-up reminders.'],
                  ['Platform analytics', 'Views, enquiries, and conversion rate by platform and vehicle.'],
                ].map(([title, desc], i) => (
                  <div key={i} className="border-l-2 border-border-default pl-5 py-2">
                    <div className="font-sans font-medium text-[13px] text-primary">{title}</div>
                    <div className="font-sans font-light text-[13px] text-secondary mt-0.5">{desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:sticky lg:top-32">
              <div className="bg-surface border border-border-subtle aspect-[4/3] flex items-center justify-center">
                <div className="text-center px-8">
                  <div className="font-sans text-[11px] tracking-[0.14em] uppercase text-tertiary">PLATFORM SYNC MODULE</div>
                  <div className="font-display font-light text-[22px] text-secondary mt-4 leading-[1.4]">
                    "When you update a price at 6pm, it's live on Autotrader by 6:01pm."
                  </div>
                </div>
              </div>
              <div className="mt-px grid grid-cols-3 gap-px bg-border-subtle">
                {[['8', 'Marketplaces'], ['1', 'Inbox'], ['Live', 'Feed status']].map(([num, label], i) => (
                  <div key={i} className="bg-surface p-5 text-center">
                    <div className="font-display text-[28px] text-primary">{num}</div>
                    <div className="font-sans text-[10px] tracking-[0.14em] uppercase text-secondary mt-1">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Deep-Dive */}
      <section id="integrations" className="py-20 lg:py-28 bg-surface border-b border-border-subtle">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <SectionLabel>INTEGRATION DETAIL</SectionLabel>
          <h2 className="font-display font-light text-[36px] lg:text-[48px] mt-4">
            Platform-by-platform.
          </h2>
          <p className="font-sans font-light text-[16px] text-secondary mt-4 max-w-xl">
            Each integration is built and maintained natively — not via a third-party aggregator or brittle CSV export.
          </p>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-px bg-border-subtle border border-border-subtle">
            {[
              {
                name: 'AUTOTRADER',
                reach: "UK's largest vehicle marketplace",
                detail: "Direct XML feed integration. Vehicle data, photography, pricing, and finance information are all transmitted on update. Enquiries return via API with full buyer contact details.",
                stats: [['#1', 'UK marketplace'], ['55m', 'Monthly visits']],
              },
              {
                name: 'MOTORS.CO.UK',
                reach: "Millions of monthly buyers",
                detail: "Full vehicle syndication including extended descriptions, colour and interior photography, and finance options. Enquiry routing direct to your Forecourt inbox.",
                stats: [['Top 3', 'UK marketplace'], ['High intent', 'Audience']],
              },
              {
                name: 'CARGURUS',
                reach: "Price analytics & demand data",
                detail: "CarGurus rates your vehicles against comparable listings. Forecourt syncs all required pricing and spec fields to ensure accurate IMV (Instant Market Value) scoring.",
                stats: [['IMV', 'Optimised'], ['US & UK', 'Markets']],
              },
              {
                name: 'PISTONHEADS',
                reach: "Enthusiast & premium market",
                detail: "The go-to platform for higher-specification and enthusiast vehicles. Forecourt maintains a verified dealer account and pushes to their classifieds format automatically.",
                stats: [['Premium', 'Audience'], ['Enthusiast', 'Buyers']],
              },
              {
                name: 'AUTOVILLAGE',
                reach: "Independent dealer network",
                detail: "Purpose-built for independent dealers. Forecourt syncs your full stock inventory with daily refresh cycles and priority listing management.",
                stats: [['Indie', 'Focused'], ['Daily', 'Sync']],
              },
              {
                name: 'EBAY MOTORS',
                reach: "Broadest reach audience",
                detail: "The widest demographic reach of any UK vehicle platform. Forecourt manages your eBay Motors dealer storefront and handles listing creation, updates, and expiry.",
                stats: [['Widest', 'Reach'], ['All budgets', 'Covered']],
              },
              {
                name: 'FACEBOOK MARKETPLACE',
                reach: "Social commerce layer",
                detail: "Reach buyers who never visit traditional car portals. Forecourt syncs your stock to Facebook Marketplace via the Automotive Inventory Ads feed format.",
                stats: [['Social', 'Commerce'], ['2.9bn', 'Users']],
              },
              {
                name: 'EXCHANGE & MART',
                reach: "Heritage platform, active buyers",
                detail: "One of the UK's oldest classified advertising platforms, still commanding significant traffic. Forecourt maintains a live XML feed to their current vehicle classifieds.",
                stats: [['Heritage', 'Platform'], ['Active', 'Buyers']],
              },
            ].map((p, idx) => (
              <div key={idx} className="bg-elevated p-8">
                <div className="font-sans font-medium text-[13px] tracking-[0.1em] uppercase text-primary">{p.name}</div>
                <div className="font-sans font-light text-[13px] text-secondary mt-1">{p.reach}</div>
                <p className="font-sans font-light text-[14px] text-secondary mt-4 leading-[1.7]">{p.detail}</p>
                <div className="flex gap-4 mt-6">
                  {p.stats.map(([val, label], si) => (
                    <div key={si} className="border border-border-default px-3 py-2 text-center">
                      <div className="font-sans text-[12px] font-medium text-primary">{val}</div>
                      <div className="font-sans text-[10px] tracking-[0.1em] uppercase text-tertiary mt-0.5">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specs */}
      <section className="py-20 lg:py-28 border-b border-border-subtle">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <SectionLabel>TECHNICAL SPECIFICATION</SectionLabel>
          <h2 className="font-display font-light text-[36px] lg:text-[48px] mt-4">
            What runs underneath.
          </h2>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border-subtle border border-border-subtle">
            {[
              { label: 'FRAMEWORK', value: 'Next.js App Router', detail: 'Server-side rendering with React Server Components for maximum SEO and performance.' },
              { label: 'HOSTING', value: 'Vercel Edge Network', detail: 'Global CDN with edge functions for sub-second response times from any location in the UK.' },
              { label: 'PERFORMANCE', value: 'Core Web Vitals 95+', detail: 'Target score achieved through server rendering, image optimisation, and no unnecessary client-side JS.' },
              { label: 'SECURITY', value: 'SSL + DDoS Protection', detail: 'Automatic SSL certificate management. DDoS mitigation at the edge. No configuration required.' },
              { label: 'UPTIME SLA', value: '99.9%', detail: 'Guaranteed uptime on Professional and Enterprise plans. Backed by Vercel infrastructure.' },
              { label: 'SUPPORT', value: 'UK Business Hours', detail: 'Direct access to the Avorria technical team. Not a support ticket queue.' },
            ].map((spec, i) => (
              <div key={i} className="bg-surface p-8">
                <div className="font-sans text-[10px] tracking-[0.16em] uppercase text-tertiary">{spec.label}</div>
                <div className="font-display font-light text-[24px] text-primary mt-2">{spec.value}</div>
                <p className="font-sans font-light text-[13px] text-secondary mt-3 leading-[1.7]">{spec.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTAStrip />
    </>
  );
}
