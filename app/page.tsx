import Image from "next/image";
import Link from "next/link";
import SectionLabel from "@/components/SectionLabel";
import StatChip from "@/components/StatChip";
import CTAStrip from "@/components/CTAStrip";

export default function Home() {
  return (
    <>
      {/* SECTION 1 — HERO */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero.png"
            alt="Luxury automotive photography"
            fill
            priority
            className="object-cover object-right"
          />
          <div className="hero-overlay" />
        </div>

        {/* Left Content Block */}
        <div className="relative z-10 max-w-screen-xl w-full mx-auto px-5 lg:px-8">
          <div className="max-w-[560px] pt-24 lg:pt-48">
            <SectionLabel>FOR INDEPENDENT DEALERS</SectionLabel>

            <h1 className="font-display font-light text-[52px] lg:text-[86px] leading-[0.95] text-primary mt-6">
              Precision-built<br />
              dealer websites.<br />
              Built to convert.
            </h1>

            <p className="font-sans font-light italic text-[16px] text-secondary mt-6 max-w-md leading-[1.75]">
              Bespoke Next.js websites for UK independent car dealers — with
              unified stock management and native syndication to every major
              vehicle marketplace.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link
                href="/contact"
                className="bg-accent text-white font-sans text-[11px] tracking-[0.14em] uppercase px-6 py-3.5 hover:bg-accent-hover transition-colors text-center"
              >
                Book a Demonstration
              </Link>
              <Link
                href="/platform"
                className="text-secondary font-sans font-light text-[14px] flex items-center justify-center hover:text-white transition-colors duration-200"
              >
                View the Platform &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Left Absolute */}
        <div className="absolute bottom-8 left-5 lg:left-8 z-10 hidden sm:block">
          <SectionLabel prefix="">SCROLL TO EXPLORE &darr;</SectionLabel>
        </div>

        {/* Bottom Right Absolute */}
        <div className="absolute bottom-8 right-5 lg:right-8 z-10 hidden md:flex flex-col gap-2 items-end">
          <StatChip>47+ DEALER SITES LIVE</StatChip>
          <StatChip>12 PLATFORM INTEGRATIONS</StatChip>
          <StatChip>48HR ONBOARDING</StatChip>
        </div>
      </section>

      {/* SECTION 2 — STATS BAR */}
      <section className="w-full bg-surface border-y border-border-subtle py-7">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-border-subtle">
            {[
              { number: "47+", label: "DEALER SITES\nLIVE" },
              { number: "12", label: "PLATFORM\nINTEGRATIONS" },
              { number: "£4.2bn", label: "IN STOCK LISTED\nANNUALLY" },
              { number: "48hrs", label: "AVERAGE\nONBOARDING" },
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center text-center px-6 lg:px-12 py-4 lg:py-0">
                <div className="font-display font-normal text-[36px] text-primary">
                  {stat.number}
                </div>
                <div className="font-sans font-normal text-[10px] tracking-[0.14em] uppercase text-secondary mt-1 whitespace-pre-line">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — THE PROBLEM */}
      <section className="py-16 lg:py-32">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="flex flex-col">
              <SectionLabel>THE STATUS QUO</SectionLabel>
              <h2 className="font-display font-light text-[38px] lg:text-[54px] leading-[1.05] mt-4">
                Most dealer websites were built in 2014 and updated never.
              </h2>
              <div className="font-sans font-light text-[16px] text-secondary leading-[1.75] mt-6 max-w-prose space-y-4">
                <p>
                  Your website is the first forecourt a buyer visits. If it's
                  slow, dated, or buried on page three of Google — you've
                  already lost the sale before they've seen a single car.
                </p>
                <p>
                  Independent dealers are being outgunned by the franchise
                  groups. Not because of stock quality. Not because of price.
                  Because of digital presence. A £30,000 car deserves a £30,000
                  website.
                </p>
              </div>
            </div>
            <div className="relative flex items-center justify-center lg:justify-end">
              <div className="font-display italic font-light text-[80px] lg:text-[140px] text-tertiary opacity-40 select-none">
                "Outdated."
              </div>
              <div className="absolute bottom-0 lg:bottom-10 right-0 lg:right-10 max-w-[200px] text-right">
                <p className="font-sans font-normal text-[13px] text-white">
                  "The average dealer site is 4.2 years old and loads in 6.8 seconds."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — PLATFORM MODULES */}
      <section className="py-16 lg:py-32 bg-root">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <SectionLabel>WHAT WE BUILD</SectionLabel>
          <h2 className="font-display font-light text-[38px] lg:text-[54px] mt-4">
            Three modules. One login. Every platform.
          </h2>
          <p className="font-sans font-light text-[16px] text-secondary mt-4 max-w-2xl">
            Forecourt isn't a website builder. It's a complete digital
            infrastructure for the modern independent dealer.
          </p>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-px bg-border-subtle border border-border-subtle">
            {/* Card 01 */}
            <div className="bg-surface p-8 lg:p-10 flex flex-col">
              <span className="font-display font-light text-[72px] text-tertiary block leading-none">
                01
              </span>
              <h3 className="font-sans font-normal text-[20px] text-primary mt-4">
                The Dealer Website
              </h3>
              <p className="font-sans font-light text-[15px] text-secondary mt-4 leading-[1.75]">
                A conversion-optimised, bespoke Next.js website for your
                dealership. Built for how modern buyers actually browse — on
                mobile, in the evening, filtering by make, model, and budget.
                Every vehicle page is dynamically generated from your live
                stock.
              </p>
              <ul className="mt-6 space-y-2">
                {[
                  "Bespoke visual design — no templates",
                  "Custom vehicle search, filter, and sort",
                  "Finance calculator integration",
                  "Part-exchange request flow",
                  "Google Core Web Vitals optimised",
                  "Local SEO architecture built-in",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="border-l-2 border-border-default pl-4 font-sans font-light text-[14px] text-secondary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Link
                  href="/platform#website"
                  className="font-sans text-[11px] tracking-[0.14em] uppercase text-secondary hover:text-white transition-colors"
                >
                  LEARN MORE &rarr;
                </Link>
              </div>
            </div>

            {/* Card 02 */}
            <div className="bg-surface p-8 lg:p-10 flex flex-col">
              <span className="font-display font-light text-[72px] text-tertiary block leading-none">
                02
              </span>
              <h3 className="font-sans font-normal text-[20px] text-primary mt-4">
                Stock Control Centre
              </h3>
              <p className="font-sans font-light text-[15px] text-secondary mt-4 leading-[1.75]">
                Add a vehicle once. Update a price in five seconds. Your stock
                admin becomes a single source of truth for everything — the
                website, the feeds, the reports.
              </p>
              <ul className="mt-6 space-y-2">
                {[
                  "Single-entry stock management",
                  "Bulk import via CSV or spreadsheet",
                  "AI-generated vehicle descriptions",
                  "Photography management and ordering",
                  "Margin and days-on-site tracking",
                  "Archive and reactivation controls",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="border-l-2 border-border-default pl-4 font-sans font-light text-[14px] text-secondary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Link
                  href="/platform#stock-admin"
                  className="font-sans text-[11px] tracking-[0.14em] uppercase text-secondary hover:text-white transition-colors"
                >
                  LEARN MORE &rarr;
                </Link>
              </div>
            </div>

            {/* Card 03 */}
            <div className="bg-surface p-8 lg:p-10 flex flex-col">
              <span className="font-display font-light text-[72px] text-tertiary block leading-none">
                03
              </span>
              <h3 className="font-sans font-normal text-[20px] text-primary mt-4">
                Platform Sync
              </h3>
              <p className="font-sans font-light text-[15px] text-secondary mt-4 leading-[1.75]">
                Every platform UK buyers use — fed live from your admin. When
                you update a price at 6pm, it's live on Autotrader by 6:01pm.
                All enquiries from every platform arrive in one unified inbox.
              </p>
              <ul className="mt-6 space-y-2">
                {[
                  "Real-time feed to all connected platforms",
                  "Enquiry aggregation from all channels",
                  "Cost-per-lead reporting by platform",
                  "Automated lead response sequences",
                  "Performance analytics by platform and vehicle",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="border-l-2 border-border-default pl-4 font-sans font-light text-[14px] text-secondary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Link
                  href="/platform#sync"
                  className="font-sans text-[11px] tracking-[0.14em] uppercase text-secondary hover:text-white transition-colors"
                >
                  LEARN MORE &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — PLATFORM INTEGRATIONS */}
      <section className="py-16 lg:py-28 bg-root">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <SectionLabel>EVERY PLATFORM. ONE ADMIN.</SectionLabel>
          <h2 className="font-display font-light text-[38px] lg:text-[54px] mt-4 max-w-xl">
            Connected to every platform UK buyers use.
          </h2>
          <p className="font-sans font-light text-[16px] text-secondary mt-4 max-w-lg">
            Update your stock once. We push it everywhere. Automatically, in
            real time, formatted correctly for each platform's requirements.
          </p>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border-subtle border border-border-subtle">
            {[
              { name: "AUTOTRADER", desc: "UK's largest marketplace" },
              { name: "MOTORS.CO.UK", desc: "Millions of monthly buyers" },
              { name: "CARGURUS", desc: "Price analytics & demand data" },
              { name: "PISTONHEADS", desc: "Enthusiast & premium market" },
              { name: "AUTOVILLAGE", desc: "Independent dealer network" },
              { name: "EBAY MOTORS", desc: "Broadest reach audience" },
              { name: "FACEBOOK MARKETPLACE", desc: "Social commerce layer" },
              { name: "EXCHANGE & MART", desc: "Heritage platform, active buyers" },
            ].map((integration, idx) => (
              <div
                key={idx}
                className="bg-surface p-7 flex flex-col justify-between group cursor-default transition-colors"
              >
                <div>
                  <div className="font-sans font-medium text-[13px] text-primary tracking-[0.08em] uppercase group-hover:text-accent transition-colors">
                    {integration.name}
                  </div>
                  <div className="font-sans font-light text-[13px] text-secondary mt-2">
                    {integration.desc}
                  </div>
                </div>
                <div className="mt-4">
                  <div className="border border-border-default font-sans text-[10px] tracking-[0.14em] uppercase px-3 py-1 inline-block text-secondary group-hover:border-accent transition-colors">
                    Live sync
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — CASE STUDY PREVIEW */}
      <section className="py-16 lg:py-32">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <SectionLabel>CLIENT WORK</SectionLabel>
          <h2 className="font-display font-light text-[38px] lg:text-[54px] mt-4">
            Dealers that converted.
          </h2>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-px bg-border-subtle border border-border-subtle">
            {/* Case Study 1 */}
            <div className="bg-surface">
              <div className="aspect-[16/9] lg:aspect-[3/2] bg-elevated border-b border-border-subtle relative">
                {/* Optional: Add image here later */}
              </div>
              <div className="p-8">
                <SectionLabel prefix="— ">INDEPENDENT DEALER, DERBYSHIRE</SectionLabel>
                <h3 className="font-display font-light text-[32px] text-primary mt-2">
                  PINNACLE MOTORS
                </h3>
                <div className="flex flex-wrap gap-6 mt-4">
                  <div className="flex flex-col">
                    <span className="font-display text-[28px] text-primary">+340%</span>
                    <span className="font-sans font-light text-[11px] tracking-[0.14em] uppercase text-secondary">Organic traffic</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display text-[28px] text-primary">+47%</span>
                    <span className="font-sans font-light text-[11px] tracking-[0.14em] uppercase text-secondary">Enquiries</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display text-[28px] text-primary">6</span>
                    <span className="font-sans font-light text-[11px] tracking-[0.14em] uppercase text-secondary">Platforms synced</span>
                  </div>
                </div>
                <p className="font-sans font-light text-[14px] text-secondary mt-4 leading-[1.7]">
                  Pinnacle came to us with a seven-year-old WordPress site and a reliance on Autotrader alone. Twelve weeks later they had a bespoke Forecourt build syndicating live stock to six platforms.
                </p>
              </div>
            </div>

            {/* Case Study 2 */}
            <div className="bg-surface">
              <div className="aspect-[16/9] lg:aspect-[3/2] bg-elevated border-b border-border-subtle relative">
                 {/* Optional: Add image here later */}
              </div>
              <div className="p-8">
                <SectionLabel prefix="— ">MULTI-SITE GROUP, EAST MIDLANDS</SectionLabel>
                <h3 className="font-display font-light text-[32px] text-primary mt-2">
                  MERIDIAN AUTO GROUP
                </h3>
                <div className="flex flex-wrap gap-6 mt-4">
                  <div className="flex flex-col">
                    <span className="font-display text-[28px] text-primary">£4.2m</span>
                    <span className="font-sans font-light text-[11px] tracking-[0.14em] uppercase text-secondary">Annual stock managed</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display text-[28px] text-primary">8</span>
                    <span className="font-sans font-light text-[11px] tracking-[0.14em] uppercase text-secondary">Platforms active</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display text-[28px] text-primary">2.1s</span>
                    <span className="font-sans font-light text-[11px] tracking-[0.14em] uppercase text-secondary">Average page load</span>
                  </div>
                </div>
                <p className="font-sans font-light text-[14px] text-secondary mt-4 leading-[1.7]">
                  A twelve-site group managing stock across three locations. Forecourt's unified admin replaced four separate spreadsheet workflows and three separate platform logins.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 text-right">
            <Link
              href="/case-studies"
              className="font-sans font-normal text-[12px] tracking-[0.14em] uppercase text-secondary hover:text-white transition-colors"
            >
              VIEW ALL CASE STUDIES &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7 — WHY FORECOURT */}
      <section className="py-16 lg:py-32 bg-surface border-y border-border-subtle">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <SectionLabel>THE DIFFERENCE</SectionLabel>
          <h2 className="font-display font-light text-[38px] lg:text-[54px] mt-4">
            Not a template. Not a theme.<br className="hidden lg:block" />
            Built for your forecourt.
          </h2>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border-subtle border border-border-subtle">
            {[
              {
                title: "BUILT FOR DEALERS",
                desc: "Every layout, every filter, every vehicle detail page is designed around how UK buyers actually shop for cars. Not adapted from a generic template. Built from zero for this industry.",
              },
              {
                title: "NEXT.JS PERFORMANCE",
                desc: "Server-side rendered, edge-optimised, and built to score 95+ on Google's Core Web Vitals. Your site loads in under two seconds — on mobile, on 4G, in the middle of a forecourt.",
              },
              {
                title: "PLATFORM-NATIVE INTEGRATIONS",
                desc: "The marketplace connections aren't plugins or third-party bolt-ons. They're built into the architecture. Autotrader feed management, enquiry aggregation, and performance analytics are first-class features.",
              },
              {
                title: "AVORRIA-BACKED",
                desc: "Forecourt is built and maintained by Avorria — a UK digital agency with over a decade of web and platform development. You're not buying a product. You're gaining a technical team.",
              },
            ].map((col, idx) => (
              <div key={idx} className="bg-surface p-8">
                <div className="font-sans font-medium text-[13px] tracking-[0.14em] uppercase text-primary">
                  {col.title}
                </div>
                <p className="font-sans font-light text-[14px] text-secondary mt-3 leading-[1.75]">
                  {col.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 — PRICING PREVIEW */}
      <section className="py-16 lg:py-32">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <SectionLabel>TRANSPARENT PRICING</SectionLabel>
          <h2 className="font-display font-light text-[38px] lg:text-[54px] mt-4 leading-tight">
            One investment.<br />
            Every platform.
          </h2>
          <p className="font-sans font-light text-[16px] text-secondary mt-4">
            No hidden feeds. No per-platform charges. One monthly fee covers
            your website, your admin, and every platform integration.
          </p>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-px bg-border-subtle border border-border-subtle">
            {/* FOUNDATION */}
            <div className="bg-surface p-10 flex flex-col">
              <div className="font-sans text-[11px] tracking-[0.14em] text-tertiary uppercase mb-4 opacity-0 hidden lg:block">
                Placeholder
              </div>
              <div className="font-display italic font-light text-[52px] text-primary leading-none">
                £2,400
              </div>
              <div className="font-sans font-light text-[18px] text-secondary mt-2">
                + £195 / month
              </div>
              <div className="my-6 border-t border-border-subtle w-full" />
              <ul className="space-y-3 mt-auto">
                {[
                  "Bespoke dealer website",
                  "Up to 100 vehicle listings",
                  "3 platform feed integrations",
                  "Standard stock admin",
                  "Email support",
                ].map((feature, i) => (
                  <li
                    key={i}
                    className="font-sans font-light text-[14px] text-secondary"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* PROFESSIONAL */}
            <div className="bg-surface p-10 flex flex-col border border-accent relative z-10 lg:-mx-px shadow-2xl shadow-accent/5">
              <div className="font-sans text-[10px] tracking-[0.14em] text-accent uppercase mb-4">
                MOST POPULAR
              </div>
              <div className="font-display italic font-light text-[52px] text-primary leading-none">
                £3,800
              </div>
              <div className="font-sans font-light text-[18px] text-secondary mt-2">
                + £295 / month
              </div>
              <div className="my-6 border-t border-border-subtle w-full" />
              <ul className="space-y-3 mt-auto">
                {[
                  "Everything in Foundation",
                  "Unlimited vehicle listings",
                  "8 platform feed integrations",
                  "Full stock admin with AI descriptions",
                  "Enquiry aggregation inbox",
                  "Finance calculator",
                  "Priority support",
                ].map((feature, i) => (
                  <li
                    key={i}
                    className="font-sans font-light text-[14px] text-secondary"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* ENTERPRISE */}
            <div className="bg-surface p-10 flex flex-col">
              <div className="font-sans text-[11px] tracking-[0.14em] text-tertiary uppercase mb-4 opacity-0 hidden lg:block">
                Placeholder
              </div>
              <div className="font-display italic font-light text-[52px] text-primary leading-none">
                Custom
              </div>
              <div className="font-sans font-light text-[18px] text-secondary mt-2">
                Custom
              </div>
              <div className="my-6 border-t border-border-subtle w-full" />
              <ul className="space-y-3 mt-auto">
                {[
                  "Everything in Professional",
                  "All 12 platform integrations",
                  "Custom feature development",
                  "Dedicated account manager",
                  "SLA support agreement",
                  "Multi-site / multi-user",
                ].map((feature, i) => (
                  <li
                    key={i}
                    className="font-sans font-light text-[14px] text-secondary"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <Link
              href="/pricing"
              className="font-sans font-normal text-[11px] tracking-[0.14em] uppercase text-secondary hover:text-white transition-colors"
            >
              VIEW FULL PRICING &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 9 — CTA STRIP */}
      <CTAStrip />
    </>
  );
}
