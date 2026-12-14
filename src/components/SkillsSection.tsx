import { motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Code2,
  Database,
  Globe,
  Plug,
  Server,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  backend: Server,
  apis: Plug,
  database: Database,
  frontend: Globe,
  tools: Wrench,
  testing: ShieldCheck,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-[#0A101E]/75"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: EASE_CURVE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              03. Technical Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
              Technical Skills
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Languages, backend frameworks, REST APIs, databases, tooling, and testing practices applied in production engineering.
            </p>
          </div>

          <p className="text-xs sm:text-sm font-medium text-blue-600 dark:text-cyan-400 shrink-0">
            Primary stack highlighted
          </p>
        </motion.div>

        {/* Symmetrical 4 x 2 Grid: 7 Skill Groups + Engineering Approach Card */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            const hasPrimary = category.items.some((item) => item.primary);

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.04,
                  ease: EASE_CURVE,
                }}
                whileHover={{ y: -3 }}
                className={`p-5 xl:p-6 rounded-2xl bg-white dark:bg-[#0D1322] border transition-all duration-150 flex flex-col justify-between min-w-0 ${
                  hasPrimary
                    ? 'border-blue-500/30 dark:border-cyan-400/25 hover:border-blue-500/60 dark:hover:border-cyan-400/60'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                <div>
                  <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-800/80">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                        hasPrimary
                          ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-200/70 dark:border-cyan-900/60 text-blue-600 dark:text-cyan-400'
                          : 'bg-slate-100 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-950 dark:text-white leading-snug">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2.5 text-sm">
                    {category.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-start justify-between gap-2.5"
                      >
                        <span
                          className={`min-w-0 leading-snug ${
                            item.primary
                              ? 'font-semibold text-blue-600 dark:text-cyan-400'
                              : 'font-medium text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {item.name}
                        </span>

                        {item.primary ? (
                          <span className="font-mono text-[11px] font-semibold text-blue-600/85 dark:text-cyan-400/85 shrink-0 mt-0.5">
                            Core
                          </span>
                        ) : (
                          <Check
                            className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0 mt-1"
                            aria-hidden="true"
                          />
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}

          {/* 8th Grid Card: Engineering Approach Summary */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.28, ease: EASE_CURVE }}
            whileHover={{ y: -3 }}
            className="p-6 rounded-2xl bg-slate-900 dark:bg-[#0D1628] text-white border border-slate-800 dark:border-blue-500/30 flex flex-col justify-between gap-5"
          >
            <div>
              <p className="font-mono text-xs font-semibold text-cyan-400">
                Engineering Focus
              </p>
              <h3 className="mt-2 font-display text-lg font-bold text-white">
                Clean, Tested Delivery
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-300">
                Focused on maintainable Python backend architecture, optimized SQL queries, and tested releases across the full SDLC.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[40px] text-xs sm:text-sm font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <span>Discuss a Role</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
