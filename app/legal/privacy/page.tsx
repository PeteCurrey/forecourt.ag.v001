import type { Metadata } from 'next';
import SectionLabel from '@/components/SectionLabel';

export const metadata: Metadata = {
  title: 'Privacy Policy — Forecourt',
  description: 'Forecourt privacy policy. How we collect, use, and protect your personal data.',
};

export default function PrivacyPage() {
  return (
    <div className="pt-40 pb-24">
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
        <SectionLabel>LEGAL</SectionLabel>
        <h1 className="font-display font-light text-[48px] lg:text-[60px] leading-[1.0] mt-4 mb-16">
          Privacy Policy
        </h1>
        <div className="max-w-2xl font-sans font-light text-[15px] text-secondary leading-[1.85] space-y-8 border-t border-border-subtle pt-12">
          <p className="font-sans text-[12px] tracking-[0.12em] uppercase text-tertiary">Last updated: June 2026</p>

          <div>
            <h2 className="font-sans font-normal text-[16px] text-primary mb-3">1. Who we are</h2>
            <p>Forecourt is a division of Avorria Limited, a company registered in England and Wales. We provide web design and platform management services to UK independent car dealers. References to "we", "us", or "Forecourt" in this policy refer to Avorria Limited.</p>
          </div>

          <div>
            <h2 className="font-sans font-normal text-[16px] text-primary mb-3">2. What data we collect</h2>
            <p>When you use our website or submit an enquiry, we may collect: your name, dealership name, email address, telephone number, current website URL, and any information you voluntarily provide in the message field. We also collect standard web analytics data including page views, session duration, and browser type via privacy-respecting analytics.</p>
          </div>

          <div>
            <h2 className="font-sans font-normal text-[16px] text-primary mb-3">3. How we use your data</h2>
            <p>We use your contact information solely to respond to your enquiry and, if you become a client, to manage your account. We do not sell your data to third parties. We do not use it for advertising purposes. We retain contact records for up to 24 months, after which they are securely deleted.</p>
          </div>

          <div>
            <h2 className="font-sans font-normal text-[16px] text-primary mb-3">4. Legal basis for processing</h2>
            <p>Our legal basis for processing your personal data is legitimate interest — specifically, responding to inbound enquiries from businesses seeking our services. Where we send follow-up communications, we rely on your consent, which you may withdraw at any time.</p>
          </div>

          <div>
            <h2 className="font-sans font-normal text-[16px] text-primary mb-3">5. Your rights</h2>
            <p>Under UK GDPR, you have the right to access, correct, or erase the personal data we hold about you. You may also object to processing or request that we restrict processing. To exercise any of these rights, contact us at hello@avorria.com. We will respond within 30 days.</p>
          </div>

          <div>
            <h2 className="font-sans font-normal text-[16px] text-primary mb-3">6. Contact</h2>
            <p>For data protection queries: hello@avorria.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
