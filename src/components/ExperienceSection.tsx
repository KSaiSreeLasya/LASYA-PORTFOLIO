import { motion } from 'motion/react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-[#0A101E]/75"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: EASE_CURVE }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
            01. Career History
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
            Work Experience
          </h2>
          <p className="mt-3 text-base text-slate-700 dark:text-slate-200">
            Production backend and full-stack software engineering across CRM systems, REST APIs, SQL databases, and tested web applications.
          </p>
        </motion.div>

        {/* Vertical Timeline Architecture */}
        <div className="mt-12 relative md:pl-8">
          {/* Vertical hairline spine */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-3 top-3 bottom-3 w-px bg-gradient-to-b from-blue-600/70 via-slate-300 dark:via-slate-700 to-transparent"
          />

          <div className="space-y-6 sm:space-y-8">
            {EXPERIENCES.map((exp, index) => {
              const isFullTime = exp.employmentType === 'full-time';

              return (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                    ease: EASE_CURVE,
                  }}
                  className={`group relative p-6 sm:p-8 rounded-2xl transition-all duration-200 ${
                    isFullTime
                      ? 'bg-white dark:bg-[#0D1322] border border-blue-500/35 dark:border-blue-400/35 shadow-sm hover:border-blue-500/60 dark:hover:border-blue-400/60'
                      : 'bg-slate-50/90 dark:bg-[#0A101E] border border-dashed border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
                  }`}
                >
                  {isFullTime && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden"
                    >
                      <div className="h-[2px] w-full bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-400" />
                    </div>
                  )}

                  {/* Timeline Node: Solid diamond for Full-Time vs Hollow circle for Internship */}
                  {isFullTime ? (
                    <span
                      aria-hidden="true"
                      className="hidden md:flex absolute -left-[26px] top-9 w-3.5 h-3.5 rounded-sm rotate-45 bg-blue-600 dark:bg-blue-400 ring-4 ring-slate-50 dark:ring-[#0A101E]"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="hidden md:flex absolute -left-[25px] top-9 w-3 h-3 rounded-full bg-white dark:bg-[#070B14] border-2 border-slate-400 dark:border-slate-500 ring-4 ring-slate-50 dark:ring-[#0A101E]"
                    />
                  )}

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                    {/* Left metadata column: Role, Company, Dates, Status & Technologies Used */}
                    <div className="lg:col-span-4 min-w-0 flex flex-col justify-between gap-5 pb-5 lg:pb-0 border-b lg:border-b-0 lg:border-r border-slate-200/80 dark:border-slate-800/80 lg:pr-8">
                      <div>
                        <div className="flex items-center gap-2 text-sm font-mono font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                          {isFullTime ? (
                            <Briefcase
                              className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <GraduationCap
                              className="w-4 h-4 text-slate-600 dark:text-slate-300 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span>{exp.period}</span>
                        </div>

                        <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                          {exp.role}
                        </h3>

                        <p className="mt-1 text-base font-semibold text-blue-600 dark:text-blue-400">
                          {exp.company}
                        </p>

                        <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                          {exp.track}
                        </p>

                        <p
                          className={`mt-3 font-mono text-xs sm:text-sm font-semibold ${
                            isFullTime
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {exp.employmentLabel}
                        </p>
                      </div>

                      {exp.technologies.length > 0 && (
                        <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            Technologies Used
                          </p>
                          <p className="mt-1.5 font-mono text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                            {exp.technologies.join(' · ')}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Right column: Concise bullets with outcomes merged in */}
                    <div className="lg:col-span-8 flex items-center">
                      <ul className="space-y-3.5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200 dark:tracking-[0.01em]">
                        {exp.bullets.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className={`mt-2.5 w-1.5 h-1.5 rounded-sm shrink-0 ${
                                isFullTime
                                  ? 'bg-blue-600 dark:bg-blue-400'
                                  : 'bg-slate-500 dark:bg-slate-400'
                              }`}
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
