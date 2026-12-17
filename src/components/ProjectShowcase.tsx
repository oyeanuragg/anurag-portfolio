import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Layers,
  MapPin,
  ShoppingBag,
  Sparkles,
  X,
  CheckCircle2,
  Globe,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

const ProjectMiniUI: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (project.previewType === 'evhub') {
    return (
      <div className="relative h-52 w-full rounded-2xl bg-[#091214] border border-teal-400/20 p-4 overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono">
          <span className="px-2.5 py-1 rounded-full bg-teal-400/15 text-teal-300 border border-teal-400/25 flex items-center gap-1.5 whitespace-nowrap">
            <MapPin className="w-3 h-3 shrink-0" /> Fast Chargers Near You
          </span>
          <span className="text-zinc-400 shrink-0">evhu.me</span>
        </div>

        {/* Stylized Route & Station Nodes */}
        <div className="relative my-2 flex items-center justify-between px-3 py-4 rounded-xl bg-black/40 border border-white/8">
          <div className="flex flex-col items-center gap-1 z-10">
            <span className="h-3 w-3 rounded-full bg-teal-400 shadow-[0_0_12px_#2dd4bf]" />
            <span className="text-[10px] font-mono text-zinc-300">Origin</span>
          </div>
          <div className="flex-1 mx-2 h-[2px] bg-gradient-to-r from-teal-400 via-[#c8ff2e] to-teal-300 relative">
            <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-[#0c1a1d] border border-teal-400/30 text-[8.5px] sm:text-[9px] font-mono text-teal-300 whitespace-nowrap">
              120kW DC • Verified
            </span>
          </div>
          <div className="flex flex-col items-center gap-1 z-10">
            <span className="h-3 w-3 rounded-full bg-[#c8ff2e] shadow-[0_0_12px_#c8ff2e]" />
            <span className="text-[10px] font-mono text-zinc-300">Hub #04</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-zinc-400">
          <span>Route Planner &amp; Live Discovery</span>
          <span className="text-teal-300 font-mono">98% Uptime</span>
        </div>
      </div>
    );
  }

  if (project.previewType === 'electrocart') {
    return (
      <div className="relative h-52 w-full rounded-2xl bg-[#0a101d] border border-sky-400/20 p-4 overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="px-2.5 py-1 rounded-full bg-sky-400/15 text-sky-300 border border-sky-400/25 flex items-center gap-1.5">
            <ShoppingBag className="w-3 h-3" /> Electronics Storefront
          </span>
          <span className="text-zinc-400">Vercel</span>
        </div>

        {/* Mini Storefront Cards */}
        <div className="grid grid-cols-2 gap-2.5 my-2">
          <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
            <div className="text-[10px] font-mono text-sky-300">5G &amp; Laptops</div>
            <div className="text-xs font-semibold text-white mt-0.5">Smart Catalog</div>
            <div className="mt-2 h-1.5 w-14 rounded-full bg-sky-400/40" />
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
            <div className="text-[10px] font-mono text-[#c8ff2e]">AI Assistant</div>
            <div className="text-xs font-semibold text-white mt-0.5">Instant Checkout</div>
            <div className="mt-2 h-1.5 w-16 rounded-full bg-[#c8ff2e]/40" />
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-zinc-400">
          <span>Wishlist • Cart • Order Tracking</span>
          <span className="text-sky-300 font-mono">Full-Stack</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-52 w-full rounded-2xl bg-[#11130b] border border-[#c8ff2e]/25 p-4 overflow-hidden flex flex-col justify-between">
      <div className="flex items-center justify-between text-[11px] font-mono">
        <span className="px-2.5 py-1 rounded-full bg-[#c8ff2e]/15 text-[#c8ff2e] border border-[#c8ff2e]/30 flex items-center gap-1.5">
          <Sparkles className="w-3 h-3" /> EduKit AI Studio
        </span>
        <span className="text-zinc-400">ai.studio</span>
      </div>

      {/* Mini Studio Prompt + Output Blocks */}
      <div className="rounded-xl bg-black/45 border border-white/10 p-3 space-y-2 my-2">
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
          <span>WORKFLOW // LEARNING KIT</span>
          <span className="text-[#c8ff2e]">ACTIVE</span>
        </div>
        <div className="h-2 w-4/5 rounded-full bg-white/15" />
        <div className="h-2 w-3/5 rounded-full bg-[#c8ff2e]/45" />
      </div>

      <div className="flex items-center justify-between text-[11px] text-zinc-400">
        <span>Smart Study &amp; Creator Workspace</span>
        <span className="text-[#c8ff2e] font-mono">AI UI/UX</span>
      </div>
    </div>
  );
};

export const ProjectShowcase: React.FC = () => {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section id="work" className="py-14 sm:py-24 lg:py-28 px-4 sm:px-6 relative">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#c8ff2e]">
              <Layers className="w-3.5 h-3.5" /> Selected Work
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl tracking-tight text-white">
              Shipped Products &amp; <br className="hidden sm:block" />
              Live Web Experiences
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
            Real-world builds crafted with sharp UI/UX direction and dependable full-stack logic. Click any build to launch it live or inspect its architecture.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group relative rounded-3xl border border-white/12 bg-[#0d1017]/90 p-5 flex flex-col justify-between hover:border-white/25 transition-all duration-300 hover:-translate-y-1 shadow-[0_16px_50px_rgba(0,0,0,0.4)]"
            >
              <div>
                {/* Top Meta */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-zinc-400">
                    {project.number} / {project.category}
                  </span>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/6 hover:bg-[#c8ff2e] text-zinc-200 hover:text-[#07080a] text-[11px] font-mono transition-colors"
                  >
                    <Globe className="w-3 h-3" />
                    Live
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>

                {/* Custom Interactive Visual Mockup */}
                <ProjectMiniUI project={project} />

                {/* Title & Summary */}
                <div className="mt-5">
                  <h3 className="font-display font-bold text-2xl text-white group-hover:text-[#c8ff2e] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-zinc-400 mt-1">{project.subtitle}</p>
                  <p className="mt-3 text-sm text-zinc-300 leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* Stack Tags + Actions */}
              <div className="mt-6 pt-4 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/8 text-[11px] font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#07080a] hover:bg-[#c8ff2e] text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <span className="truncate">Visit {project.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="px-3.5 py-2.5 rounded-xl border border-white/14 bg-white/5 hover:bg-white/12 text-xs font-mono text-zinc-200 transition-colors cursor-pointer"
                  >
                    Details
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal (Portaled to body to escape main stacking context) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                onClick={() => setSelected(null)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  transition={{ duration: 0.22 }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/15 bg-[#0e1118] p-6 sm:p-8 shadow-2xl relative"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/8 hover:bg-white/15 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
                    aria-label="Close details"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <span className="font-mono text-xs text-[#c8ff2e]">
                    {selected.number} • {selected.category}
                  </span>
                  <h3 className="mt-2 font-display font-bold text-3xl text-white">
                    {selected.title}
                  </h3>
                  <p className="text-sm font-mono text-zinc-400 mt-1">{selected.role}</p>

                  <p className="mt-5 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {selected.summary}
                  </p>

                  <div className="mt-6">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-3">
                      Key Highlights
                    </h4>
                    <ul className="space-y-2.5">
                      {selected.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                          <CheckCircle2 className="w-4 h-4 text-[#c8ff2e] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {selected.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg bg-white/6 border border-white/10 text-xs font-mono text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
                    <span className="font-mono text-xs text-zinc-400">{selected.url}</span>
                    <a
                      href={selected.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#c8ff2e] text-[#07080a] font-semibold text-sm hover:bg-[#d7ff62] transition-colors"
                    >
                      <span>Open Live Project</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};
