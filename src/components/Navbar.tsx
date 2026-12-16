import { useEffect, useState } from 'react';
import { LayoutGroup, motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Code2,
  FileText,
  Home,
  Mail,
  User,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

const DESKTOP_ICONS: Record<string, typeof Home> = {
  home: Home,
  about: User,
  skills: Code2,
  projects: Briefcase,
  certifications: Award,
  resume: FileText,
  contact: Mail,
};

const MOBILE_TOP_NAV_ITEMS = [
  { id: 'about', label: 'About', icon: User },
  { id: 'contact', label: 'Contact', icon: Mail },
] as const;

const MOBILE_DOCK_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: Briefcase },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'resume', label: 'Resume', icon: FileText },
] as const;

const MOBILE_DOCK_IDS = new Set<string>(MOBILE_DOCK_ITEMS.map((i) => i.id));

export function Navbar({ activeSection }: NavbarProps) {
  const [dockActive, setDockActive] = useState<string>('home');

  useEffect(() => {
    if (MOBILE_DOCK_IDS.has(activeSection)) {
      setDockActive(activeSection);
    }
  }, [activeSection]);

  const handleNavClick = (id: string) => {
    if (MOBILE_DOCK_IDS.has(id)) {
      setDockActive(id);
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Bar */}
      <header className="sticky top-0 z-50 border-b border-white/[0.1] bg-[#060a14]/65 shadow-[0_8px_30px_rgba(0,0,0,0.3)] backdrop-blur-2xl backdrop-saturate-150">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex items-center focus:outline-none"
            aria-label={PROFILE.brand}
          >
            <img
              src="/assets/logo.png"
              alt={PROFILE.brand}
              className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </a>

          {/* Desktop Navigation (usual full top bar on md+) */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = DESKTOP_ICONS[item.id] ?? Home;
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Mobile Top Navigation: About & Contact only */}
          <nav className="flex items-center gap-2 md:hidden" aria-label="Mobile top navigation">
            {MOBILE_TOP_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'border border-cyan-300/40 bg-gradient-to-r from-cyan-500/30 via-blue-500/35 to-purple-500/30 text-white shadow-[0_0_16px_rgba(56,189,248,0.28)]'
                      : 'border border-white/10 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1] hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile-Only Floating Icon Glass Menu Bar with Sliding Gradient Oval */}
      <LayoutGroup id="floating-dock">
        <motion.nav
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Mobile section menu"
          className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2.25rem)] max-w-[360px] -translate-x-1/2 rounded-full border border-white/15 bg-gradient-to-r from-[#0d172a]/85 via-[#121e38]/80 to-[#0d172a]/85 p-2 shadow-[0_14px_40px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl backdrop-saturate-150 md:hidden"
        >
          <div className="grid grid-cols-5 items-center gap-1.5">
            {MOBILE_DOCK_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = dockActive === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-label={item.label}
                  title={item.label}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative flex h-11 w-full items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 active:scale-95 ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-cyan-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dock-oval-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                      className="absolute inset-0 rounded-full border border-cyan-300/45 bg-gradient-to-r from-cyan-500/35 via-blue-500/40 to-purple-500/35 shadow-[0_0_18px_rgba(56,189,248,0.35),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md"
                    />
                  )}
                  <Icon
                    className={`relative z-10 h-[19px] w-[19px] transition-colors ${
                      isActive ? 'text-cyan-200 drop-shadow-[0_0_6px_rgba(103,232,249,0.7)]' : ''
                    }`}
                  />
                </a>
              );
            })}
          </div>
        </motion.nav>
      </LayoutGroup>
    </>
  );
}
