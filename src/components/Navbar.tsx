import {useEffect, useState} from 'react';
import {Download, Menu, X} from 'lucide-react';
import {PROFILE} from '../data/portfolioData';

const NAV_LINKS = [
  {id: 'about', label: 'About', href: '#about'},
  {id: 'skills', label: 'Skills', href: '#skills'},
  {id: 'projects', label: 'Projects', href: '#projects'},
  {id: 'certifications', label: 'Certifications', href: '#certifications'},
  {id: 'contact', label: 'Contact', href: '#contact'},
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = ['home', 'about', 'skills', 'projects', 'certifications', 'experience', 'achievements', 'contact'];
      const scrollPos = window.scrollY + 120;
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#172337]/92 backdrop-blur-md border-b border-[#40536B]'
          : 'bg-[#172337]/72 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#F5F7FA] hover:text-[#DCE3EC] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BA7C9] rounded-md px-1"
        >
          {PROFILE.shortName}
        </a>

        {/* Zone 2: Clean Single-Line Nav Links with Active Section Highlight */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-gradient-to-r after:from-[#8BA7C9] after:to-[#DCE3EC] after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BA7C9] rounded ${
                  isActive
                    ? 'text-[#DCE3EC] after:scale-x-100'
                    : 'text-[#AAB7C8] hover:text-[#F5F7FA] after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PROFILE.resumePath}
            download="Roshan_Parveen_S_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#8BA7C9] to-[#A6BED8] px-4 py-2 text-xs font-semibold text-[#172337] shadow-sm shadow-[#0D1522]/45 hover:from-[#9EB7D4] hover:to-[#DCE3EC] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BA7C9]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#40536B] bg-[#22334B] p-2.5 text-[#F5F7FA] hover:border-[#8BA7C9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BA7C9] min-h-[44px] min-w-[44px]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#40536B] bg-[#22334B]/98 backdrop-blur-lg px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#263951] text-[#DCE3EC]'
                    : 'text-[#AAB7C8] hover:bg-[#263951] hover:text-[#F5F7FA]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#experience"
            onClick={() => setMobileOpen(false)}
            className={`block rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
              activeSection === 'experience'
                ? 'bg-[#263951] text-[#DCE3EC]'
                : 'text-[#AAB7C8] hover:bg-[#263951] hover:text-[#F5F7FA]'
            }`}
          >
            Experience
          </a>
          <a
            href="#achievements"
            onClick={() => setMobileOpen(false)}
            className={`block rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
              activeSection === 'achievements'
                ? 'bg-[#263951] text-[#DCE3EC]'
                : 'text-[#AAB7C8] hover:bg-[#263951] hover:text-[#F5F7FA]'
            }`}
          >
            Achievements
          </a>
          <div className="pt-2">
            <a
              href={PROFILE.resumePath}
              download="Roshan_Parveen_S_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#8BA7C9] to-[#A6BED8] px-4 py-3 text-sm font-semibold text-[#172337]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
