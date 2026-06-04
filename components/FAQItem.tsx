'use client';

import { useState } from 'react';

export function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border-subtle">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-start py-5 text-left group focus:outline-none"
        aria-expanded={open}
      >
        <span className="font-sans font-normal text-[16px] text-primary group-hover:text-white transition-colors pr-8">
          {q}
        </span>
        <span
          className="font-sans text-[20px] text-secondary mt-0.5 flex-shrink-0 transition-transform duration-200 leading-none"
          style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
        >
          +
        </span>
      </button>
      {open && (
        <div className="pb-6">
          <p className="font-sans font-light text-[15px] text-secondary leading-[1.75] max-w-2xl">
            {a}
          </p>
        </div>
      )}
    </div>
  );
}
