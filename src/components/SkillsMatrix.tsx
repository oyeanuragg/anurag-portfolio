import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, ChevronDown, ChevronUp } from 'lucide-react';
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

const INITIAL_ALL_COUNT = 4;

export const SkillsMatrix: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');
  const [showAll, setShowAll] = useState(false);

  const filteredSkills =
    activeFilter === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeFilter);

  const isCollapsedAll = activeFilter === 'All' && !showAll;
  const visibleSkills = isCollapsedAll
    ? filteredSkills.slice(0, INITIAL_ALL_COUNT)
    : filteredSkills;

  const handleFilterChange = (filter: CategoryFilter) => {
    setActiveFilter(filter);
    if (filter !== 'All') {
      setShowAll(false);
    }
  };

  return (
    <section id="skills" className="py-14 sm:py-24 lg:py-28 px-4 sm:px-6 relative border-t border-white/8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#c8ff2e]">
                <Cpu className="w-3.5 h-3.5" /> Technical Arsenal
              </span>
              <h2 className="mt-2.5 sm:mt-3 font-display font-bold text-3xl sm:text-5xl tracking-tight text-white">
                Core Stack &amp; Craft
              </h2>
            </div>

            {activeFilter === 'All' && (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="lg:hidden shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#c8ff2e]/35 bg-[#c8ff2e]/10 text-[11px] font-mono text-[#c8ff2e] cursor-pointer"
              >
                <span>{showAll ? 'Show Less' : `See All (${SKILLS.length})`}</span>
                {showAll ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => handleFilterChange(filter)}
                  className={`px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-mono transition-all cursor-pointer border ${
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

        {/* Bento Grid (2 cols on compact mobile when showing skills, 4 cols on desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {visibleSkills.map((skill, idx) => (
            <motion.div
              key={`${activeFilter}-${skill.name}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: idx * 0.02 }}
              className={`rounded-2xl p-3.5 sm:p-5 border transition-all duration-300 flex flex-col justify-between ${
                skill.featured
                  ? 'bg-gradient-to-br from-[#141923] to-[#0b0e14] border-[#c8ff2e]/30 hover:border-[#c8ff2e]'
                  : 'bg-[#0c0f16] border-white/10 hover:border-white/25'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[9px] sm:text-[10px] font-mono uppercase tracking-wider ${
                      skill.featured
                        ? 'bg-[#c8ff2e]/15 text-[#c8ff2e]'
                        : 'bg-white/6 text-zinc-400'
                    }`}
                  >
                    {skill.level}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-mono text-zinc-500">
                    {SHORT_CATEGORY_LABEL[skill.category]}
                  </span>
                </div>

                <h3 className="mt-3 sm:mt-4 font-display font-bold text-base sm:text-xl text-white leading-snug">
                  {skill.name}
                </h3>
                <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-sm text-zinc-400 leading-relaxed line-clamp-3">
                  {skill.note}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* See All / Show Less Action Row */}
        {activeFilter === 'All' && (
          <div className="mt-6 sm:mt-8 flex items-center justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl border border-white/14 bg-white/5 hover:bg-white/10 hover:border-[#c8ff2e]/50 text-xs sm:text-sm font-mono text-zinc-200 hover:text-[#c8ff2e] transition-all cursor-pointer"
            >
              <span>
                {showAll
                  ? 'Show Less'
                  : `See All ${SKILLS.length} Skills & Tools`}
              </span>
              {showAll ? (
                <ChevronUp className="w-4 h-4 text-[#c8ff2e]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#c8ff2e]" />
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
