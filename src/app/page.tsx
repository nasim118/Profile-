import BioSection from '@/components/bio-section';
import ExperienceTimeline from '@/components/experience-timeline';
import ProfileHeader from '@/components/profile-header';
import Section1 from '@/components/section1';
import Section2 from '@/components/section2';
import Section3 from '@/components/section3';
import Section4 from '@/components/section4';
import SkillsShowcase from '@/components/skills-showcase';
import SocialLinks from '@/components/social-links';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-background text-foreground">
      <ProfileHeader
        className="w-full min-h-screen flex flex-col justify-center fade-in-section opacity-0"
        style={{ animationDelay: '0.1s' }}
      />
      <div className="w-full p-4 sm:p-6 md:p-8">
        <main className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <div
            className="md:col-span-2 fade-in-section opacity-0"
            style={{ animationDelay: '0.2s' }}
          >
            <BioSection />
          </div>
          <div
            className="fade-in-section opacity-0"
            style={{ animationDelay: '0.3s' }}
          >
            <SkillsShowcase />
          </div>
          <div
            className="fade-in-section opacity-0"
            style={{ animationDelay: '0.4s' }}
          >
            <ExperienceTimeline />
          </div>
          <div
            className="fade-in-section opacity-0"
            style={{ animationDelay: '0.5s' }}
          >
            <Section1 />
          </div>
          <div
            className="fade-in-section opacity-0"
            style={{ animationDelay: '0.6s' }}
          >
            <Section2 />
          </div>
          <div
            className="fade-in-section opacity-0"
            style={{ animationDelay: '0.7s' }}
          >
            <Section3 />
          </div>
          <div
            className="fade-in-section opacity-0"
            style={{ animationDelay: '0.8s' }}
          >
            <Section4 />
          </div>
        </main>
        <SocialLinks
          className="mt-12 fade-in-section opacity-0"
          style={{ animationDelay: '0.9s' }}
        />
      </div>
    </div>
  );
}
