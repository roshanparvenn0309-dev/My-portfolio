import {motion} from 'motion/react';
import {Award, BookOpen, Code, Compass, Trophy} from 'lucide-react';
import {ACHIEVEMENTS} from '../data/portfolioData';

function renderAchievementIcon(id: string) {
  const cls = 'h-4 w-4 text-[#8BA7C9]';
  switch (id) {
    case 'hexawave':
      return <Compass className={cls} aria-hidden="true" />;
    case 'tagore-quiz':
      return <Trophy className={cls} aria-hidden="true" />;
    case 'hackathon':
      return <Code className={cls} aria-hidden="true" />;
    case 'continuous-learning':
      return <BookOpen className={cls} aria-hidden="true" />;
    default:
      return <Award className={cls} aria-hidden="true" />;
  }
}

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-20 sm:py-24 border-t border-[#40536B]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#8BA7C9]">
            Achievements &amp; Activities
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FA] text-balance">
            Technical events, hackathons, and continuous learning
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-60px'}}
              transition={{duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1]}}
              className={`glass-surface rounded-2xl border border-[#40536B] p-6 shadow-lg shadow-[#0E1624]/35 flex flex-col justify-between transition-all duration-200 hover:border-[#8BA7C9]/65 hover:-translate-y-0.5 ${
                idx === ACHIEVEMENTS.length - 1 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#8BA7C9]">
                    {item.category}
                    <span className="mx-2 text-[#40536B]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#DCE3EC]">{item.venue}</span>
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#40536B] bg-[#172337] shrink-0">
                    {renderAchievementIcon(item.id)}
                  </div>
                </div>

                <h3 className="font-display text-lg font-bold text-[#F5F7FA]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#AAB7C8]">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
