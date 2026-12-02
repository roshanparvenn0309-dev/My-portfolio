import {useState} from 'react';
import {motion} from 'motion/react';
import {GraduationCap, MapPin, Target} from 'lucide-react';
import {PROFILE} from '../data/portfolioData';

export default function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="relative py-20 sm:py-24 border-t border-[#40536B] bg-[#22334B]/45">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#8BA7C9]">About Me</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FA] text-balance">
            Building a strong foundation in software engineering and intelligent systems
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait Column */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#40536B] bg-[#263951] p-3 shadow-lg shadow-[#0E1624]/45">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#172337]">
                {!imgError ? (
                  <img
                    src={PROFILE.photoPath}
                    alt="Roshan Parveen S — B.E. Computer Science and Engineering"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#22334B] text-[#AAB7C8]">
                    {PROFILE.shortName}
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#172337]/92 via-[#172337]/45 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-base font-semibold text-[#F5F7FA]">
                    {PROFILE.fullName}
                  </p>
                  <p className="mt-0.5 text-xs text-[#DCE3EC]">
                    {PROFILE.degree} · {PROFILE.department}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Narrative & Academic Details Column */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-5 text-base leading-relaxed text-[#AAB7C8]">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Structured Highlight Blocks */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-4 border-t border-[#40536B]">
              <div className="glass-surface rounded-xl border border-[#40536B] p-5 shadow-md shadow-[#0E1624]/35">
                <div className="flex items-center gap-2.5 text-[#8BA7C9]">
                  <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-sm font-semibold text-[#F5F7FA]">
                    Academic Profile
                  </h3>
                </div>
                <p className="mt-2.5 text-sm text-[#F5F7FA]">{PROFILE.college}</p>
                <p className="mt-1 text-xs text-[#DCE3EC] font-mono tabular-nums">
                  CGPA {PROFILE.cgpa} · Class of {PROFILE.expectedGraduation}
                </p>
              </div>

              <div className="glass-surface rounded-xl border border-[#40536B] p-5 shadow-md shadow-[#0E1624]/35">
                <div className="flex items-center gap-2.5 text-[#DCE3EC]">
                  <Target className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-sm font-semibold text-[#F5F7FA]">
                    Career Goal
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#AAB7C8]">
                  {PROFILE.careerGoal}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#DCE3EC]">
              <MapPin className="h-3.5 w-3.5 text-[#8BA7C9] shrink-0" aria-hidden="true" />
              <span>Based in {PROFILE.location}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
