import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  Instagram,
  Linkedin,
  MessageSquare,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
  onNotify: (msg: string) => void;
}

const SERVICE_OPTIONS = [
  'Full-Stack Web Development',
  'UI & UX Designing',
  'Both (Design + Build)',
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  onCopyEmail,
  emailCopied,
  onNotify,
}) => {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[2]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      onNotify('Please fill in your name, email, and project brief.');
      return;
    }

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${service} — from ${name}`);
    const body = encodeURIComponent(
      `Hi Anurag,\n\nName: ${name}\nEmail: ${senderEmail}\nInterested In: ${service}\n\nProject Details:\n${message}`
    );

    setSubmitted(true);
    onNotify('Opening your email client with your brief ready!');
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-14 sm:py-24 lg:py-28 px-4 sm:px-6 relative border-t border-white/8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Side: Direct Channels & Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#c8ff2e]">
              <MessageSquare className="w-3.5 h-3.5" /> Start A Conversation
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl tracking-tight text-white">
              Let&apos;s Build Something <span className="text-[#c8ff2e]">Unforgettable.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
              Have a product idea, startup MVP, or UI redesign in mind? Reach out directly via email or socials and let&apos;s bring it to life.
            </p>

            {/* Contact Cards */}
            <div className="mt-8 space-y-3">
              {/* Email */}
              <div className="rounded-2xl border border-white/12 bg-[#0d1017] p-4 flex items-center justify-between gap-3 hover:border-[#c8ff2e]/40 transition-colors">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3.5 min-w-0 group"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c8ff2e]/15 text-[#c8ff2e]">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono uppercase text-zinc-400">Email</div>
                    <div className="text-sm sm:text-base font-semibold text-white truncate group-hover:text-[#c8ff2e] transition-colors">
                      {PROFILE.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="shrink-0 px-3 py-2 rounded-xl bg-white/6 hover:bg-white/12 text-xs font-mono text-zinc-200 flex items-center gap-1.5 cursor-pointer"
                >
                  {emailCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#c8ff2e]" />
                      <span className="text-[#c8ff2e]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-white/12 bg-[#0d1017] p-4 flex items-center justify-between gap-3 hover:border-sky-400/40 transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-400/15 text-sky-400">
                    <Linkedin className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="text-[11px] font-mono uppercase text-zinc-400">LinkedIn</div>
                    <div className="text-sm sm:text-base font-semibold text-white group-hover:text-sky-400 transition-colors">
                      {PROFILE.linkedinHandle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-sky-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Instagram */}
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-white/12 bg-[#0d1017] p-4 flex items-center justify-between gap-3 hover:border-pink-400/40 transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-400/15 text-pink-400">
                    <Instagram className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="text-[11px] font-mono uppercase text-zinc-400">Instagram</div>
                    <div className="text-sm sm:text-base font-semibold text-white group-hover:text-pink-400 transition-colors">
                      {PROFILE.instagramHandle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-pink-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Right Side: Interactive Project Brief Composer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-white/12 bg-[#0d1017]/95 p-5 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)] space-y-4 sm:space-y-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <h3 className="font-display font-bold text-xl text-white">
                    Send a Project Brief
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Typically responds within 24 hours.
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#c8ff2e]/12 text-[#c8ff2e] font-mono text-[11px]">
                  Direct Mail
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rohan Sharma"
                    className="w-full rounded-xl bg-black/45 border border-white/12 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#c8ff2e]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded-xl bg-black/45 border border-white/12 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#c8ff2e]"
                  />
                </div>
              </div>

              {/* Service Pills */}
              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-2">
                  What do you need help with?
                </label>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_OPTIONS.map((option) => {
                    const selected = service === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setService(option)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer border ${
                          selected
                            ? 'bg-[#c8ff2e] text-[#07080a] border-[#c8ff2e] font-semibold'
                            : 'bg-white/5 text-zinc-300 border-white/10 hover:border-white/25'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-2">
                  Tell me about your project
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Website idea, timeline, goals, or anything you'd like to build together..."
                  className="w-full rounded-xl bg-black/45 border border-white/12 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#c8ff2e] resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                {submitted ? (
                  <span className="text-xs font-mono text-[#c8ff2e]">
                    ✓ Ready in your mail app — or email {PROFILE.email} directly.
                  </span>
                ) : (
                  <span className="text-xs text-zinc-500">
                    Launches directly to {PROFILE.email}
                  </span>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#c8ff2e] text-[#07080a] font-semibold text-sm hover:bg-[#d7ff62] transition-all shadow-[0_0_24px_rgba(200,255,46,0.22)] cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
