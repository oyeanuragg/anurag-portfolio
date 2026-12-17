import React, { useState, useEffect } from 'react';
import { Menu, X, Command, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommandPalette }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <div
        className={`mx-auto max-w-6xl rounded-2xl transition-all duration-300 pointer-events-auto border ${
          scrolled
            ? 'bg-[#0c0e13]/85 backdrop-blur-xl border-white/12 shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
            : 'bg-[#0c0e13]/50 backdrop-blur-md border-white/8'
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-5 h-15">
          {/* Monogram & Status */}
          <a
            href="#top"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Anurag Yadav Home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#c8ff2e] text-[#07080a] font-display font-extrabold text-sm tracking-tight transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105">
              {PROFILE.monogram}
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-xs sm:text-sm tracking-tight text-white">
                Anurag Yadav
              </span>
              <span className="mt-0.5 sm:mt-1 flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono text-zinc-400">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c8ff2e] opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#c8ff2e]" />
                </span>
                <span className="hidden xs:inline sm:inline">Open for projects</span>
                <span className="xs:hidden sm:hidden">Available</span>
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 rounded-xl text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/6 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10 bg-white/4 text-xs font-mono text-zinc-300 hover:text-white hover:border-[#c8ff2e]/40 hover:bg-white/8 transition-all cursor-pointer"
              title="Open Quick Command Menu (Ctrl+K)"
            >
              <Command className="w-3.5 h-3.5 text-[#c8ff2e]" />
              <span>Menu</span>
              <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-black/50 text-zinc-400 border border-white/10">
                ⌘K
              </kbd>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-4 py-2 rounded-xl bg-[#c8ff2e] text-[#07080a] text-xs sm:text-sm font-semibold hover:bg-[#d7ff62] transition-all shadow-[0_0_24px_rgba(200,255,46,0.25)] whitespace-nowrap"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-white/10 bg-white/5 text-zinc-200 hover:text-white cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-white/10 px-4 py-3 flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-200 hover:text-white hover:bg-white/6"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCommandPalette();
              }}
              className="mt-1 flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/5 text-xs font-mono text-zinc-300 border border-white/10"
            >
              <span className="flex items-center gap-2">
                <Command className="w-3.5 h-3.5 text-[#c8ff2e]" /> Quick Command Palette
              </span>
              <span>⌘K</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
