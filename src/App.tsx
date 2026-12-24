import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { ProjectItem, SocialCreativeItem } from './types/portfolio';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { PortfolioOverview } from './components/sections/PortfolioOverview';
import { PharmaceuticalSection } from './components/sections/PharmaceuticalSection';
import { NutraceuticalSection } from './components/sections/NutraceuticalSection';
import { CosmeticsSection } from './components/sections/CosmeticsSection';
import { SocialMediaSection } from './components/sections/SocialMediaSection';
import { BrandingSection } from './components/sections/BrandingSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { ContactSection } from './components/sections/ContactSection';
import { ProjectModal } from './components/ui/ProjectModal';
import { SocialLightbox } from './components/ui/SocialLightbox';

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [projectList, setProjectList] = useState<ProjectItem[]>([]);

  const [selectedCreative, setSelectedCreative] = useState<SocialCreativeItem | null>(null);
  const [creativeList, setCreativeList] = useState<SocialCreativeItem[]>([]);

  const handleOpenProject = (project: ProjectItem, list: ProjectItem[]) => {
    setSelectedProject(project);
    setProjectList(list);
  };

  const handleOpenCreative = (creative: SocialCreativeItem, list: SocialCreativeItem[]) => {
    setSelectedCreative(creative);
    setCreativeList(list);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0F1115] text-[#111318]">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <PortfolioOverview />
          <PharmaceuticalSection onSelectProject={handleOpenProject} />
          <NutraceuticalSection onSelectProject={handleOpenProject} />
          <CosmeticsSection onSelectProject={handleOpenProject} />
          <SocialMediaSection onSelectCreative={handleOpenCreative} />
          <BrandingSection onSelectProject={handleOpenProject} />
          <ProcessSection />
          <ContactSection />
        </main>
        <Footer />

        <ProjectModal
          project={selectedProject}
          allProjects={projectList}
          onClose={() => setSelectedProject(null)}
          onNavigate={(project) => setSelectedProject(project)}
        />

        <SocialLightbox
          creative={selectedCreative}
          allCreatives={creativeList}
          onClose={() => setSelectedCreative(null)}
          onNavigate={(creative) => setSelectedCreative(creative)}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
