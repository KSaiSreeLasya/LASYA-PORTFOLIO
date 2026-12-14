import { motion } from 'motion/react';
import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolio';

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export function EducationSection() {
  return (
    <section
      id="education"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: EASE_CURVE }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
            04. Academic &amp; Credentials
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
            Education &amp; Certifications
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Education Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2.5 mb-2">
              <GraduationCap
                className="w-5 h-5 text-blue-600 dark:text-blue-400"
                aria-hidden="true"
              />
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Education
              </h3>
            </div>

            {EDUCATION.map((edu, index) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.07,
                  ease: EASE_CURVE,
                }}
                whileHover={{ y: -3 }}
                className="p-6 rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 hover:border-blue-500/40 dark:hover:border-blue-400/40 transition-colors duration-150"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <h4 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="sm:text-right shrink-0">
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {edu.period}
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
                      {edu.scoreLabel}: {edu.scoreValue}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Certifications & Additional Learning Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5 mb-2">
              <Award
                className="w-5 h-5 text-blue-600 dark:text-blue-400"
                aria-hidden="true"
              />
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Certifications &amp; Additional Learning
              </h3>
            </div>

            {CERTIFICATIONS.map((cert, index) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: 0.1 + index * 0.08,
                  ease: EASE_CURVE,
                }}
                whileHover={{ y: -3 }}
                className="p-6 rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 hover:border-blue-500/40 dark:hover:border-blue-400/40 transition-colors duration-150"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-blue-600 dark:text-blue-400">
                    {cert.issuer}
                  </span>
                  {cert.period && (
                    <span className="font-mono tabular-nums">{cert.period}</span>
                  )}
                </div>

                <h4 className="mt-2 font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {cert.title}
                </h4>

                {cert.description && (
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 dark:tracking-[0.01em]">
                    {cert.description}
                  </p>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
