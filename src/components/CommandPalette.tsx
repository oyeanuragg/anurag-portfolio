import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ArrowUpRight, Copy, Compass, Layers, Cpu, Mail } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
}

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onCopyEmail,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const actions = useMemo<CommandAction[]>(() => {
    const jump = (hash: string) => {
      onClose();
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    };

    const items: CommandAction[] = [
      {
        id: 'nav-work',
        label: 'Jump to Selected Work',
        hint: 'Projects',
        icon: <Layers className="w-4 h-4 text-[#c8ff2e]" />,
        run: () => jump('#work'),
      },
      {
        id: 'nav-services',
        label: 'Jump to Services',
        hint: 'Full-Stack & UI/UX',
        icon: <Compass className="w-4 h-4 text-[#c8ff2e]" />,
        run: () => jump('#services'),
      },
      {
        id: 'nav-skills',
        label: 'Jump to Skills & Stack',
        hint: 'Frontend, Backend & DB, Design, Tools & AI',
        icon: <Cpu className="w-4 h-4 text-[#c8ff2e]" />,
        run: () => jump('#skills'),
      },
      {
        id: 'nav-contact',
        label: 'Jump to Contact',
        hint: 'Hire / Connect',
        icon: <Mail className="w-4 h-4 text-[#c8ff2e]" />,
        run: () => jump('#contact'),
      },
      {
        id: 'copy-email',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: <Copy className="w-4 h-4 text-sky-400" />,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      ...PROJECTS.map((proj) => ({
        id: `proj-${proj.id}`,
        label: `Open ${proj.title} (${proj.domainLabel})`,
        hint: 'External Site',
        icon: <ArrowUpRight className="w-4 h-4 text-emerald-400" />,
        run: () => {
          window.open(proj.url, '_blank', 'noopener,noreferrer');
          onClose();
        },
      })),
      {
        id: 'open-linkedin',
        label: 'Open LinkedIn (in/buildanurag)',
        hint: 'Social',
        icon: <ArrowUpRight className="w-4 h-4 text-sky-400" />,
        run: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-instagram',
        label: 'Open Instagram (@oye_anuragg)',
        hint: 'Social',
        icon: <ArrowUpRight className="w-4 h-4 text-pink-400" />,
        run: () => {
          window.open(PROFILE.instagram, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return items;
  }, [onClose, onCopyEmail]);

  const filtered = actions.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.hint.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4 bg-black/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#0e1118] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-[#c8ff2e]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, or section..."
                className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 cursor-pointer"
                aria-label="Close Command Menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs font-mono text-zinc-500">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.run}
                    className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl hover:bg-white/8 text-left transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-3 text-sm text-zinc-200">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500">{item.hint}</span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
