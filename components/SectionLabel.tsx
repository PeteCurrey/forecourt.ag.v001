import React from 'react';

export default function SectionLabel({ 
  children, 
  prefix = "— " 
}: { 
  children: React.ReactNode, 
  prefix?: string 
}) {
  return (
    <div className="font-sans text-[11px] font-normal tracking-[0.14em] uppercase text-secondary inline-block">
      {prefix}{children}
    </div>
  );
}
