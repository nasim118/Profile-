import BioSection from '@/components/bio-section';
import ExperienceTimeline from '@/components/experience-timeline';
import ProfileHeader from '@/components/profile-header';
import SkillsShowcase from '@/components/skills-showcase';
import SocialLinks from '@/components/social-links';
import { cn } from '@/lib/utils';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <ProfileHeader
          className="fade-in-section opacity-0"
          style={{ animationDelay: '0.1s' }}
        />
        <main className="space-y-12 mt-12">
          <BioSection
            className="fade-in-section opacity-0"
            style={{ animationDelay: '0.2s' }}
          />
          <SkillsShowcase
            className="fade-in-section opacity-0"
            style={{ animationDelay: '0.3s' }}
          />
          <ExperienceTimeline
            className="fade-in-section opacity-0"
            style={{ animationDelay: '0.4s' }}
          />
        </main>
        <SocialLinks
          className="mt-12 fade-in-section opacity-0"
          style={{ animationDelay: '0.5s' }}
        />
      </div>
    </div>
  );
}
