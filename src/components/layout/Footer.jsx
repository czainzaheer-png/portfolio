import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope, FaArrowUp } from 'react-icons/fa';
import { personalInfo, navLinks } from '../../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative border-t border-white/5 bg-panel/60">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <p className="font-display text-xl font-semibold text-ink-hi">
              Zain<span className="text-cyan">.</span>dev
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-mid">
              {personalInfo.tagline}
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-ink-hi transition-colors hover:text-cyan"
              >
                <FaGithub size={16} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-ink-hi transition-colors hover:text-cyan"
              >
                <FaLinkedin size={16} />
              </a>
              <a
                href={`https://wa.me/${personalInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-ink-hi transition-colors hover:text-cyan"
              >
                <FaWhatsapp size={16} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email"
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-ink-hi transition-colors hover:text-cyan"
              >
                <FaEnvelope size={16} />
              </a>
            </div>
          </div>

          <div>
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-2 text-sm text-ink-mid">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-ink-hi">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-4">Get in Touch</p>
            <ul className="space-y-2 text-sm text-ink-mid">
              <li>{personalInfo.location}</li>
              <li>
                <a href={`mailto:${personalInfo.email}`} className="hover:text-ink-hi">
                  {personalInfo.email}
                </a>
              </li>
              <li>
                <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="hover:text-ink-hi">
                  {personalInfo.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-ink-low">
            © {year} {personalInfo.fullName}. Built with React, Tailwind CSS &amp; Framer Motion.
          </p>
          <button
            onClick={scrollToTop}
            className="glass flex h-10 w-10 items-center justify-center rounded-full text-ink-hi transition-transform hover:-translate-y-1"
            aria-label="Back to top"
          >
            <FaArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
