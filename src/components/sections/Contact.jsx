import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub, FaWhatsapp, FaPaperPlane } from 'react-icons/fa';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { personalInfo, emailjsConfig } from '../../data/portfolioData';

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!emailjsConfig.serviceId || !emailjsConfig.templateId || !emailjsConfig.publicKey) {
      // EmailJS not configured yet — fall back to opening the user's mail client.
      window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
        form.subject || `Portfolio message from ${form.name}`
      )}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`;
      return;
    }

    setStatus('sending');
    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        emailjsConfig.publicKey
      );
      setStatus('success');
      setForm(initialForm);
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    }
  };

  const contactLinks = [
    { icon: FaEnvelope, label: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: FaLinkedin, label: 'LinkedIn Profile', href: personalInfo.linkedin },
    { icon: FaGithub, label: 'GitHub Profile', href: personalInfo.github },
    { icon: FaWhatsapp, label: 'Chat on WhatsApp', href: `https://wa.me/${personalInfo.whatsapp}` },
  ];

  return (
    <section id="contact" className="section-shell">
      <SectionHeading
        eyebrow="10 — Contact"
        title="Let's build something together."
        description="Have an internship, a freelance project, or just want to say hi? My inbox is open."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-4">
          {contactLinks.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass-panel flex items-center gap-4 p-5 transition-colors hover:border-white/25"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-grad-primary text-void">
                  <Icon size={16} />
                </span>
                <span className="text-sm font-medium text-ink-hi">{c.label}</span>
              </motion.a>
            );
          })}

          <div className="glass-panel p-5">
            <p className="eyebrow mb-2">Based in</p>
            <p className="text-sm text-ink-mid">{personalInfo.location}</p>
          </div>
        </div>

        <GlassCard className="lg:col-span-3" hover={false}>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-xs font-medium uppercase tracking-wide text-ink-mid">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink-hi placeholder:text-ink-low focus:border-cyan/50 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-xs font-medium uppercase tracking-wide text-ink-mid">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink-hi placeholder:text-ink-low focus:border-cyan/50 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="mb-2 block text-xs font-medium uppercase tracking-wide text-ink-mid">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="Internship opportunity / Project inquiry"
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink-hi placeholder:text-ink-low focus:border-cyan/50 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-xs font-medium uppercase tracking-wide text-ink-mid">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me a bit about the opportunity or project..."
                className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink-hi placeholder:text-ink-low focus:border-cyan/50 focus:outline-none"
              />
            </div>

            <button type="submit" disabled={status === 'sending'} className="btn-primary w-full justify-center sm:w-auto disabled:opacity-60">
              <FaPaperPlane size={13} />
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <p className="text-sm text-cyan">Thanks! Your message has been sent — I'll get back to you soon.</p>
            )}
            {status === 'error' && (
              <p className="text-sm text-red-400">
                Something went wrong. Please email me directly at {personalInfo.email}.
              </p>
            )}
          </form>
        </GlassCard>
      </div>
    </section>
  );
}
