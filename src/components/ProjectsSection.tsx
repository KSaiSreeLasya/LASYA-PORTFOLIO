import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  GitBranch,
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
              Professional Projects
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Production CRM modules, RESTful backend services, and responsive customer-facing web applications with clear objectives, architecture flows, and deliverables.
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
                  className={`relative px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'text-slate-950 dark:text-white font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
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

        {/* Project Cards with Structured Case Study Breakdown */}
        <div className="mt-12 space-y-8 sm:space-y-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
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
                  {/* Left: Project Screenshot + Stack + Compact Architecture Strip */}
                  <div className="lg:col-span-5 p-4 sm:p-6 lg:pr-3 flex flex-col justify-between gap-4 min-w-0">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect case study and architecture diagram for ${project.title}`}
                      className="relative aspect-video lg:aspect-auto lg:h-[260px] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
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
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                              <span>View Case Study &amp; Architecture</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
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

                    {/* Compact Architecture & Stack Summary */}
                    <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 px-1">
                      <div>
                        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                          <GitBranch className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
                          <span>System Workflow</span>
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs font-mono text-slate-700 dark:text-slate-300">
                          {project.architectureFlow.map((node, nodeIdx) => (
                            <span key={node.layer} className="inline-flex items-center gap-1.5">
                              <span className="font-semibold text-slate-900 dark:text-slate-100">
                                {node.layer}
                              </span>
                              {nodeIdx < project.architectureFlow.length - 1 && (
                                <ArrowRight className="w-3 h-3 text-blue-500 dark:text-cyan-400 shrink-0" aria-hidden="true" />
                              )}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          Technology Stack
                        </p>
                        <p className="mt-1 font-mono text-xs sm:text-[0.8125rem] text-slate-800 dark:text-slate-200 leading-relaxed">
                          {project.techStack.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right: Structured Case Study Breakdown */}
                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-blue-600 dark:text-cyan-400">
                          0{index + 1}. {project.category}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl sm:text-[1.65rem] font-bold tracking-tight text-slate-950 dark:text-white">
                        {project.title}
                      </h3>

                      <p className="mt-1 text-sm sm:text-base font-medium text-slate-600 dark:text-slate-300">
                        {project.subtitle}
                      </p>

                      {/* Objective & Problem Solved */}
                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                        <div>
                          <p className="text-xs font-semibold text-slate-900 dark:text-white">
                            Project Objective
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {project.objective}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-semibold text-slate-900 dark:text-white">
                            Problem Solved
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {project.problemSolved}
                          </p>
                        </div>
                      </div>

                      {/* Key Features & Contribution */}
                      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-4">
                        <div>
                          <p className="text-xs font-semibold text-slate-900 dark:text-white">
                            Key Features
                          </p>
                          <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
                            {project.keyFeatures.map((feature, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <CheckCircle2
                                  className="w-4 h-4 mt-0.5 text-emerald-600 dark:text-emerald-400 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="text-xs font-semibold text-slate-900 dark:text-white">
                            My Contribution
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {project.contribution}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Row Actions */}
                    <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center gap-3">
                      <motion.a
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.15 }}
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] sm:min-h-[40px] text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </motion.a>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] sm:min-h-[40px] text-sm font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        <span>Case Details</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] sm:min-h-[40px] text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#0D1322] hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        <Github className="w-4 h-4" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Responsive Case Study & Architecture Detail Modal */}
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
              className="relative w-full max-w-3xl max-h-[92dvh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Sticky Header */}
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white/95 dark:bg-[#0D1322]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-blue-600 dark:text-cyan-400">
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
                  aria-label="Close project details"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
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

              {/* Structured Modal Body */}
              <div className="p-5 sm:p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0A101E] border border-slate-200/80 dark:border-slate-800">
                    <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                      Project Objective
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {selectedProject.objective}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0A101E] border border-slate-200/80 dark:border-slate-800">
                    <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                      Problem Solved
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {selectedProject.problemSolved}
                    </p>
                  </div>
                </div>

                {/* Architecture & Request Workflow Diagram */}
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-[#090F1D] border border-slate-200/80 dark:border-slate-800">
                  <h4 className="inline-flex items-center gap-2 font-display text-sm font-bold text-slate-950 dark:text-white">
                    <GitBranch className="w-4 h-4 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
                    <span>Architecture &amp; Request Workflow</span>
                  </h4>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
                    {selectedProject.architectureFlow.map((node, nodeIdx) => (
                      <div key={node.layer} className="flex items-center gap-2">
                        <div className="w-full h-full p-3 rounded-lg bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-700/80">
                          <p className="font-mono text-[11px] font-semibold text-blue-600 dark:text-cyan-400">
                            0{nodeIdx + 1}. {node.layer}
                          </p>
                          <p className="mt-1 text-xs font-medium text-slate-800 dark:text-slate-200 leading-snug">
                            {node.component}
                          </p>
                        </div>
                        {nodeIdx < selectedProject.architectureFlow.length - 1 && (
                          <ArrowRight
                            className="hidden lg:block w-4 h-4 text-blue-500 dark:text-cyan-400 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                    Overview &amp; Key Features
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {selectedProject.overview}
                  </p>
                  <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {selectedProject.keyFeatures.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 mt-0.5 text-emerald-600 dark:text-emerald-400 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-blue-950/25 border border-blue-200/70 dark:border-blue-900/50">
                  <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                    My Contribution
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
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
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] sm:min-h-[40px] text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2.5 min-h-[44px] sm:min-h-[40px] text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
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
