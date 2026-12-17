import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu } from 'lucide-react';
import { SKILLS, SkillItem } from '../data/portfolioData';

type CategoryFilter = 'All' | SkillItem['category'];

const FILTERS: CategoryFilter[] = [
  'All',
  'Frontend & UI',
  'Backend & Database',
  'Design & Workflow',
  'Tools & AI Workflow',
];

const SHORT_CATEGORY_LABEL: Record<SkillItem['category'], string> = {
  'Frontend & UI': 'Frontend',
  'Backend & Database': 'Backend',
  'Design & Workflow': 'Design',
  'Tools & AI Workflow': 'Tools & AI',
};

export const SkillsMatrix: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');

  const visibleSkills =
    activeFilter === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeFilter);

  return (
    <section id="skills" className="py-20 sm:py-28 px-4 sm:px-6 relative border-t border-white/8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#c8ff2e]">
              <Cpu className="w-3.5 h-3.5" /> Technical Arsenal
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl tracking-tight text-white">
              Core Stack &amp; Craft
            </h2>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#c8ff2e] text-[#07080a] border-[#c8ff2e] font-semibold'
                      : 'bg-white/4 text-zinc-300 border-white/10 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleSkills.map((skill, idx) => (
            <motion.div
              key={`${activeFilter}-${skill.name}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: idx * 0.025 }}
              className={`rounded-2xl p-5 border transition-all duration-300 ${
                skill.featured
                  ? 'bg-gradient-to-br from-[#141923] to-[#0b0e14] border-[#c8ff2e]/30 hover:border-[#c8ff2e]'
                  : 'bg-[#0c0f16] border-white/10 hover:border-white/25'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider ${
                    skill.featured
                      ? 'bg-[#c8ff2e]/15 text-[#c8ff2e]'
                      : 'bg-white/6 text-zinc-400'
                  }`}
                >
                  {skill.level}
                </span>
                <span className="text-[11px] font-mono text-zinc-500">
                  {SHORT_CATEGORY_LABEL[skill.category]}
                </span>
              </div>

              <h3 className="mt-4 font-display font-bold text-xl text-white">
                {skill.name}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {skill.note}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
