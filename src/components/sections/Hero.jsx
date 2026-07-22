import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaWhatsapp, FaArrowDown } from 'react-icons/fa';
import { HiOutlineDownload } from 'react-icons/hi';
import NodeNetworkCanvas from '../ui/NodeNetworkCanvas';
import { personalInfo } from '../../data/portfolioData';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % personalInfo.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      {/* Signature animated background */}
      <NodeNetworkCanvas className="absolute inset-0 h-full w-full opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-grad-radial-violet" />
      <div className="pointer-events-none absolute inset-0 bg-grad-radial-cyan" />
      <div className="pointer-events-none absolute inset-0 bg-noise" />

      <div className="section-shell !py-0 relative z-10 grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Text column */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="status-pill mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
            </span>
            {personalInfo.availability}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl font-semibold leading-[1.1] tracking-tight text-ink-hi sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m {personalInfo.firstName} —
            <br />
            <span className="gradient-text">building software that ships.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-5 h-8 font-mono text-lg text-cyan sm:text-xl"
          >
            <motion.span
              key={roleIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
            >
              {personalInfo.roles[roleIndex]}
            </motion.span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-mid sm:text-lg"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#projects" className="btn-primary">
              View My Work
            </a>
            <a href="#contact" className="btn-secondary">
              Hire Me
            </a>
            <a
              href={personalInfo.resumeUrl}
              download
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-mid transition-colors hover:text-ink-hi"
            >
              <HiOutlineDownload size={18} />
              Download CV
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-12 flex items-center gap-4"
          >
            {[
              { icon: FaGithub, href: personalInfo.github, label: 'GitHub' },
              { icon: FaLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
              { icon: FaWhatsapp, href: `https://wa.me/${personalInfo.whatsapp}`, label: 'WhatsApp' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink-hi transition-all hover:-translate-y-1 hover:text-cyan"
              >
                <Icon size={17} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Portrait column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="relative aspect-square animate-float">
            <div className="absolute inset-0 rounded-[2.5rem] bg-grad-primary opacity-30 blur-2xl" />
            <div className="glass-panel relative h-full w-full overflow-hidden rounded-[2.5rem] p-2">
              <img
                src={personalInfo.photoUrl}
                alt={personalInfo.fullName}
                className="h-full w-full rounded-[2rem] object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextSibling.style.display = 'flex';
                }}
              />
              <div
                className="hidden h-full w-full items-center justify-center rounded-[2rem] bg-panel2 font-display text-6xl text-ink-low"
                style={{ display: 'none' }}
              >
                {personalInfo.firstName[0]}
              </div>
            </div>
            {/* Floating status card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="glass-panel absolute -bottom-6 -left-6 flex items-center gap-3 px-4 py-3"
            >
              <div className="h-2 w-2 rounded-full bg-amber animate-pulse-slow" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-ink-low">Based in</p>
                <p className="text-sm font-medium text-ink-hi">{personalInfo.location}</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-low sm:flex"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
        <FaArrowDown className="animate-bounce" size={14} />
      </motion.a>
    </section>
  );
}
