'use client';

import { useState, useEffect } from 'react';
import BioSection from '@/components/bio-section';
import ExperienceTimeline from '@/components/experience-timeline';
import ProfileHeader from '@/components/profile-header';
import Section1 from '@/components/section1';
import Section2 from '@/components/section2';
import Section3 from '@/components/section3';
import Section4 from '@/components/section4';
import SkillsShowcase from '@/components/skills-showcase';
import SocialLinks from '@/components/social-links';
import StickyHeader from '@/components/sticky-header';

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-background text-foreground">
      <StickyHeader
        className={isScrolled ? 'translate-y-0' : '-translate-y-full'}
      />
      <ProfileHeader
        className="w-full min-h-screen flex flex-col justify-center fade-in-section opacity-0"
        style={{ animationDelay: '0.1s' }}
      />
      <div className="w-full p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
        <main className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <div className="flex flex-col gap-8">
            <div
              className="fade-in-section opacity-0"
              style={{ animationDelay: '0.2s' }}
            >
              <BioSection />
            </div>
            <div
              className="fade-in-section opacity-0"
              style={{ animationDelay: '0.4s' }}
            >
              <ExperienceTimeline />
            </div>
          </div>
          <div className="flex flex-col gap-8">
            <div
              className="fade-in-section opacity-0"
              style={{ animationDelay: '0.3s' }}
            >
              <SkillsShowcase />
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
          </div>
        </main>
        <SocialLinks
          className="mt-12 fade-in-section opacity-0 w-full border-t border-border py-6"
          style={{ animationDelay: '0.9s' }}
          showCopyright
        />
      </div>
    </div>
  );
}
