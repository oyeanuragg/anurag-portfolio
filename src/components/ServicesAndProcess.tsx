import React from 'react';
import { motion } from 'motion/react';
import { Code2, Compass, Check, ArrowRight } from 'lucide-react';
import { SERVICES, PROCESS_STEPS } from '../data/portfolioData';

export const ServicesAndProcess: React.FC = () => {
  return (
    <section id="services" className="py-14 sm:py-24 lg:py-28 px-4 sm:px-6 relative border-t border-white/8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#c8ff2e]">
              <Compass className="w-3.5 h-3.5" /> Services
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl tracking-tight text-white">
              Two Disciplines. <br className="hidden sm:block" />
              One Cohesive Execution.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
            No handoff friction between designer and developer. I design the experience and engineer the full-stack product under one roof.
          </p>
        </div>

        {/* Dual Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service, index) => {
            const isCode = service.id === 'fullstack';
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="group relative rounded-3xl border border-white/12 bg-gradient-to-b from-[#11151f] to-[#0a0c11] p-6 sm:p-8 overflow-hidden hover:border-[#c8ff2e]/40 transition-all"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/6 border border-white/12 text-[#c8ff2e]">
                    {isCode ? <Code2 className="w-6 h-6" /> : <Compass className="w-6 h-6" />}
                  </div>
                  <span className="px-3 py-1 rounded-full border border-white/12 bg-white/5 font-mono text-xs text-zinc-300">
                    {service.highlightMetric}
                  </span>
                </div>

                <span className="font-mono text-xs text-zinc-500">SERVICE {service.number}</span>
                <h3 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#c8ff2e]">{service.tagline}</p>
                <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5 pt-6 border-t border-white/10">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-zinc-200">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#c8ff2e]/15 text-[#c8ff2e]">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#c8ff2e] transition-colors"
                  >
                    <span>Discuss {service.title.split(' ')[0]} Project</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 4-Step Studio Process */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-[#0c0f16]/80 p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
              How Every Build Moves
            </span>
            <span className="font-mono text-xs text-[#c8ff2e]">01 → 04</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white/[0.03] border border-white/8 p-4 hover:border-white/20 transition-colors"
              >
                <span className="font-mono text-xs text-[#c8ff2e]">{item.step}</span>
                <h4 className="mt-1.5 font-display font-bold text-lg text-white">{item.title}</h4>
                <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
