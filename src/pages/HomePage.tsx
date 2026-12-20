import React from 'react';
import { PageTransition } from '../components/PageTransition';
import { Hero } from '../components/Hero';
import { AboutStats } from '../components/AboutStats';
import { SelectedProjects } from '../components/SelectedProjects';
import { ExperienceTimeline } from '../components/ExperienceTimeline';
import { SkillsWall } from '../components/SkillsWall';
import { Education } from '../components/Education';
import { KindWords } from '../components/KindWords';
import { Contact } from '../components/Contact';

export const HomePage: React.FC = () => {
  return (
    <PageTransition>
      <main id="main-content">
        <Hero />
        <AboutStats />
        <SelectedProjects />
        <ExperienceTimeline />
        <SkillsWall />
        <Education />
        <KindWords />
        <Contact />
      </main>
    </PageTransition>
  );
};
