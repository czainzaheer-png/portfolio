import { FaGithub } from 'react-icons/fa';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { githubUsername, personalInfo } from '../../data/portfolioData';

/**
 * Uses the free github-readme-stats and github-readme-streak-stats services
 * to render live, always-up-to-date GitHub stats as images — no API key
 * required. If your GitHub username changes, just update `githubUsername`
 * in src/data/portfolioData.js.
 */
export default function GithubStats() {
  const theme = 'radical';

  return (
    <section id="github" className="section-shell">
      <SectionHeading
        eyebrow="08 — GitHub"
        title="Live from GitHub."
        description="My real-time contribution activity, streaks, and most-used languages."
        align="left"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <GlassCard className="overflow-hidden">
          <h3 className="mb-4 flex items-center gap-2 font-display text-base font-semibold text-ink-hi">
            <FaGithub /> GitHub Stats
          </h3>
          <img
            src={`https://github-readme-stats.vercel.app/api?username=${githubUsername}&show_icons=true&theme=${theme}&bg_color=00000000&hide_border=true&title_color=35D0E0&icon_color=7C6CF6&text_color=A0A6B4`}
            alt="Zain Zaheer's GitHub stats"
            loading="lazy"
            className="w-full"
          />
        </GlassCard>

        <GlassCard delay={0.1} className="overflow-hidden">
          <h3 className="mb-4 flex items-center gap-2 font-display text-base font-semibold text-ink-hi">
            Most Used Languages
          </h3>
          <img
            src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${githubUsername}&layout=compact&theme=${theme}&bg_color=00000000&hide_border=true&title_color=35D0E0&text_color=A0A6B4`}
            alt="Zain Zaheer's most used languages"
            loading="lazy"
            className="w-full"
          />
        </GlassCard>

        <GlassCard delay={0.2} className="overflow-hidden lg:col-span-2">
          <h3 className="mb-4 flex items-center gap-2 font-display text-base font-semibold text-ink-hi">
            Streak Stats
          </h3>
          <img
            src={`https://github-readme-streak-stats.herokuapp.com/?user=${githubUsername}&theme=${theme}&background=00000000&border=00000000&ring=7C6CF6&fire=F2B84B&currStreakLabel=35D0E0`}
            alt="Zain Zaheer's GitHub streak stats"
            loading="lazy"
            className="w-full"
          />
        </GlassCard>

        <GlassCard delay={0.3} className="overflow-hidden lg:col-span-2">
          <h3 className="mb-4 font-display text-base font-semibold text-ink-hi">Contribution Graph</h3>
          <img
            src={`https://ghchart.rshah.org/7C6CF6/${githubUsername}`}
            alt="Zain Zaheer's GitHub contribution graph"
            loading="lazy"
            className="w-full rounded-xl bg-white/5 p-2"
          />
        </GlassCard>
      </div>

      <div className="mt-8 text-center">
        <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
          <FaGithub /> Visit Full GitHub Profile
        </a>
      </div>
    </section>
  );
}
