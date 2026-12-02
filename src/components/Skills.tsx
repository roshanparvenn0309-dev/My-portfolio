import {motion} from 'motion/react';
import {
  Boxes,
  Code2,
  Cpu,
  Figma,
  FileCode2,
  GitFork,
  Laptop,
  LayoutGrid,
  Palette,
  Puzzle,
  Terminal,
  Workflow,
  Wrench,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  type SkillCategory,
  type SkillItem,
} from '../data/portfolioData';

function renderCategoryIcon(iconKey: SkillCategory['iconKey']) {
  const cls = 'h-5 w-5 text-[#8BA7C9]';
  switch (iconKey) {
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'design':
      return <Palette className={cls} aria-hidden="true" />;
    case 'concepts':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'tools':
      return <Wrench className={cls} aria-hidden="true" />;
  }
}

function renderSkillIcon(iconKey: SkillItem['iconKey']) {
  const cls = 'h-4 w-4 text-[#DCE3EC] shrink-0';
  switch (iconKey) {
    case 'c':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'python':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'java':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'figma':
      return <Figma className={cls} aria-hidden="true" />;
    case 'wireframe':
      return <LayoutGrid className={cls} aria-hidden="true" />;
    case 'prototype':
      return <Workflow className={cls} aria-hidden="true" />;
    case 'ds':
      return <GitFork className={cls} aria-hidden="true" />;
    case 'oop':
      return <Boxes className={cls} aria-hidden="true" />;
    case 'solving':
      return <Puzzle className={cls} aria-hidden="true" />;
    case 'devcpp':
      return <FileCode2 className={cls} aria-hidden="true" />;
    case 'idle':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'notepad':
      return <FileCode2 className={cls} aria-hidden="true" />;
    case 'vscode':
      return <Laptop className={cls} aria-hidden="true" />;
  }
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24 border-t border-[#40536B]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#8BA7C9]">
            Technical Skills
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FA] text-balance">
            Programming languages, UI/UX design, core concepts, and tools
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#AAB7C8]">
            Skills and development environments documented directly from my academic coursework and
            project experience.
          </p>
        </div>

        {/* Four Modern Skill Category Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.article
              key={category.id}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-60px'}}
              transition={{duration: 0.4, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1]}}
              className="glass-surface group flex flex-col justify-between rounded-2xl border border-[#40536B] p-6 shadow-lg shadow-[#0E1624]/40 transition-all duration-200 hover:border-[#8BA7C9]/70 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-start gap-3.5 border-b border-[#40536B] pb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#40536B] bg-[#172337] group-hover:border-[#8BA7C9]/60 transition-colors shrink-0">
                    {renderCategoryIcon(category.iconKey)}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#F5F7FA] group-hover:text-[#DCE3EC] transition-colors">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm text-[#AAB7C8]">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#40536B]/85 bg-[#172337]/70 px-4 py-3 transition-colors hover:border-[#8BA7C9]/60"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {renderSkillIcon(skill.iconKey)}
                        <span className="text-sm font-medium text-[#F5F7FA] truncate">
                          {skill.name}
                        </span>
                      </div>
                      {skill.level && (
                        <span className="text-xs font-medium text-[#8BA7C9] whitespace-nowrap shrink-0">
                          {skill.level}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
