import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Check } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeStrip } from './components/MarqueeStrip';
import { ProjectShowcase } from './components/ProjectShowcase';
import { ServicesAndProcess } from './components/ServicesAndProcess';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ContactSection } from './components/ContactSection';
import { CommandPalette } from './components/CommandPalette';
import { PROFILE } from './data/portfolioData';

export function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [showScrollTop, setShowScrollTop] = useState(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((current) => (current === msg ? null : current));
    }, 2600);
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setEmailCopied(true);
    showToast(`Copied ${PROFILE.email} to clipboard`);
    setTimeout(() => setEmailCopied(false), 2200);
  }, [showToast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
      }
    };

    const onScroll = () => setShowScrollTop(window.scrollY > 450);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div
      onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}
      className="min-h-screen bg-[#07080a] text-[#f4f4f0] relative bg-architectural-grid overflow-x-hidden"
    >
      {/* Interactive Cursor Spotlight */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(540px circle at ${mousePos.x}px ${mousePos.y}px, rgba(200, 255, 46, 0.06), transparent 65%)`,
        }}
      />

      <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />

      <main className="relative z-10">
        <Hero onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />
        <MarqueeStrip />
        <ProjectShowcase />
        <ServicesAndProcess />
        <SkillsMatrix />
        <ContactSection
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
          onNotify={showToast}
        />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#050608] py-8 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#c8ff2e] text-[#07080a] font-display font-extrabold text-xs">
              {PROFILE.monogram}
            </span>
            <span>
              &copy; {new Date().getFullYear()} <strong className="text-white">{PROFILE.name}</strong>. Built with precision &amp; curiosity.
            </span>
          </div>

          <div className="flex items-center gap-5 font-mono">
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-[#c8ff2e] transition-colors"
            >
              Email
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-400 transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>

      {/* Scroll To Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#131722] border border-white/15 hover:border-[#c8ff2e] text-white hover:text-[#c8ff2e] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-[#131722]/95 border border-[#c8ff2e]/40 text-xs font-mono text-white shadow-xl flex items-center gap-2 backdrop-blur-md"
          >
            <Check className="w-3.5 h-3.5 text-[#c8ff2e]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onCopyEmail={handleCopyEmail}
      />
    </div>
  );
}

export default App;
