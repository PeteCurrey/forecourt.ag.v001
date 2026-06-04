import type { Metadata } from 'next';
import SectionLabel from '@/components/SectionLabel';
import CTAStrip from '@/components/CTAStrip';
import DemoForm from '@/components/DemoForm';

export const metadata: Metadata = {
  title: 'Book a Demonstration — Forecourt',
  description: 'Book a 30-minute demonstration of the Forecourt platform. We\'ll audit your current online presence and build a proposal specific to your dealership.',
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-40 pb-20 lg:pt-48 lg:pb-28 border-b border-border-subtle">
        <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left column */}
            <div className="flex flex-col">
              <SectionLabel>GET IN TOUCH</SectionLabel>
              <h1 className="font-display font-light text-[38px] lg:text-[54px] leading-[1.05] mt-4">
                Book your<br />demonstration.
              </h1>
              <p className="font-sans font-light text-[16px] text-secondary mt-4 leading-[1.75] max-w-md">
                We'll spend 30 minutes walking you through the Forecourt platform, auditing your current site, and building a proposal specific to your dealership. No sales pressure. No obligation.
              </p>

              <div className="mt-12 space-y-6">
                {[
                  { label: 'EMAIL', value: 'hello@avorria.com' },
                  { label: 'RESPONSE TIME', value: 'Within 4 business hours' },
                  { label: 'ONBOARDING', value: 'Typically within 48 hours of sign-off' },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <div className="font-sans font-normal text-[11px] tracking-[0.14em] uppercase text-tertiary">{label}</div>
                    <div className="font-sans font-light text-[15px] text-secondary mt-1.5">{value}</div>
                  </div>
                ))}
              </div>

              {/* Divider quote */}
              <div className="mt-16 border-l-[3px] border-accent pl-8 hidden lg:block">
                <p className="font-display italic font-light text-[22px] text-primary leading-[1.35]">
                  "A £30,000 car deserves a £30,000 website."
                </p>
                <div className="font-sans text-[11px] tracking-[0.14em] uppercase text-tertiary mt-3">Forecourt by Avorria</div>
              </div>
            </div>

            {/* Right column: Form */}
            <div>
              <DemoForm />
            </div>
          </div>
        </div>
      </section>

      <CTAStrip />
    </>
  );
}
