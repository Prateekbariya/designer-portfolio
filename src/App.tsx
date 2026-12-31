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
import { FmcgSection } from './components/sections/FmcgSection';
import { BrandingSection } from './components/sections/BrandingSection';
import { OutdoorSection } from './components/sections/OutdoorSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { ContactSection } from './components/sections/ContactSection';
import { ProjectModal } from './components/ui/ProjectModal';
import { SocialLightbox } from './components/ui/SocialLightbox';
import { FuturisticChrome } from './components/ui/FuturisticChrome';
import { CommandPalette } from './components/ui/CommandPalette';
import { MarqueeStrip } from './components/ui/MarqueeStrip';
import { Preloader } from './components/ui/Preloader';
import { SmoothScrollProvider } from './components/ui/SmoothScrollProvider';
import { ScrollStage3D } from './components/ui/ScrollStage3D';
import { MobileGlassDock } from './components/ui/MobileGlassDock';
import { CookieBanner } from './components/ui/CookieBanner';
import { FloatingQuickActions } from './components/ui/FloatingQuickActions';
import { PrivacyModal } from './components/ui/PrivacyModal';
import {
  SocialGateModal,
  isSocialGateCompleted,
  type SocialTarget,
} from './components/ui/SocialGateModal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { initAnalytics } from './services/analyticsService';
import { CONSENT_EVENT_NAME, hasAnalyticsConsent } from './services/consentService';

const marqueeCapabilities = [
  'Pharmaceutical Packaging',
  'Nutraceutical Labels',
  'Luxury Cosmetics',
  'Social Media Creatives',
  'Brand Identity Systems',
  'Print-Ready Dielines',
  'Instagram Carousels',
  '3D Product Visualization',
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
  const [privacyModal, setPrivacyModal] = useState<{
    open: boolean;
    tab: 'notice' | 'preferences';
  }>({ open: false, tab: 'notice' });
  const [socialTarget, setSocialTarget] = useState<SocialTarget | null>(null);

  const openPrivacy = (tab: 'notice' | 'preferences' = 'notice') => {
    setPrivacyModal({ open: true, tab });
  };

  const handleSocialClick = (target: SocialTarget, e: React.MouseEvent<HTMLAnchorElement>) => {
    // Always open Behance directly so B2B/agency clients can inspect portfolio work immediately
    if (target.platform === 'Behance' || isSocialGateCompleted()) return;
    e.preventDefault();
    setSocialTarget(target);
  };

  const isAdminRoute =
    typeof window !== 'undefined' && window.location.pathname.startsWith('/admin');

  useEffect(() => {
    if (isAdminRoute) return;
    let cleanup: (() => void) | null = null;

    const syncAnalytics = () => {
      if (hasAnalyticsConsent()) {
        if (!cleanup) {
          cleanup = initAnalytics();
        }
      } else if (cleanup) {
        cleanup();
        cleanup = null;
      }
    };

    syncAnalytics();
    window.addEventListener(CONSENT_EVENT_NAME, syncAnalytics);

    return () => {
      window.removeEventListener(CONSENT_EVENT_NAME, syncAnalytics);
      if (cleanup) cleanup();
    };
  }, [isAdminRoute]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    const onContextMenu = (e: MouseEvent) => {
      if ((e.target as HTMLElement | null)?.tagName === 'IMG') {
        e.preventDefault();
      }
    };
    const onDragStart = (e: DragEvent) => {
      if ((e.target as HTMLElement | null)?.tagName === 'IMG') {
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('dragstart', onDragStart);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('dragstart', onDragStart);
    };
  }, []);

  const handleOpenProject = (project: ProjectItem, list: ProjectItem[]) => {
    setSelectedProject(project);
    setProjectList(list);
  };

  const handleOpenCreative = (creative: SocialCreativeItem, list: SocialCreativeItem[]) => {
    setSelectedCreative(creative);
    setCreativeList(list);
  };

  if (isAdminRoute) {
    return <AdminDashboard />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <Preloader />
        <div className="min-h-screen w-full overflow-x-clip bg-[#07090E] text-[#111318] pb-24 lg:pb-0">
          <FuturisticChrome />
          <Navbar
            onOpenCommandPalette={() => setPaletteOpen(true)}
            onSocialClick={handleSocialClick}
          />
          <main>
            <HeroSection />
            <MarqueeStrip items={marqueeCapabilities} dark />
            <ScrollStage3D>
              <AboutSection />
            </ScrollStage3D>
            <PortfolioOverview />
            <ScrollStage3D>
              <PharmaceuticalSection onSelectProject={handleOpenProject} />
            </ScrollStage3D>
            <ScrollStage3D>
              <NutraceuticalSection onSelectProject={handleOpenProject} />
            </ScrollStage3D>
            <ScrollStage3D>
              <CosmeticsSection onSelectProject={handleOpenProject} />
            </ScrollStage3D>
            <ScrollStage3D>
              <FmcgSection onSelectProject={handleOpenProject} />
            </ScrollStage3D>
            <ScrollStage3D>
              <BrandingSection onSelectProject={handleOpenProject} />
            </ScrollStage3D>
            <ScrollStage3D>
              <SocialMediaSection onSelectCreative={handleOpenCreative} />
            </ScrollStage3D>
            <ScrollStage3D>
              <OutdoorSection onSelectProject={handleOpenProject} />
            </ScrollStage3D>
            <MarqueeStrip items={marqueeSoftware} dark reverse />
            <ScrollStage3D>
              <ProcessSection />
            </ScrollStage3D>
            <ScrollStage3D>
              <ExperienceSection />
            </ScrollStage3D>
            <ScrollStage3D>
              <TestimonialsSection />
            </ScrollStage3D>
            <ContactSection onOpenPrivacy={openPrivacy} />
          </main>
          <Footer onOpenPrivacy={openPrivacy} onSocialClick={handleSocialClick} />

          <MobileGlassDock onOpenCommandPalette={() => setPaletteOpen(true)} />
          <CookieBanner onOpenPrivacy={openPrivacy} />
          <FloatingQuickActions />
          <PrivacyModal
            open={privacyModal.open}
            initialTab={privacyModal.tab}
            onClose={() => setPrivacyModal((prev) => ({ ...prev, open: false }))}
          />
          <SocialGateModal target={socialTarget} onClose={() => setSocialTarget(null)} />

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
