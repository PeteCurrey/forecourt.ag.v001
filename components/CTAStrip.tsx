import Link from 'next/link';

export default function CTAStrip() {
  return (
    <section className="w-full bg-accent py-24">
      <div className="max-w-screen-xl mx-auto px-5 lg:px-8 text-center">
        <h2 className="font-display italic font-light text-[48px] lg:text-[64px] text-white leading-[1.0]">
          Your forecourt is open.<br />
          Is your website?
        </h2>
        <p className="font-sans font-light text-[16px] text-white opacity-80 mt-6 max-w-lg mx-auto">
          Book a 30-minute demonstration. We'll audit your current online presence and show you exactly what Forecourt would build for your dealership.
        </p>
        <Link
          href="/contact"
          className="mt-10 mx-auto block w-fit border-[1.5px] border-white bg-transparent text-white font-sans text-[11px] tracking-[0.14em] uppercase px-8 py-4 hover:bg-white hover:text-accent transition-colors duration-200"
        >
          Book a Demonstration
        </Link>
      </div>
    </section>
  );
}
