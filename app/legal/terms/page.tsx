import type { Metadata } from 'next';
import SectionLabel from '@/components/SectionLabel';

export const metadata: Metadata = {
  title: 'Terms of Service — Forecourt',
  description: 'Forecourt terms of service. The legal agreement governing use of our platform and services.',
};

export default function TermsPage() {
  return (
    <div className="pt-40 pb-24">
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
        <SectionLabel>LEGAL</SectionLabel>
        <h1 className="font-display font-light text-[48px] lg:text-[60px] leading-[1.0] mt-4 mb-16">
          Terms of Service
        </h1>
        <div className="max-w-2xl font-sans font-light text-[15px] text-secondary leading-[1.85] space-y-8 border-t border-border-subtle pt-12">
          <p className="font-sans text-[12px] tracking-[0.12em] uppercase text-tertiary">Last updated: June 2026</p>

          <div>
            <h2 className="font-sans font-normal text-[16px] text-primary mb-3">1. The agreement</h2>
            <p>These terms govern your use of the Forecourt platform and services provided by Avorria Limited ("Avorria"). By engaging our services, you agree to these terms. If you do not agree, do not proceed with an engagement.</p>
          </div>

          <div>
            <h2 className="font-sans font-normal text-[16px] text-primary mb-3">2. Services</h2>
            <p>Avorria will provide the services as described in your individual service agreement, which will specify: the tier (Foundation, Professional, or Enterprise), the platform integrations included, the setup fee, and the monthly subscription amount. The service agreement takes precedence over these general terms where there is a conflict.</p>
          </div>

          <div>
            <h2 className="font-sans font-normal text-[16px] text-primary mb-3">3. Payment</h2>
            <p>The setup fee is payable prior to commencement of work. Monthly fees are invoiced in advance and due within 14 days of invoice. Failure to pay within 30 days may result in suspension of services. All fees are exclusive of VAT, which will be added at the prevailing rate.</p>
          </div>

          <div>
            <h2 className="font-sans font-normal text-[16px] text-primary mb-3">4. Cancellation</h2>
            <p>Services operate on a monthly rolling basis unless otherwise stated in your service agreement. You may cancel with 30 days written notice. No refund is payable for the current month's subscription upon cancellation. Setup fees are non-refundable once work has commenced.</p>
          </div>

          <div>
            <h2 className="font-sans font-normal text-[16px] text-primary mb-3">5. Intellectual property</h2>
            <p>Your content — vehicle data, photography, and dealership copy — remains your property at all times. The underlying platform codebase is proprietary to Avorria and is licensed to you during your active subscription. Upon cancellation, Avorria will provide a full export of your content within 14 days.</p>
          </div>

          <div>
            <h2 className="font-sans font-normal text-[16px] text-primary mb-3">6. Limitation of liability</h2>
            <p>Avorria's total liability under these terms shall not exceed the total fees paid in the three months preceding the claim. Avorria shall not be liable for indirect, consequential, or lost revenue claims.</p>
          </div>

          <div>
            <h2 className="font-sans font-normal text-[16px] text-primary mb-3">7. Governing law</h2>
            <p>These terms are governed by the laws of England and Wales. Any disputes shall be subject to the exclusive jurisdiction of the courts of England and Wales.</p>
          </div>

          <div>
            <h2 className="font-sans font-normal text-[16px] text-primary mb-3">8. Contact</h2>
            <p>For terms enquiries: hello@avorria.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
