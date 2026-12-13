import React from 'react';

const ITEMS = [
  'FULL-STACK WEB DEVELOPMENT',
  'UI & UX DESIGNING',
  'NODE.JS BACKENDS',
  'TAILWIND CSS SYSTEMS',
  'HTML5 & CSS3 ARCHITECTURE',
  'INTERACTIVE PRODUCTS',
];

export const MarqueeStrip: React.FC = () => {
  return (
    <div className="relative border-y border-white/10 bg-[#0b0d12]/80 py-4 overflow-hidden select-none">
      <div className="animate-marquee flex items-center gap-8">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="font-mono text-xs sm:text-sm tracking-[0.18em] text-zinc-300">
              {item}
            </span>
            <span className="text-[#c8ff2e] text-sm">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};
