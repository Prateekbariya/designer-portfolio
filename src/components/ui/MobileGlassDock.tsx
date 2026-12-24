import React from 'react';
import { Home, Layers, Sparkles, Search, MessageCircle } from 'lucide-react';
import { useScrollSpy } from '../../hooks/useScrollSpy';

interface MobileGlassDockProps {
  onOpenCommandPalette: () => void;
}

const dockSections = ['home', 'portfolio', 'social-media', 'contact'] as const;

export const MobileGlassDock: React.FC<MobileGlassDockProps> = ({ onOpenCommandPalette }) => {
  const activeId = useScrollSpy(dockSections, 220);

  return (
    <nav
      aria-label="Mobile quick navigation dock"
      className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-24px)] max-w-[390px] px-2 py-2 rounded-full glass-dark-strong flex items-center justify-between"
    >
      <a
        href="#home"
        className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-full text-[10px] font-medium transition-colors ${
          activeId === 'home' ? 'bg-[#2563EB] text-white' : 'text-[#A3A8B4] hover:text-white'
        }`}
      >
        <Home className="w-4 h-4" />
        <span>Home</span>
      </a>

      <a
        href="#portfolio"
        className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-full text-[10px] font-medium transition-colors ${
          activeId === 'portfolio' ? 'bg-[#2563EB] text-white' : 'text-[#A3A8B4] hover:text-white'
        }`}
      >
        <Layers className="w-4 h-4" />
        <span>Work</span>
      </a>

      <button
        type="button"
        onClick={onOpenCommandPalette}
        aria-label="Search projects"
        className="flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-tr from-[#2563EB] to-[#38BDF8] text-white shadow-[0_0_20px_rgba(59,130,246,0.55)] cursor-pointer active:scale-95 transition-transform"
      >
        <Search className="w-4 h-4" />
      </button>

      <a
        href="#social-media"
        className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-full text-[10px] font-medium transition-colors ${
          activeId === 'social-media' ? 'bg-[#2563EB] text-white' : 'text-[#A3A8B4] hover:text-white'
        }`}
      >
        <Sparkles className="w-4 h-4" />
        <span>Social</span>
      </a>

      <a
        href="#contact"
        className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-full text-[10px] font-medium transition-colors ${
          activeId === 'contact' ? 'bg-[#2563EB] text-white' : 'text-[#A3A8B4] hover:text-white'
        }`}
      >
        <MessageCircle className="w-4 h-4" />
        <span>Talk</span>
      </a>
    </nav>
  );
};
