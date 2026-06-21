import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { AchievementsSection } from '../components/AchievementsSection';
import { GithubSection } from '../components/GithubSection';
import { ContactSection } from '../components/ContactSection';

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,rgba(140,59,255,0.18),transparent_40%)]" />
      <div className="pointer-events-none absolute right-0 top-16 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-24 px-6 py-10 sm:px-10 lg:px-12">
        <HeroSection />
        <div className="space-y-24">
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <AchievementsSection />
          <GithubSection />
          <ContactSection />
        </div>
      </div>
    </main>
  );
}
