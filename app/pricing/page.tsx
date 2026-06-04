import type { Metadata } from 'next';
import SectionLabel from '@/components/SectionLabel';
import CTAStrip from '@/components/CTAStrip';
import Link from 'next/link';
import { FAQItem } from '@/components/FAQItem';

export const metadata: Metadata = {
  title: 'Pricing — Forecourt',
  description: 'Simple, transparent pricing for Forecourt dealer websites and platform management. No hidden fees. Monthly rolling contracts.',
};

const features = [
  { name: 'Bespoke dealer website', foundation: true, professional: true, enterprise: true },
  { name: 'Vehicle listings', foundation: 'Up to 100', professional: 'Unlimited', enterprise: 'Unlimited' },
  { name: 'Platform feed integrations', foundation: '3', professional: '8', enterprise: 'All 12' },
  { name: 'Stock admin dashboard', foundation: 'Standard', professional: 'Full', enterprise: 'Full' },
  { name: 'AI vehicle descriptions', foundation: false, professional: true, enterprise: true },
  { name: 'Enquiry aggregation inbox', foundation: false, professional: true, enterprise: true },
  { name: 'Finance calculator', foundation: false, professional: true, enterprise: true },
  { name: 'Part-exchange request flow', foundation: true, professional: true, enterprise: true },
  { name: 'Cost-per-lead reporting', foundation: false, professional: true, enterprise: true },
  { name: 'Custom feature development', foundation: false, professional: false, enterprise: true },
  { name: 'Dedicated account manager', foundation: false, professional: false, enterprise: true },
  { name: 'SLA support agreement', foundation: false, professional: false, enterprise: true },
  { name: 'Multi-site / multi-user', foundation: false, professional: false, enterprise: true },
  { name: 'Support', foundation: 'Email', professional: 'Priority', enterprise: 'Dedicated SLA' },
  { name: 'Core Web Vitals optimised', foundation: true, professional: true, enterprise: true },
  { name: 'Local SEO architecture', foundation: true, professional: true, enterprise: true },
  { name: 'SSL + CDN included', foundation: true, professional: true, enterprise: true },
  { name: 'Uptime SLA', foundation: '99%', professional: '99.9%', enterprise: '99.9%' },
];

const faqs = [
  {
    q: 'Is the website fully bespoke or template-based?',
    a: "Every Forecourt website is built from scratch to your dealership's brand. We do not use templates, themes, or page builders. Your website will look and behave differently from every other dealership online — because it was built specifically for you.",
  },
  {
    q: 'How long does onboarding take?',
    a: 'Most dealerships are live within 48 hours of sign-off. The process involves a brief discovery call, a design review, stock import, and platform connection. We handle the technical work; you review and approve.',
  },
  {
    q: 'Can I keep my existing domain?',
    a: 'Yes. We transfer your existing domain to point to your new Forecourt site. There is no disruption to your current traffic or email setup during the transition.',
  },
  {
    q: 'What happens if I want to add more platforms later?',
    a: 'Platform integrations can be added at any time. Moving from Foundation to Professional unlocks all eight integrations. Enterprise adds the full twelve. There is no technical barrier to adding platforms mid-contract.',
  },
  {
    q: 'Do I own the website if I cancel?',
    a: 'You retain ownership of all content — your vehicle data, photographs, and copy. The underlying codebase is licensed to you during your subscription. If you cancel, we provide a full export of your content in a portable format.',
  },
  {
    q: 'How does the AI description generator work?',
    a: 'When you add a vehicle, the AI analyses make, model, year, mileage, fuel type, transmission, and any additional spec you provide. It generates a compelling, accurate description in plain English — not keyword-stuffed copy. You review and edit before publishing.',
  },
  {
    q: 'Can you migrate my existing vehicle stock?',
    a: 'Yes. If you can export your current stock as a CSV or spreadsheet, we can import it directly into your Forecourt admin. Most dealer management systems support CSV export. We handle the field mapping.',
  },
  {
    q: 'Is there a contract length?',
    a: 'Monthly rolling on all plans. No minimum term, no cancellation penalty. We believe our platform should earn your business every month — not lock you in.',
  },
];

function CellValue({ val }: { val: string | boolean }) {
  if (val === true) return <span className="text-accent font-sans text-[16px]">&#10003;</span>;
  if (val === false) return <span className="text-tertiary font-sans text-[14px]">&#8212;</span>;
  return <span className="font-sans font-light text-[14px] text-secondary">{val}</span>;
}

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-48 pb-24 border-b border-border-subtle">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <SectionLabel>PRICING</SectionLabel>
          <h1 className="font-display font-light text-[52px] lg:text-[72px] leading-[0.95] mt-6">
            Simple, transparent pricing.
          </h1>
          <p className="font-sans font-light text-[16px] text-secondary mt-6 max-w-xl leading-[1.75]">
            No hidden platform fees. No per-enquiry charges. No surprises.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 lg:py-28">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-border-subtle border border-border-subtle">
            {/* FOUNDATION */}
            <div className="bg-surface p-10 flex flex-col">
              <div className="font-sans text-[11px] tracking-[0.14em] uppercase text-tertiary mb-6">FOUNDATION</div>
              <div className="font-display italic font-light text-[52px] text-primary leading-none">£2,400</div>
              <div className="font-sans font-light text-[16px] text-secondary mt-2">setup fee</div>
              <div className="font-sans font-light text-[20px] text-secondary mt-3">+ £195 <span className="text-[14px]">/ month</span></div>
              <div className="my-6 border-t border-border-subtle w-full" />
              <p className="font-sans font-light text-[13px] text-secondary leading-[1.7] mb-6">
                For single-site independent dealers starting their digital transformation.
              </p>
              <ul className="space-y-3 flex-1">
                {['Bespoke dealer website', 'Up to 100 vehicle listings', '3 platform feed integrations', 'Standard stock admin', 'Email support', 'Core Web Vitals optimised'].map((f, i) => (
                  <li key={i} className="font-sans font-light text-[14px] text-secondary flex gap-3 items-baseline">
                    <span className="text-border-strong flex-shrink-0 text-[10px]">&#9135;</span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Link href="/contact" className="block w-full text-center border border-border-default text-white font-sans text-[11px] tracking-[0.14em] uppercase py-3.5 hover:border-accent hover:text-accent transition-colors">
                  GET STARTED
                </Link>
              </div>
            </div>

            {/* PROFESSIONAL */}
            <div className="bg-surface p-10 flex flex-col border border-accent">
              <div className="font-sans text-[10px] tracking-[0.14em] text-accent uppercase mb-6">MOST POPULAR</div>
              <div className="font-display italic font-light text-[52px] text-primary leading-none">£3,800</div>
              <div className="font-sans font-light text-[16px] text-secondary mt-2">setup fee</div>
              <div className="font-sans font-light text-[20px] text-secondary mt-3">+ £295 <span className="text-[14px]">/ month</span></div>
              <div className="my-6 border-t border-border-subtle w-full" />
              <p className="font-sans font-light text-[13px] text-secondary leading-[1.7] mb-6">
                For established independents serious about digital performance across every major marketplace.
              </p>
              <ul className="space-y-3 flex-1">
                {[
                  'Everything in Foundation',
                  'Unlimited vehicle listings',
                  '8 platform feed integrations',
                  'Full stock admin with AI descriptions',
                  'Enquiry aggregation inbox',
                  'Finance calculator',
                  'Cost-per-lead reporting',
                  'Priority support',
                ].map((f, i) => (
                  <li key={i} className="font-sans font-light text-[14px] text-secondary flex gap-3 items-baseline">
                    <span className="text-accent flex-shrink-0 text-[10px]">&#9135;</span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Link href="/contact" className="block w-full text-center bg-accent text-white font-sans text-[11px] tracking-[0.14em] uppercase py-3.5 hover:bg-accent-hover transition-colors">
                  GET STARTED
                </Link>
              </div>
            </div>

            {/* ENTERPRISE */}
            <div className="bg-surface p-10 flex flex-col">
              <div className="font-sans text-[11px] tracking-[0.14em] uppercase text-tertiary mb-6">ENTERPRISE</div>
              <div className="font-display italic font-light text-[52px] text-primary leading-none">Custom</div>
              <div className="font-sans font-light text-[16px] text-secondary mt-2">setup fee</div>
              <div className="font-sans font-light text-[20px] text-secondary mt-3">Custom <span className="text-[14px]">/ month</span></div>
              <div className="my-6 border-t border-border-subtle w-full" />
              <p className="font-sans font-light text-[13px] text-secondary leading-[1.7] mb-6">
                For multi-site dealer groups and operators needing bespoke development and dedicated support.
              </p>
              <ul className="space-y-3 flex-1">
                {[
                  'Everything in Professional',
                  'All 12 platform integrations',
                  'Custom feature development',
                  'Dedicated account manager',
                  'SLA support agreement',
                  'Multi-site / multi-user',
                ].map((f, i) => (
                  <li key={i} className="font-sans font-light text-[14px] text-secondary flex gap-3 items-baseline">
                    <span className="text-border-strong flex-shrink-0 text-[10px]">&#9135;</span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Link href="/contact" className="block w-full text-center border border-border-default text-white font-sans text-[11px] tracking-[0.14em] uppercase py-3.5 hover:border-accent hover:text-accent transition-colors">
                  TALK TO US
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-12 lg:py-20 border-t border-border-subtle bg-surface">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <SectionLabel>FULL COMPARISON</SectionLabel>
          <h2 className="font-display font-light text-[36px] lg:text-[48px] mt-4 mb-12">
            Every feature, compared.
          </h2>
          <div className="border border-border-subtle overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-border-subtle">
                  <th className="font-sans font-normal text-[11px] tracking-[0.14em] uppercase text-tertiary text-left px-6 py-4 w-1/2">FEATURE</th>
                  <th className="font-sans font-normal text-[11px] tracking-[0.14em] uppercase text-secondary text-center px-4 py-4">FOUNDATION</th>
                  <th className="font-sans font-normal text-[11px] tracking-[0.14em] uppercase text-accent text-center px-4 py-4">PROFESSIONAL</th>
                  <th className="font-sans font-normal text-[11px] tracking-[0.14em] uppercase text-secondary text-center px-4 py-4">ENTERPRISE</th>
                </tr>
              </thead>
              <tbody>
                {features.map((row, i) => (
                  <tr key={i} className={`border-b border-border-subtle hover:bg-elevated transition-colors ${i % 2 === 0 ? 'bg-surface' : 'bg-root'}`}>
                    <td className="font-sans font-light text-[14px] text-secondary px-6 py-4">{row.name}</td>
                    <td className="text-center px-4 py-4"><CellValue val={row.foundation} /></td>
                    <td className="text-center px-4 py-4"><CellValue val={row.professional} /></td>
                    <td className="text-center px-4 py-4"><CellValue val={row.enterprise} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28 border-t border-border-subtle">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <SectionLabel>FREQUENTLY ASKED</SectionLabel>
          <h2 className="font-display font-light text-[36px] lg:text-[48px] mt-4 mb-12">
            Common questions.
          </h2>
          <div className="max-w-3xl border-t border-border-subtle">
            {faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      <CTAStrip />
    </>
  );
}
