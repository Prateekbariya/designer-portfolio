import React, { useEffect, useState } from 'react';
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
import { FuturisticChrome } from './components/ui/FuturisticChrome';
import { CommandPalette } from './components/ui/CommandPalette';
import { MarqueeStrip } from './components/ui/MarqueeStrip';
import { Preloader } from './components/ui/Preloader';
import { SmoothScrollProvider } from './components/ui/SmoothScrollProvider';

const marqueeCapabilities = [
  'Pharmaceutical Packaging',
  'Nutraceutical Labels',
  'Luxury Cosmetics',
  'Social Media Creatives',
  'Brand Identity Systems',
  'Print-Ready Dielines',
  'Instagram Carousels',
  'Product Visualization',
];

const marqueeSoftware = [
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Adobe InDesign',
  'CorelDRAW',
  'CMYK Pre-Press',
  'Spot UV & Foil Specs',
  'Digital Ad Systems',
  'Packaging Architecture',
];

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [projectList, setProjectList] = useState<ProjectItem[]>([]);

  const [selectedCreative, setSelectedCreative] = useState<SocialCreativeItem | null>(null);
  const [creativeList, setCreativeList] = useState<SocialCreativeItem[]>([]);

  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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
      <SmoothScrollProvider>
        <Preloader />
        <div className="min-h-screen bg-[#0F1115] text-[#111318]">
        <FuturisticChrome />
        <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />
        <main>
          <HeroSection />
          <MarqueeStrip items={marqueeCapabilities} dark />
          <AboutSection />
          <PortfolioOverview />
          <PharmaceuticalSection onSelectProject={handleOpenProject} />
          <NutraceuticalSection onSelectProject={handleOpenProject} />
          <CosmeticsSection onSelectProject={handleOpenProject} />
          <SocialMediaSection onSelectCreative={handleOpenCreative} />
          <BrandingSection onSelectProject={handleOpenProject} />
          <MarqueeStrip items={marqueeSoftware} dark reverse />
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

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onOpenProject={handleOpenProject}
          onOpenCreative={handleOpenCreative}
        />
      </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
};

export default App;
