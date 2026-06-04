'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SectionLabel from '@/components/SectionLabel';
import CTAStrip from '@/components/CTAStrip';

const allCaseStudies = [
  {
    slug: 'pinnacle-motors',
    type: 'INDEPENDENT',
    eyebrow: 'Independent Dealer, Derbyshire',
    name: 'PINNACLE MOTORS',
    stats: [{ num: '+340%', label: 'Organic traffic' }, { num: '+47%', label: 'Enquiries' }, { num: '6', label: 'Platforms synced' }],
    summary: 'A seven-year-old WordPress site replaced in twelve weeks. Now syndicating to six platforms with a bespoke Forecourt build.',
    image: '/case-pinnacle.jpg',
  },
  {
    slug: 'meridian-auto-group',
    type: 'MULTI-SITE',
    eyebrow: 'Multi-Site Group, East Midlands',
    name: 'MERIDIAN AUTO GROUP',
    stats: [{ num: '£4.2m', label: 'Annual stock managed' }, { num: '8', label: 'Platforms active' }, { num: '2.1s', label: 'Avg page load' }],
    summary: 'Twelve sites, three locations, one admin. Four spreadsheet workflows and three platform logins replaced with Forecourt.',
    image: '/case-meridian.jpg',
  },
  {
    slug: 'apex-prestige',
    type: 'SPECIALIST',
    eyebrow: 'Prestige Specialist, Surrey',
    name: 'APEX PRESTIGE CARS',
    stats: [{ num: '+210%', label: 'PistonHeads enquiries' }, { num: '4', label: 'Platforms synced' }, { num: '£85k', label: 'Avg stock value' }],
    summary: 'High-value prestige specialist needed a website that matched the quality of their stock. Bespoke Forecourt build with PistonHeads as the primary channel.',
    image: '/case-pinnacle.jpg',
  },
  {
    slug: 'northgate-motors',
    type: 'INDEPENDENT',
    eyebrow: 'Independent Dealer, Yorkshire',
    name: 'NORTHGATE MOTORS',
    stats: [{ num: '+180%', label: 'Organic sessions' }, { num: '5', label: 'Platforms synced' }, { num: '3.2wks', label: 'Avg stock turnover' }],
    summary: 'Family-run dealership with no digital presence beyond Autotrader. Now ranking page one for twelve local search terms.',
    image: '/case-meridian.jpg',
  },
  {
    slug: 'central-car-superstore',
    type: 'MULTI-SITE',
    eyebrow: 'Multi-Site Group, West Midlands',
    name: 'CENTRAL CAR SUPERSTORE',
    stats: [{ num: '3', label: 'Sites unified' }, { num: '250+', label: 'Vehicles live' }, { num: '£1.1m', label: 'Monthly stock value' }],
    summary: 'Three separate WordPress sites replaced with a single Forecourt platform, one admin, and shared stock management.',
    image: '/case-pinnacle.jpg',
  },
  {
    slug: 'jenson-classic',
    type: 'SPECIALIST',
    eyebrow: 'Classic & Sports Specialist, Oxfordshire',
    name: 'JENSON CLASSIC',
    stats: [{ num: '+390%', label: 'PistonHeads views' }, { num: '£120k', label: 'Avg vehicle price' }, { num: '2', label: 'Wks avg time to sale' }],
    summary: 'Classic and sports car dealer with a discerning clientele. Forecourt delivered an editorial-quality website with precise vehicle storytelling.',
    image: '/case-meridian.jpg',
  },
];

const filters = ['ALL', 'INDEPENDENT', 'MULTI-SITE', 'SPECIALIST'] as const;
type Filter = typeof filters[number];

export default function CaseStudiesPage() {
  const [active, setActive] = useState<Filter>('ALL');
  const filtered = active === 'ALL' ? allCaseStudies : allCaseStudies.filter(c => c.type === active);

  return (
    <>
      {/* Hero */}
      <section className="pt-48 pb-16 border-b border-border-subtle">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <SectionLabel>CASE STUDIES</SectionLabel>
          <h1 className="font-display font-light text-[52px] lg:text-[72px] leading-[0.95] mt-6">
            Dealers that converted.
          </h1>
          <p className="font-sans font-light text-[16px] text-secondary mt-6 max-w-xl leading-[1.75]">
            Real results from UK independent dealerships. Every number is tracked. Every outcome is verifiable.
          </p>
        </div>
      </section>

      {/* Filter row */}
      <div className="border-b border-border-subtle bg-surface sticky top-20 z-30">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <div className="flex gap-8 overflow-x-auto">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`font-sans text-[11px] tracking-[0.14em] uppercase py-4 border-b-2 transition-colors whitespace-nowrap focus:outline-none ${
                  active === f
                    ? 'border-accent text-white'
                    : 'border-transparent text-secondary hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border-subtle border border-border-subtle">
            {filtered.map((cs) => (
              <Link key={cs.slug} href={`/case-studies/${cs.slug}`} className="group bg-surface block">
                {/* Image */}
                <div className="aspect-[4/3] bg-elevated relative overflow-hidden">
                  <Image
                    src={cs.image}
                    alt={cs.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-root opacity-30" />
                  <div className="absolute bottom-4 left-4">
                    <div className="font-sans text-[10px] tracking-[0.14em] uppercase text-secondary bg-root bg-opacity-80 px-2 py-1 inline-block">
                      {cs.type}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="font-sans font-light text-[11px] tracking-[0.1em] text-secondary uppercase">
                    {cs.eyebrow}
                  </div>
                  <h2 className="font-display font-light text-[28px] text-primary mt-2">
                    {cs.name}
                  </h2>
                  <div className="flex flex-wrap gap-5 mt-4">
                    {cs.stats.map((s, i) => (
                      <div key={i} className="flex flex-col">
                        <span className="font-display text-[22px] text-primary">{s.num}</span>
                        <span className="font-sans font-light text-[10px] tracking-[0.12em] uppercase text-secondary">{s.label}</span>
                      </div>
                    ))}
                  </div>
                  <p className="font-sans font-light text-[14px] text-secondary mt-4 leading-[1.7]">
                    {cs.summary}
                  </p>
                  <div className="mt-6 font-sans text-[11px] tracking-[0.14em] uppercase text-secondary group-hover:text-white transition-colors">
                    VIEW CASE STUDY &rarr;
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTAStrip />
    </>
  );
}
