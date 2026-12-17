import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDownRight,
  Check,
  Copy,
  Layers,
  Terminal,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export const Hero: React.FC<HeroProps> = ({ onCopyEmail, emailCopied }) => {
  const [lens, setLens] = useState<'design' | 'engineering'>('design');
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 10).toFixed(2)),
      rotateY: Number((x * 10).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <section
      id="top"
      className="relative pt-24 pb-14 sm:pt-36 sm:pb-24 px-4 sm:px-6 overflow-hidden"
    >
      {/* Ambient Radial Accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[#c8ff2e]/10 blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 -right-32 w-[420px] h-[420px] rounded-full bg-sky-400/10 blur-[140px]"
      />

      <div className="mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline + CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/12 bg-white/4 backdrop-blur-md text-xs font-mono text-zinc-300 mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#c8ff2e]" />
              <span>{PROFILE.role}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[2.75rem] sm:text-6xl xl:text-[4.6rem] text-white"
            >
              ANURAG
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f4f4f0] via-[#c8ff2e] to-[#7ef9d6]">
                YADAV.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 text-xl sm:text-2xl font-medium text-zinc-100 leading-snug max-w-2xl"
            >
              {PROFILE.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl"
            >
              {PROFILE.subBio}
            </motion.p>

            {/* Primary CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5"
            >
              <a
                href="#work"
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#c8ff2e] text-[#07080a] font-semibold text-sm sm:text-base hover:bg-[#d7ff62] transition-all shadow-[0_0_32px_rgba(200,255,46,0.28)]"
              >
                <span>Explore Live Work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center justify-center gap-2.5 px-4 sm:px-5 py-3.5 rounded-2xl border border-white/14 bg-white/5 hover:bg-white/10 hover:border-white/25 text-xs sm:text-sm font-mono text-zinc-200 transition-all cursor-pointer min-w-0"
              >
                {emailCopied ? (
                  <>
                    <Check className="w-4 h-4 text-[#c8ff2e] shrink-0" />
                    <span className="text-[#c8ff2e] truncate">Copied {PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-zinc-400 shrink-0" />
                    <span className="truncate">{PROFILE.email}</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* Quick Proof Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="mt-8 sm:mt-10 pt-6 sm:pt-7 border-t border-white/10 grid grid-cols-3 gap-2.5 sm:gap-4 max-w-lg"
            >
              <div>
                <div className="font-display text-xl sm:text-2xl font-bold text-white">03</div>
                <div className="text-[11px] sm:text-xs text-zinc-400 mt-0.5">Live Shipped Apps</div>
              </div>
              <div>
                <div className="font-display text-xl sm:text-2xl font-bold text-[#c8ff2e] whitespace-nowrap">UI + Dev</div>
                <div className="text-[11px] sm:text-xs text-zinc-400 mt-0.5">Dual-Discipline</div>
              </div>
              <div>
                <div className="font-display text-xl sm:text-2xl font-bold text-white">100%</div>
                <div className="text-[11px] sm:text-xs text-zinc-400 mt-0.5">Custom Crafted</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Dual-Lens Studio Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: 'transform 0.18s ease-out',
              }}
              className="relative rounded-3xl border border-white/14 bg-gradient-to-b from-[#131720]/95 to-[#0b0d12]/95 p-5 sm:p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl"
            >
              {/* Card Top Bar + Interactive Lens Toggle */}
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 text-[11px] font-mono text-zinc-400">
                    anurag.studio
                  </span>
                </div>

                {/* Switcher */}
                <div className="inline-flex p-1 rounded-xl bg-black/50 border border-white/10">
                  <button
                    type="button"
                    onClick={() => setLens('design')}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all cursor-pointer ${
                      lens === 'design'
                        ? 'bg-[#c8ff2e] text-[#07080a] font-semibold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Layers className="w-3 h-3" />
                    UI/UX
                  </button>
                  <button
                    type="button"
                    onClick={() => setLens('engineering')}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all cursor-pointer ${
                      lens === 'engineering'
                        ? 'bg-sky-400 text-[#07080a] font-semibold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Terminal className="w-3 h-3" />
                    Code
                  </button>
                </div>
              </div>

              {/* Dynamic Lens Content */}
              {lens === 'design' ? (
                <div className="mt-5 space-y-4">
                  <div className="rounded-2xl bg-dot-matrix border border-white/10 p-4 relative overflow-hidden">
                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-3">
                      <span>DESIGN_SYSTEM // v2.6</span>
                      <span className="text-[#c8ff2e]">TAILWIND + CSS3</span>
                    </div>

                    {/* Visual Token Chips */}
                    <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                      <div className="rounded-xl bg-[#c8ff2e] p-2.5 sm:p-3 text-[#07080a]">
                        <div className="text-[9px] sm:text-[10px] font-mono uppercase opacity-75">Accent</div>
                        <div className="font-display font-bold text-xs sm:text-sm mt-1">#C8FF2E</div>
                      </div>
                      <div className="rounded-xl bg-[#181c26] border border-white/10 p-2.5 sm:p-3">
                        <div className="text-[9px] sm:text-[10px] font-mono text-zinc-400 uppercase">Type</div>
                        <div className="font-display font-bold text-xs sm:text-sm text-white mt-1">Syne</div>
                      </div>
                      <div className="rounded-xl bg-[#181c26] border border-white/10 p-2.5 sm:p-3">
                        <div className="text-[9px] sm:text-[10px] font-mono text-zinc-400 uppercase">Grid</div>
                        <div className="font-display font-bold text-xs sm:text-sm text-sky-300 mt-1">Fluid</div>
                      </div>
                    </div>

                    {/* Mini UX Flow Bar */}
                    <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-black/45 border border-white/8 px-3 py-2.5">
                      <span className="text-xs text-zinc-300 font-medium">
                        Wireframe → Prototype → Ship
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[#c8ff2e]/15 text-[#c8ff2e] font-mono text-[10px]">
                        Responsive
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-1 text-xs text-zinc-400">
                    <span>Click &ldquo;Code&rdquo; above to inspect the stack</span>
                    <a
                      href="#work"
                      className="inline-flex items-center gap-1 text-[#c8ff2e] hover:underline font-mono"
                    >
                      3 Live Sites <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="mt-5 space-y-4">
                  <div className="rounded-2xl bg-[#07090d] border border-sky-400/20 p-3.5 sm:p-4 font-mono text-[11px] sm:text-xs leading-relaxed text-zinc-300 overflow-x-auto">
                    <div className="text-zinc-500 mb-2">// developer.profile.ts</div>
                    <div>
                      <span className="text-sky-400">const</span>{' '}
                      <span className="text-[#c8ff2e]">anurag</span> = {'{'}
                    </div>
                    <div className="pl-4">
                      role: <span className="text-amber-300">&quot;Full-Stack &amp; UI/UX&quot;</span>,
                    </div>
                    <div className="pl-4">
                      coreStack: [
                      <span className="text-emerald-300">&quot;HTML&quot;</span>,{' '}
                      <span className="text-emerald-300">&quot;CSS&quot;</span>,{' '}
                      <span className="text-emerald-300">&quot;Tailwind&quot;</span>,{' '}
                      <span className="text-emerald-300">&quot;Node.js&quot;</span>],
                    </div>
                    <div className="pl-4">
                      shipped: [
                      <span className="text-sky-300">&quot;evhu.me&quot;</span>,{' '}
                      <span className="text-sky-300">&quot;electrocart&quot;</span>,{' '}
                      <span className="text-sky-300">&quot;edukit&quot;</span>],
                    </div>
                    <div className="pl-4">
                      available: <span className="text-[#c8ff2e]">true</span>,
                    </div>
                    <div>{'}'};</div>
                  </div>

                  <div className="flex items-center justify-between px-1 text-xs text-zinc-400">
                    <span>Clean APIs + Semantic Frontend</span>
                    <a
                      href="#skills"
                      className="inline-flex items-center gap-1 text-sky-400 hover:underline font-mono"
                    >
                      Full Stack <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
