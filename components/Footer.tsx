import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-root border-t border-border-subtle pt-16 pb-8">
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Col 1: Brand */}
          <div className="flex flex-col">
            <div className="font-sans text-[13px] tracking-[0.1em] text-white uppercase">
              FORECOURT
            </div>
            <div className="font-sans font-light text-[11px] text-tertiary mt-1">
              by Avorria
            </div>
            <p className="font-sans font-light text-[13px] text-secondary mt-4 max-w-xs leading-[1.7]">
              Premium web design and platform management for UK independent car
              dealers.
            </p>
          </div>

          {/* Col 2: Platform */}
          <div className="flex flex-col">
            <div className="font-sans text-[11px] tracking-[0.14em] text-tertiary uppercase mb-4">
              Platform
            </div>
            <nav className="flex flex-col space-y-2">
              <Link
                href="/platform#website"
                className="font-sans font-light text-[14px] text-secondary hover:text-white transition-colors"
              >
                The Website
              </Link>
              <Link
                href="/platform#stock-admin"
                className="font-sans font-light text-[14px] text-secondary hover:text-white transition-colors"
              >
                Stock Admin
              </Link>
              <Link
                href="/platform#sync"
                className="font-sans font-light text-[14px] text-secondary hover:text-white transition-colors"
              >
                Platform Sync
              </Link>
              <Link
                href="/platform#integrations"
                className="font-sans font-light text-[14px] text-secondary hover:text-white transition-colors"
              >
                Integrations
              </Link>
              <Link
                href="/pricing"
                className="font-sans font-light text-[14px] text-secondary hover:text-white transition-colors"
              >
                Pricing
              </Link>
            </nav>
          </div>

          {/* Col 3: Company */}
          <div className="flex flex-col">
            <div className="font-sans text-[11px] tracking-[0.14em] text-tertiary uppercase mb-4">
              Company
            </div>
            <nav className="flex flex-col space-y-2">
              <Link
                href="#"
                className="font-sans font-light text-[14px] text-secondary hover:text-white transition-colors"
              >
                About Avorria
              </Link>
              <Link
                href="/case-studies"
                className="font-sans font-light text-[14px] text-secondary hover:text-white transition-colors"
              >
                Case Studies
              </Link>
              <Link
                href="#"
                className="font-sans font-light text-[14px] text-secondary hover:text-white transition-colors"
              >
                Resources
              </Link>
              <Link
                href="#"
                className="font-sans font-light text-[14px] text-secondary hover:text-white transition-colors"
              >
                Blog
              </Link>
              <Link
                href="/contact"
                className="font-sans font-light text-[14px] text-secondary hover:text-white transition-colors"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Col 4: Contact */}
          <div className="flex flex-col">
            <div className="font-sans text-[11px] tracking-[0.14em] text-tertiary uppercase mb-4">
              Get in Touch
            </div>
            <div className="flex flex-col font-sans font-light text-[14px] text-secondary leading-[1.7]">
              <span>hello@avorria.com</span>
              <span>avorria.com</span>
            </div>
            <Link
              href="/contact"
              className="mt-4 font-sans text-[11px] tracking-[0.14em] text-accent uppercase hover:text-accent-hover transition-colors inline-block w-fit"
            >
              Book a Demo &rarr;
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 border-t border-border-subtle pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-sans font-light text-[12px] text-tertiary">
            &copy; 2026 Forecourt. A division of Avorria Limited.
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/legal/privacy"
              className="font-sans font-light text-[12px] text-tertiary hover:text-secondary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/legal/terms"
              className="font-sans font-light text-[12px] text-tertiary hover:text-secondary transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
