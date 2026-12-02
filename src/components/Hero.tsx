import {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowRight, Download, Github, Linkedin, Mail} from 'lucide-react';
import {PROFILE} from '../data/portfolioData';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  const infoItems = [
    {label: 'Education', value: 'B.E. CSE'},
    {label: 'College', value: PROFILE.college},
    {label: 'CGPA', value: PROFILE.cgpa, mono: true},
    {label: 'Graduation', value: PROFILE.expectedGraduation, mono: true},
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle Midnight Blue & Silver Ambient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-[400px] w-[400px] rounded-full bg-[#8BA7C9]/8 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-1/6 h-[360px] w-[360px] rounded-full bg-[#DCE3EC]/6 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#AAB7C8]">
              <span>{PROFILE.department}</span>
              <span className="mx-2 text-[#40536B]" aria-hidden="true">
                ·
              </span>
              <span>{PROFILE.location}</span>
            </p>

            <div className="space-y-3">
              <p className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#DCE3EC]">
                Hi, I&apos;m{' '}
                <span className="bg-gradient-to-r from-[#DCE3EC] via-[#F5F7FA] to-[#8BA7C9] bg-clip-text text-transparent">
                  {PROFILE.shortName}
                </span>
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.1] text-[#F5F7FA] text-balance">
                <span className="bg-gradient-to-r from-[#F5F7FA] via-[#DCE3EC] to-[#8BA7C9] bg-clip-text text-transparent">
                  {PROFILE.title}
                </span>
              </h1>
            </div>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#AAB7C8]">
              {PROFILE.heroDescription}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8BA7C9] to-[#A6BED8] px-6 py-3.5 text-sm font-semibold text-[#172337] shadow-lg shadow-[#0D1522]/45 hover:from-[#9EB7D4] hover:to-[#DCE3EC] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BA7C9]"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Roshan_Parveen_S_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-[#40536B] bg-[#22334B]/70 px-6 py-3.5 text-sm font-semibold text-[#F5F7FA] hover:border-[#8BA7C9] hover:bg-[#263951] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BA7C9]"
              >
                <Download className="h-4 w-4 text-[#8BA7C9]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#40536B] bg-[#22334B] text-[#AAB7C8] hover:border-[#8BA7C9] hover:text-[#DCE3EC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BA7C9]"
              >
                <Github className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#40536B] bg-[#22334B] text-[#AAB7C8] hover:border-[#8BA7C9] hover:text-[#DCE3EC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BA7C9]"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                aria-label="Go to Contact Section"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#40536B] bg-[#22334B] text-[#AAB7C8] hover:border-[#8BA7C9] hover:text-[#DCE3EC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BA7C9]"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>

              <span className="ml-2 text-xs text-[#AAB7C8]">
                Open to Internships &amp; Software Engineering Opportunities
              </span>
            </div>
          </motion.div>

          {/* Right Column: Actual Uploaded Photograph in Subtle Silver-Blue Frame */}
          <motion.div
            initial={{opacity: 0, scale: 0.97}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
              {/* Subtle Silver-Blue Ambient Depth */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#8BA7C9]/15 via-[#263951]/25 to-[#DCE3EC]/12 blur-xl"
              />

              {/* Subtle Silver-Blue Border Ring */}
              <div className="relative rounded-full p-[3px] bg-gradient-to-br from-[#DCE3EC]/80 via-[#8BA7C9]/65 to-[#40536B] shadow-2xl shadow-[#0D1522]/65">
                <div className="relative aspect-square w-full overflow-hidden rounded-full bg-[#22334B] ring-1 ring-[#F5F7FA]/10">
                  {!imgError ? (
                    <img
                      src={PROFILE.photoPath}
                      alt="Roshan Parveen S portrait"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#263951] p-6 text-center">
                      <span className="font-display text-4xl font-bold text-[#DCE3EC]">RP</span>
                      <span className="mt-2 text-sm text-[#F5F7FA]">{PROFILE.shortName}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Academic Profile Strip */}
        <motion.div
          initial={{opacity: 0, y: 12}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1]}}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#40536B] bg-[#40536B] sm:grid-cols-4 shadow-lg shadow-[#0D1522]/40"
        >
          {infoItems.map((item) => (
            <div key={item.label} className="bg-[#22334B] px-5 py-4 sm:px-6 sm:py-5">
              <dt className="text-xs font-medium text-[#8BA7C9]">{item.label}</dt>
              <dd
                className={`mt-1.5 text-sm sm:text-base font-semibold text-[#F5F7FA] ${
                  item.mono ? 'font-mono tabular-nums' : ''
                }`}
              >
                {item.value}
              </dd>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
