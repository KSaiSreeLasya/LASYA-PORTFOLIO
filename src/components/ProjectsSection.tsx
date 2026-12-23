import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Github,
  X,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [selectedProject]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: EASE_CURVE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              02. Featured Works
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
              My Projects
            </h2>
            <p className="mt-3 text-base text-slate-700 dark:text-slate-200">
              Production websites, CRM modules, and web applications built with Python, REST APIs, SQL, and responsive frontends.
            </p>
          </div>

          {/* Interactive segmented filter tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 self-start md:self-auto"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 py-2 min-h-[40px] text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'text-slate-950 dark:text-white font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ duration: 0.22, ease: EASE_CURVE }}
                      className="absolute inset-0 rounded-lg bg-white dark:bg-slate-800 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Scroll-linked section progress bar */}
        <div
          aria-hidden="true"
          className="mt-8 h-1 w-full rounded-full bg-slate-200 dark:bg-slate-800/80 overflow-hidden"
        >
          <motion.div
            style={{ scaleX }}
            className="h-full w-full origin-left bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500"
          />
        </div>

        {/* Concise Project Cards: Overview, Contribution & Tech Stack */}
        <div className="mt-12 space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const liveText = project.liveLabel ?? 'Live Demo';
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                    ease: EASE_CURVE,
                  }}
                  whileHover={{ y: -3 }}
                  className="group rounded-2xl overflow-hidden bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 dark:hover:border-cyan-400/50 hover:shadow-lg transition-all duration-200"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Left: Project Screenshot */}
                    <div className="lg:col-span-5 p-4 sm:p-6 lg:pr-2 flex items-center min-w-0">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Preview details for ${project.title}`}
                        className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        {!failedImages[project.id] ? (
                          <>
                            <img
                              src={project.imagePath}
                              alt={project.imageAlt}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              onError={() => markImageFailed(project.id)}
                              className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300 ease-out"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-4">
                              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                                <span>Preview Project</span>
                                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                              </span>
                            </div>
                          </>
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-800">
                            <Code2
                              className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-2"
                              aria-hidden="true"
                            />
                            <span className="font-display font-semibold text-sm text-slate-800 dark:text-slate-200">
                              {project.title}
                            </span>
                          </div>
                        )}
                      </button>
                    </div>

                    {/* Right: Overview, Contribution, Tech Stack & Actions */}
                    <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                          <span className="font-semibold text-blue-600 dark:text-cyan-400">
                            0{index + 1}. {project.category}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-2xl sm:text-[1.65rem] font-bold tracking-tight text-slate-950 dark:text-white">
                          {project.title}
                        </h3>

                        <p className="mt-1 text-base font-medium text-slate-700 dark:text-slate-200">
                          {project.subtitle}
                        </p>

                        <div className="mt-5 space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                          <div>
                            <p className="text-sm font-semibold text-slate-950 dark:text-white">
                              Overview
                            </p>
                            <p className="mt-1 text-sm sm:text-[0.9375rem] leading-relaxed text-slate-700 dark:text-slate-200">
                              {project.overview}
                            </p>
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-slate-950 dark:text-white">
                              My Contribution
                            </p>
                            <p className="mt-1 text-sm sm:text-[0.9375rem] leading-relaxed text-slate-700 dark:text-slate-200">
                              {project.contribution}
                            </p>
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-slate-950 dark:text-white">
                              Technology Stack
                            </p>
                            <p className="mt-1 font-mono text-xs sm:text-sm text-blue-700 dark:text-cyan-300 leading-relaxed">
                              {project.techStack.join(' · ')}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Row Actions */}
                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center gap-3">
                        <motion.a
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          transition={{ duration: 0.15 }}
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] sm:min-h-[40px] text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                        >
                          <span>{liveText}</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </motion.a>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] sm:min-h-[40px] text-sm font-medium text-slate-800 dark:text-slate-100 bg-white dark:bg-[#0D1322] hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                        >
                          <Github className="w-4 h-4" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Responsive Project Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.2, ease: EASE_CURVE }}
              className="relative w-full max-w-2xl max-h-[92dvh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Sticky Header */}
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white/95 dark:bg-[#0D1322]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-cyan-400">
                    {selectedProject.category}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="font-display text-lg sm:text-xl font-bold text-slate-950 dark:text-white truncate"
                  >
                    {selectedProject.title} — {selectedProject.subtitle}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project preview"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Modal Hero Screenshot */}
              <div className="aspect-video w-full bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 overflow-hidden">
                {!failedImages[selectedProject.id] ? (
                  <img
                    src={selectedProject.imagePath}
                    alt={selectedProject.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(selectedProject.id)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-800">
                    <Code2
                      className="w-10 h-10 text-blue-600 dark:text-blue-400 mb-2"
                      aria-hidden="true"
                    />
                    <span className="font-display font-semibold text-slate-900 dark:text-slate-100">
                      {selectedProject.title}
                    </span>
                  </div>
                )}
              </div>

              {/* Concise Modal Body */}
              <div className="p-5 sm:p-7 space-y-5">
                <div>
                  <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                    Overview
                  </h4>
                  <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
                    {selectedProject.overview}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                    My Contribution
                  </h4>
                  <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
                    {selectedProject.contribution}
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                    Technology Stack
                  </h4>
                  <p className="mt-1.5 font-mono text-sm text-blue-700 dark:text-cyan-300">
                    {selectedProject.techStack.join(' · ')}
                  </p>
                </div>

                <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] sm:min-h-[40px] text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <span>{selectedProject.liveLabel ?? 'Live Demo'}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] sm:min-h-[40px] text-sm font-medium text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2.5 min-h-[44px] sm:min-h-[40px] text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
