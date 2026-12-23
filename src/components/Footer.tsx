import { PROFILE } from '../data/portfolio';
import { triggerResumeDownload } from '../utils/downloadResume';
import { ThemeToggle } from './ThemeToggle';

interface FooterProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Footer({ theme, onToggleTheme }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#070B14]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <nav
          aria-label="Portfolio sections"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 pb-5 border-b border-slate-200/70 dark:border-slate-800/70 text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          <a
            href="#about"
            className="py-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
          >
            About
          </a>
          <a
            href="#experience"
            className="py-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
          >
            Experience
          </a>
          <a
            href="#projects"
            className="py-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
          >
            Projects
          </a>
          <a
            href="#skills"
            className="py-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
          >
            Skills
          </a>
          <a
            href="#education"
            className="py-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
          >
            Education
          </a>
          <a
            href="#contact"
            className="py-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
          >
            Contact
          </a>
        </nav>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src={PROFILE.brandMark}
              alt="Kotte Sai Sree Lasya brand logo"
              width={32}
              height={32}
              className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0"
            />
            <div>
              <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {PROFILE.name}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                &copy; {year} {PROFILE.name}. Python Full Stack Developer | Django | Flask | REST APIs | SQL.
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer quick links"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            <button
              type="button"
              onClick={() =>
                triggerResumeDownload(PROFILE.resumeUrl, PROFILE.resumeFileName)
              }
              className="py-1 font-semibold text-blue-600 dark:text-blue-400 hover:underline transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
            >
              Resume (PDF)
            </button>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 text-emerald-700 dark:text-emerald-400 hover:underline transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
            >
              WhatsApp
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="py-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
            >
              Email
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
            >
              GitHub
            </a>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </nav>
        </div>
      </div>
    </footer>
  );
}
