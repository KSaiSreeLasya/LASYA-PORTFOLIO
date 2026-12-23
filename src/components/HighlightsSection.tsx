import { motion } from 'motion/react';
import { Award, Code2, Database, Layers } from 'lucide-react';
import { HERO_METRICS, PROFILE, SNAPSHOT_HIGHLIGHTS } from '../data/portfolio';

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

const METRIC_ICONS = [Layers, Code2, Database, Award];

export function HighlightsSection() {
  return (
    <section
      id="about"
      aria-label="About Me"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/70 dark:bg-[#090F1D]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: EASE_CURVE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
        >
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              Backend &amp; Full-Stack Focus
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
              About Me
            </h2>
          </div>
          <p className="lg:col-span-7 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
            {PROFILE.aboutParagraph}
          </p>
        </motion.div>

        {/* Primary 4-Column Core Competency Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HERO_METRICS.map((metric, idx) => {
            const Icon = METRIC_ICONS[idx] ?? Layers;
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: EASE_CURVE,
                }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden p-6 rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 hover:border-blue-500/60 dark:hover:border-blue-400/60 hover:shadow-lg dark:hover:shadow-[0_14px_34px_-14px_rgba(37,99,235,0.28)] transition-all duration-200 flex flex-col justify-between"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                />

                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-blue-900/60 flex items-center justify-center">
                    <Icon
                      className="w-4 h-4 text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-5 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-blue-600 dark:text-cyan-400">
                    {metric.label}
                  </p>
                </div>

                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {metric.detail}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Secondary 3-Column Engineering Practices Strip */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {SNAPSHOT_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: 0.15 + idx * 0.06,
                ease: EASE_CURVE,
              }}
              className="p-5 rounded-xl bg-white/80 dark:bg-[#0D1322]/75 border border-slate-200/80 dark:border-slate-800/80"
            >
              <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {item.title}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
