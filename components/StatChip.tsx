import React from 'react';

export default function StatChip({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-elevated border border-border-default font-sans text-[11px] font-normal tracking-[0.14em] uppercase px-4 py-2.5 text-primary w-fit">
      {children}
    </div>
  );
}
