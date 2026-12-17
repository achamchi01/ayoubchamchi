import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { DigitalGrowthSection } from '../components/DigitalGrowthSection';
import { SkillsSection } from '../components/SkillsSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { AchievementsSection } from '../components/AchievementsSection';
import { GithubSection } from '../components/GithubSection';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <Navbar />
      <main className="relative flex-1">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,rgba(59,197,172,0.16),transparent_42%)]" />
        <div className="pointer-events-none absolute right-0 top-16 h-72 w-72 rounded-full bg-brand-400/10 blur-3xl" />
        <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-8 sm:gap-24 sm:px-8 sm:py-12 lg:px-12">
          <HeroSection />
          <div className="space-y-16 sm:space-y-24">
            <AboutSection />
            <DigitalGrowthSection />
            <SkillsSection />
            <ProjectsSection />
            <AchievementsSection />
            <GithubSection />
            <ContactSection />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
