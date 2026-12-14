import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { triggerResumeDownload } from '../utils/downloadResume';

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [resumeState, setResumeState] = useState<'idle' | 'downloading' | 'done'>('idle');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(null);

  const handleDownloadResume = async () => {
    if (resumeState === 'downloading') return;
    setResumeState('downloading');
    await triggerResumeDownload(PROFILE.resumeUrl, PROFILE.resumeFileName);
    setResumeState('done');
    window.setTimeout(() => {
      setResumeState('idle');
    }, 2200);
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = PROFILE.email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please enter your name, email address, and message.');
      setFormSubmitted(false);
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setFormError('Please provide a valid email address.');
      setFormSubmitted(false);
      return;
    }

    const whatsappMessage = [
      `Hello ${PROFILE.name},`,
      '',
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      '',
      'Message:',
      trimmedMessage,
    ].join('\n');

    const whatsappHref = `https://wa.me/917981391412?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    setFormError(null);
    setSubmittedWhatsappUrl(whatsappHref);
    setFormSubmitted(true);

    // Launch WhatsApp via anchor click (avoids window.open popup blocks)
    const waLink = document.createElement('a');
    waLink.href = whatsappHref;
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.style.display = 'none';
    document.body.appendChild(waLink);
    waLink.click();
    document.body.removeChild(waLink);

    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-white/60 dark:bg-[#0A101E]/75"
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
            05. Direct Connect
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
            Let&apos;s Work Together
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Open to Python Developer, Backend, and Full-Stack Engineering roles. Reach out directly via WhatsApp, email, or the quick inquiry form below.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Primary Recruiter Card + Direct Links */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: EASE_CURVE }}
              className="p-6 sm:p-8 rounded-2xl bg-slate-900 dark:bg-[#0D1322] text-white border border-slate-800 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-xs font-medium text-emerald-400">
                  {PROFILE.availability}
                </p>

                <h3 className="mt-3 font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight text-white text-balance">
                  Ready to Contribute to Your Engineering Team
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                  Experienced in building production Django and Flask backends, REST APIs, and optimized SQL modules. Thank you for reviewing my work—I look forward to connecting.
                </p>
              </div>

              <div className="mt-7 pt-6 border-t border-slate-800 flex flex-wrap items-center gap-3">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </motion.a>

                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  onClick={handleDownloadResume}
                  disabled={resumeState === 'downloading'}
                  aria-busy={resumeState === 'downloading'}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-75 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
                >
                  {resumeState === 'done' ? (
                    <Check className="w-4 h-4 text-emerald-300" aria-hidden="true" />
                  ) : (
                    <FileDown className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>
                    {resumeState === 'downloading'
                      ? 'Downloading...'
                      : resumeState === 'done'
                      ? 'Resume Downloaded'
                      : 'Download Resume'}
                  </span>
                </motion.button>
              </div>
            </motion.div>

            {/* 3 Direct Channel Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Email Card with Copy */}
              <div className="sm:col-span-2 p-5 rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200/70 dark:border-blue-900/60 flex items-center justify-center shrink-0">
                    <Mail
                      className="w-5 h-5 text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Email &amp; Phone
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block text-sm font-bold text-slate-950 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all"
                    >
                      {PROFILE.email}
                    </a>
                    <a
                      href={PROFILE.phoneHref}
                      className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 tabular-nums"
                    >
                      <Phone className="w-3 h-3" aria-hidden="true" />
                      <span>{PROFILE.phone}</span>
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address to clipboard"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {copied ? (
                    <>
                      <Check
                        className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 dark:hover:border-blue-400/50 transition-colors flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200/70 dark:border-blue-900/60 flex items-center justify-center shrink-0">
                    <Linkedin
                      className="w-5 h-5 text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      LinkedIn
                    </p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      /in/saisreelasya
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 shrink-0"
                  aria-hidden="true"
                />
              </a>

              {/* GitHub */}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 transition-colors flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
                    <Github
                      className="w-5 h-5 text-slate-800 dark:text-slate-200"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      GitHub
                    </p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      @KSaiSreeLasya
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Column: Validated Quick WhatsApp Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: EASE_CURVE }}
            className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
                Send a Quick Message
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                Enter your details below—submitting forwards your inquiry directly to my WhatsApp ({PROFILE.phone}).
              </p>

              <form onSubmit={handleContactSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter or Hiring Manager Name"
                    className="w-full px-4 py-2.5 min-h-[44px] rounded-lg bg-slate-50 dark:bg-[#070B14] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 min-h-[44px] rounded-lg bg-slate-50 dark:bg-[#070B14] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the Python / Full Stack Developer opportunity or project..."
                    className="w-full px-4 py-2.5 rounded-lg bg-slate-50 dark:bg-[#070B14] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 resize-y"
                    required
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    {formError}
                  </p>
                )}

                {formSubmitted && (
                  <div
                    role="status"
                    className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70 space-y-2"
                  >
                    <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        Message ready! Your details are being sent to WhatsApp ({PROFILE.phone}).
                      </span>
                    </p>
                    {submittedWhatsappUrl && (
                      <div>
                        <a
                          href={submittedWhatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                        >
                          <span>Tap here if WhatsApp did not open automatically</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0D1322]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Message to WhatsApp</span>
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
