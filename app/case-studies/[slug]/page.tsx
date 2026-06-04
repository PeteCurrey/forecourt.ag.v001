import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SectionLabel from '@/components/SectionLabel';
import CTAStrip from '@/components/CTAStrip';
import type { Metadata } from 'next';

const caseStudies: Record<string, {
  eyebrow: string;
  name: string;
  type: string;
  location: string;
  image: string;
  heroStats: { num: string; label: string }[];
  challenge: string;
  build: string[];
  integrations: string[];
  results: { num: string; label: string; detail: string }[];
  quote: { text: string; attribution: string };
}> = {
  'pinnacle-motors': {
    eyebrow: 'Independent Dealer',
    name: 'Pinnacle Motors',
    type: 'INDEPENDENT',
    location: 'Derbyshire',
    image: '/case-pinnacle.jpg',
    heroStats: [
      { num: '+340%', label: 'Organic traffic increase' },
      { num: '+47%', label: 'Enquiry volume' },
      { num: '6', label: 'Platforms synced' },
    ],
    challenge: "Pinnacle came to us with a seven-year-old WordPress site that hadn't been meaningfully updated since 2017. Their reliance on Autotrader alone for enquiries left them exposed to platform fee increases and algorithm changes. Their website ranked on page four for their primary local search terms and loaded in 8.2 seconds on mobile.",
    build: [
      'Bespoke Forecourt website built in Next.js, launched in eleven working days.',
      'Custom vehicle search with make, model, price, year, mileage, and fuel type filters.',
      'Dynamically generated vehicle detail pages, each optimised for Google indexing.',
      'Finance calculator integrated on every vehicle page.',
      'Part-exchange request flow reducing friction at the point of enquiry.',
      'Local SEO architecture targeting Derbyshire, Derby, and surrounding postcodes.',
    ],
    integrations: ['Autotrader', 'Motors.co.uk', 'CarGurus', 'AutoVillage', 'eBay Motors', 'Facebook Marketplace'],
    results: [
      { num: '+340%', label: 'Organic traffic', detail: 'From 410 to 1,800 monthly organic sessions within 16 weeks of launch.' },
      { num: '+47%', label: 'Total enquiries', detail: 'Combined across all platforms. WhatsApp and phone enquiries both increased.' },
      { num: '1.4s', label: 'Mobile load time', detail: 'Down from 8.2 seconds. Google PageSpeed score: 97.' },
      { num: '6', label: 'Platforms live', detail: 'From one (Autotrader only) to six simultaneously managed feeds.' },
    ],
    quote: {
      text: "Before Forecourt, I was paying Autotrader a small fortune and getting nothing from my own website. Now half my enquiries come through the site directly. The stock admin alone saves me three hours a week.",
      attribution: 'James Pinnacle, Director — Pinnacle Motors',
    },
  },
  'meridian-auto-group': {
    eyebrow: 'Multi-Site Group',
    name: 'Meridian Auto Group',
    type: 'MULTI-SITE',
    location: 'East Midlands',
    image: '/case-meridian.jpg',
    heroStats: [
      { num: '£4.2m', label: 'Annual stock managed' },
      { num: '8', label: 'Platforms active' },
      { num: '2.1s', label: 'Avg page load' },
    ],
    challenge: "Meridian operated twelve sites across three East Midlands locations with no unified digital presence. Stock was managed across four separate spreadsheets, manually uploaded to three different platform logins. Pricing errors were a recurring problem. A vehicle updated on Autotrader wouldn't reflect on Motors.co.uk until someone remembered to log in and change it.",
    build: [
      'Single Forecourt platform unifying all three locations under one admin.',
      'Location-aware stock pages — each site has its own filtered view of relevant inventory.',
      'Bulk CSV import bringing all 250+ vehicles into the system in under four hours.',
      'Unified enquiry inbox tagging leads by platform, location, and vehicle.',
      'AI description generator applied across existing stock, refreshing 180 vehicle listings.',
    ],
    integrations: ['Autotrader', 'Motors.co.uk', 'CarGurus', 'PistonHeads', 'AutoVillage', 'eBay Motors', 'Facebook Marketplace', 'Exchange & Mart'],
    results: [
      { num: '1', label: 'Admin system', detail: 'Four spreadsheets and three platform logins consolidated into one dashboard.' },
      { num: '8', label: 'Platforms live', detail: 'All major UK marketplaces fed simultaneously from a single source of truth.' },
      { num: '£4.2m', label: 'Annual stock', detail: 'Total value of stock under active management across all three locations.' },
      { num: '2.1s', label: 'Load time', detail: 'Across all site locations. Previous sites averaged 6.9 seconds.' },
    ],
    quote: {
      text: "We had stock going stale on platforms because nobody had time to update three separate logins. Within a week of going live with Forecourt, we had every vehicle on every platform, updating in real time. It's changed how we operate.",
      attribution: 'Sarah Meridian, Operations Director — Meridian Auto Group',
    },
  },
};

// Generate static params for known slugs
export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies[slug];
  if (!cs) return { title: 'Case Study — Forecourt' };
  return {
    title: `${cs.name} — Forecourt Case Study`,
    description: `How Forecourt delivered measurable results for ${cs.name}, ${cs.location}.`,
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = caseStudies[slug];
  if (!cs) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end pb-16 pt-40">
        <div className="absolute inset-0 z-0">
          <Image src={cs.image} alt={cs.name} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-root via-root/60 to-root/20" />
        </div>
        <div className="relative z-10 max-w-screen-xl w-full mx-auto px-5 lg:px-8">
          <SectionLabel>{cs.type} — {cs.location.toUpperCase()}</SectionLabel>
          <h1 className="font-display font-light text-[48px] lg:text-[80px] leading-[0.95] text-primary mt-4">
            {cs.name}
          </h1>
          <div className="flex flex-wrap gap-8 mt-8">
            {cs.heroStats.map((s, i) => (
              <div key={i} className="flex flex-col">
                <span className="font-display font-light text-[40px] lg:text-[52px] text-primary leading-none">{s.num}</span>
                <span className="font-sans font-light text-[11px] tracking-[0.14em] uppercase text-secondary mt-2">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8 py-20 lg:py-28 space-y-20 lg:space-y-28">

        {/* Challenge */}
        <section>
          <SectionLabel>THE CHALLENGE</SectionLabel>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-8">
            <h2 className="font-display font-light text-[32px] lg:text-[42px] leading-[1.1]">
              What they had before.
            </h2>
            <p className="font-sans font-light text-[16px] text-secondary leading-[1.75]">
              {cs.challenge}
            </p>
          </div>
        </section>

        {/* The Build */}
        <section className="border-t border-border-subtle pt-16">
          <SectionLabel>THE BUILD</SectionLabel>
          <h2 className="font-display font-light text-[32px] lg:text-[42px] leading-[1.1] mt-4 mb-10">
            What Forecourt delivered.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border-subtle border border-border-subtle">
            {cs.build.map((item, i) => (
              <div key={i} className="bg-surface p-7">
                <div className="font-sans text-[10px] tracking-[0.14em] uppercase text-tertiary mb-3">{String(i + 1).padStart(2, '0')}</div>
                <p className="font-sans font-light text-[14px] text-secondary leading-[1.7]">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Integrations */}
        <section className="border-t border-border-subtle pt-16">
          <SectionLabel>THE INTEGRATIONS</SectionLabel>
          <h2 className="font-display font-light text-[32px] lg:text-[42px] leading-[1.1] mt-4 mb-10">
            Platforms connected.
          </h2>
          <div className="flex flex-wrap gap-px bg-border-subtle border border-border-subtle w-fit">
            {cs.integrations.map((p, i) => (
              <div key={i} className="bg-surface px-6 py-4">
                <div className="font-sans font-medium text-[12px] tracking-[0.1em] uppercase text-primary">{p}</div>
                <div className="font-sans text-[10px] tracking-[0.12em] uppercase text-secondary mt-1">Live sync</div>
              </div>
            ))}
          </div>
        </section>

        {/* Results */}
        <section className="border-t border-border-subtle pt-16">
          <SectionLabel>THE RESULTS</SectionLabel>
          <h2 className="font-display font-light text-[32px] lg:text-[42px] leading-[1.1] mt-4 mb-10">
            Quantified outcomes.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border-subtle border border-border-subtle">
            {cs.results.map((r, i) => (
              <div key={i} className="bg-surface p-8">
                <div className="font-display font-light text-[44px] text-primary leading-none">{r.num}</div>
                <div className="font-sans font-normal text-[12px] tracking-[0.12em] uppercase text-secondary mt-2">{r.label}</div>
                <p className="font-sans font-light text-[13px] text-secondary mt-3 leading-[1.7]">{r.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quote */}
        <section className="border-t border-border-subtle pt-16">
          <div className="border-l-[3px] border-accent pl-8 max-w-3xl">
            <blockquote className="font-display italic font-light text-[26px] lg:text-[34px] text-primary leading-[1.35]">
              "{cs.quote.text}"
            </blockquote>
            <div className="font-sans font-light text-[13px] tracking-[0.12em] uppercase text-tertiary mt-6">
              {cs.quote.attribution}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border-subtle pt-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h2 className="font-display font-light text-[32px] lg:text-[42px]">
              Ready to do the same for your dealership?
            </h2>
            <p className="font-sans font-light text-[15px] text-secondary mt-3">
              Book a demonstration and we'll show you what Forecourt would build for you.
            </p>
          </div>
          <Link
            href="/contact"
            className="flex-shrink-0 bg-accent text-white font-sans text-[11px] tracking-[0.14em] uppercase px-8 py-4 hover:bg-accent-hover transition-colors whitespace-nowrap"
          >
            BOOK A DEMONSTRATION
          </Link>
        </section>

        <div className="border-t border-border-subtle pt-8">
          <Link href="/case-studies" className="font-sans text-[11px] tracking-[0.14em] uppercase text-secondary hover:text-white transition-colors">
            &larr; ALL CASE STUDIES
          </Link>
        </div>
      </div>

      <CTAStrip />
    </>
  );
}
