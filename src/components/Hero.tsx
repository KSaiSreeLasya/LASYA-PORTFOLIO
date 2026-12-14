import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  FileDown,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { triggerResumeDownload } from '../utils/downloadResume';

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

const HERO_STACK = [
  '1.5+ Years Production Experience',
  'Axivolt Green Energy',
  'Python',
  'Django',
  'Flask',
  'REST APIs',
  'MySQL & SQL',
];

function HeroAmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle Radial Stage Depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_75%_40%,rgba(37,99,235,0.09),transparent_70%)] dark:bg-[radial-gradient(ellipse_70%_55%_at_75%_40%,rgba(59,130,246,0.16),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_18%_25%,rgba(16,185,129,0.05),transparent_65%)] dark:bg-[radial-gradient(ellipse_55%_45%_at_18%_25%,rgba(16,185,129,0.09),transparent_65%)]" />

      {/* Calm Flowing SVG Wave Lines */}
      <svg
        viewBox="0 0 1440 480"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-[14%] w-full h-[380px] opacity-35 dark:opacity-45"
      >
        <defs>
          <linearGradient id="heroWaveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset="35%" stopColor="#3B82F6" stopOpacity="0.35" />
            <stop offset="70%" stopColor="#10B981" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-20 300 C 280 180, 560 400, 900 240 C 1140 130, 1320 260, 1460 180"
          stroke="url(#heroWaveGradient)"
          strokeWidth="1.5"
        />
        <path
          d="M-20 340 C 320 220, 620 430, 940 280 C 1180 175, 1340 290, 1460 225"
          stroke="url(#heroWaveGradient)"
          strokeWidth="1"
          strokeOpacity="0.6"
        />
      </svg>

      {/* Bottom Transition Seam */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-50 dark:from-[#070B14] to-transparent" />
    </div>
  );
}

export function Hero() {
  const [imageError, setImageError] = useState(false);
  const [resumeState, setResumeState] = useState<'idle' | 'downloading' | 'done'>('idle');

  const handleDownloadResume = async () => {
    if (resumeState === 'downloading') return;
    setResumeState('downloading');
    await triggerResumeDownload(PROFILE.resumeUrl, PROFILE.resumeFileName);
    setResumeState('done');
    window.setTimeout(() => {
      setResumeState('idle');
    }, 2200);
  };

  return (
    <section
      id="top"
      className="relative pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28 border-b border-slate-200/80 dark:border-slate-800/80 overflow-hidden"
    >
      <HeroAmbientBackdrop />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Spacious Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-4 lg:pt-8">
          {/* Left column: Clear 5-second hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between min-w-0">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE_CURVE }}
                className="mb-5 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/70 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400"
              >
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 shrink-0"
                />
                <span>{PROFILE.availability}</span>
              </motion.div>
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, ease: EASE_CURVE }}
                className="font-mono text-sm font-semibold text-blue-600 dark:text-blue-400"
              >
                Hello, I&apos;m
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05, ease: EASE_CURVE }}
                className="mt-2 font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-slate-950 dark:text-white text-balance max-w-2xl"
              >
                {PROFILE.name}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1, ease: EASE_CURVE }}
                className="mt-3 font-display text-base sm:text-xl lg:text-[1.3rem] font-bold tracking-tight text-blue-600 dark:text-blue-400 text-balance"
              >
                {PROFILE.title}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15, ease: EASE_CURVE }}
                className="mt-4 text-base sm:text-[1.0625rem] leading-[1.68] text-slate-700 dark:text-slate-300 max-w-xl dark:tracking-[0.01em]"
              >
                {PROFILE.summary}
              </motion.p>

              {/* 5-Second Experience & Core Stack Summary */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2, ease: EASE_CURVE }}
                className="mt-5 font-mono text-xs sm:text-[0.8125rem] text-slate-600 dark:text-slate-300 flex flex-wrap items-center gap-x-2.5 gap-y-1.5"
              >
                {HERO_STACK.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2.5">
                    <span
                      className={
                        idx < 2
                          ? 'text-blue-600 dark:text-blue-400 font-semibold'
                          : 'text-slate-800 dark:text-slate-200 font-medium'
                      }
                    >
                      {item}
                    </span>
                    {idx < HERO_STACK.length - 1 && (
                      <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </motion.div>

              {/* Primary CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.25, ease: EASE_CURVE }}
                className="mt-7 flex flex-wrap items-center gap-3.5"
              >
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  href="#projects"
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#070B14]"
                >
                  <span>View Projects</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </motion.a>

                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  onClick={handleDownloadResume}
                  disabled={resumeState === 'downloading'}
                  aria-busy={resumeState === 'downloading'}
                  className="group inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-semibold text-slate-900 dark:text-white bg-white dark:bg-[#0D1322] border border-slate-300 dark:border-slate-700 hover:border-blue-600 dark:hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-slate-800 disabled:opacity-75 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#070B14]"
                >
                  {resumeState === 'done' ? (
                    <Check
                      className="w-4 h-4 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <FileDown
                      className="w-4 h-4 text-blue-600 dark:text-blue-400 transition-transform duration-150 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {resumeState === 'downloading'
                      ? 'Downloading...'
                      : resumeState === 'done'
                      ? 'Resume Downloaded'
                      : 'Download Resume'}
                  </span>
                </motion.button>

                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white dark:text-slate-950 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-400 dark:hover:bg-emerald-300 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#070B14]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </motion.a>
              </motion.div>
            </div>

            {/* Direct Social & Contact Links aligned on a single consistent baseline */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3, ease: EASE_CURVE }}
              className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap xl:flex-nowrap items-center gap-x-5 gap-y-3 text-[13px] sm:text-sm font-medium text-slate-600 dark:text-slate-300"
            >
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 leading-none py-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
              >
                <Linkedin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 leading-none py-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
              >
                <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 leading-none py-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-2 leading-none py-1 tabular-nums hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>
            </motion.div>
          </div>

          {/* Right column: Premium Rounded-Rectangle Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: EASE_CURVE }}
            className="lg:col-span-5 flex flex-col items-center justify-center lg:items-end"
          >
            <div className="w-full max-w-[290px] sm:max-w-[345px] lg:max-w-[395px] flex flex-col items-center">
              {/* Rounded-Rectangle Container with Transparent Background, Subtle Cyan Border & Soft Glow */}
              <div className="group w-full aspect-[3/4] rounded-[28px] overflow-hidden border-[1.5px] border-cyan-500/40 dark:border-cyan-400/40 bg-transparent shadow-[0_0_28px_-6px_rgba(6,182,212,0.18),0_20px_44px_-14px_rgba(37,99,235,0.18)] dark:shadow-[0_0_32px_-6px_rgba(6,182,212,0.24),0_22px_50px_-14px_rgba(37,99,235,0.28)]">
                {!imageError ? (
                  <picture className="block w-full h-full">
                    <source srcSet={PROFILE.heroImageWebp} type="image/webp" />
                    <img
                      src={PROFILE.heroImage}
                      alt={PROFILE.heroImageAlt}
                      width={864}
                      height={1152}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-contain object-[center_bottom] origin-bottom transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </picture>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
                    <Terminal
                      className="w-10 h-10 text-blue-600 dark:text-blue-400 mb-3"
                      aria-hidden="true"
                    />
                    <p className="font-display font-semibold text-slate-900 dark:text-slate-100">
                      {PROFILE.name}
                    </p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      Python · Django · Flask · REST APIs · SQL
                    </p>
                  </div>
                )}
              </div>

              {/* Clean Identity Signature Below Frame */}
              <div className="mt-5 flex items-center justify-center gap-2.5 text-left">
                <img
                  src={PROFILE.brandMark}
                  alt="Kotte Sai Sree Lasya monogram logo"
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-slate-950 dark:text-white truncate">
                    {PROFILE.name}
                  </p>
                  <p className="font-mono text-xs text-blue-600 dark:text-blue-300 truncate">
                    Software Developer · Axivolt Green Energy
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Gentle scroll cue */}
        <div className="mt-12 flex justify-center">
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors py-2 px-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <span>About &amp; Core Focus</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
