import {Github, Linkedin, Lock} from 'lucide-react';
import {PROFILE} from '../data/portfolioData';

interface FooterProps {
  onOpenAdmin?: () => void;
}

export default function Footer({onOpenAdmin}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#40536B] bg-[#111B2B] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-base font-bold text-[#F5F7FA]">{PROFILE.shortName}</p>
          <p className="mt-1 text-xs text-[#AAB7C8]">
            {PROFILE.title} · {PROFILE.college}
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-6 text-xs text-[#AAB7C8]"
        >
          <a href="#about" className="hover:text-[#DCE3EC] transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-[#DCE3EC] transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-[#DCE3EC] transition-colors">
            Projects
          </a>
          <a href="#certifications" className="hover:text-[#DCE3EC] transition-colors">
            Certifications
          </a>
          <a href="#experience" className="hover:text-[#DCE3EC] transition-colors">
            Experience
          </a>
          <a href="#achievements" className="hover:text-[#DCE3EC] transition-colors">
            Achievements
          </a>
          <a href="#contact" className="hover:text-[#DCE3EC] transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-[#AAB7C8] hover:text-[#DCE3EC] transition-colors"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[#AAB7C8] hover:text-[#DCE3EC] transition-colors"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <span className="text-xs text-[#8BA7C9] tabular-nums">
            &copy; {currentYear} {PROFILE.shortName}
          </span>
          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              aria-label="Admin Certificate Portal"
              title="Portfolio Owner Sign-In"
              className="inline-flex items-center gap-1 rounded-md border border-[#40536B]/70 px-2 py-1 text-[11px] text-[#AAB7C8]/80 hover:border-[#8BA7C9] hover:text-[#DCE3EC] transition-colors"
            >
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>Admin</span>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
