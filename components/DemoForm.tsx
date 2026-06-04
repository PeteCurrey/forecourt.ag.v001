'use client';

import { useState, FormEvent } from 'react';

export default function DemoForm() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1400));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border border-border-default bg-surface p-10 flex flex-col items-start justify-center min-h-[400px]">
        <div className="font-sans text-[11px] tracking-[0.14em] uppercase text-accent mb-4">RECEIVED</div>
        <h3 className="font-display font-light text-[32px] text-primary leading-[1.1]">
          Thank you. We'll be in touch within 4 hours.
        </h3>
        <p className="font-sans font-light text-[15px] text-secondary mt-4 leading-[1.7]">
          A member of the Forecourt team will review your details and reach out to arrange your demonstration. We typically respond within one business hour.
        </p>
      </div>
    );
  }

  const inputClass =
    'w-full bg-surface border border-border-default px-4 py-3.5 font-sans font-light text-[15px] text-primary outline-none focus:border-accent transition-colors duration-150 placeholder:text-tertiary';
  const labelClass = 'block font-sans font-normal text-[11px] tracking-[0.14em] uppercase text-secondary mb-2';

  return (
    <form onSubmit={handleSubmit} className="space-y-5" aria-label="Book a demonstration">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={labelClass}>Your Name</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="James Pinnacle"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="dealership" className={labelClass}>Dealership Name</label>
          <input
            id="dealership"
            name="dealership"
            type="text"
            required
            placeholder="Pinnacle Motors Ltd"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="telephone" className={labelClass}>Telephone</label>
          <input
            id="telephone"
            name="telephone"
            type="tel"
            required
            placeholder="07700 900000"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="james@pinnaclemotors.co.uk"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="website" className={labelClass}>Current Website</label>
        <input
          id="website"
          name="website"
          type="url"
          placeholder="https://pinnaclemotors.co.uk"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="platforms" className={labelClass}>Your Platforms</label>
        <input
          id="platforms"
          name="platforms"
          type="text"
          placeholder="Autotrader, Motors.co.uk..."
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>Tell Us About Your Dealership</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Stock size, location, any specific challenges or goals..."
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`w-full bg-accent text-white font-sans text-[11px] tracking-[0.14em] uppercase py-4 hover:bg-accent-hover transition-colors duration-200 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
        aria-label="Request demonstration"
      >
        {loading ? 'SENDING...' : 'REQUEST DEMONSTRATION'}
      </button>
    </form>
  );
}
