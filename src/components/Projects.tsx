import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  FolderGit2,
  Github,
  Layers,
  Lock,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import {PROJECTS, type ProjectItem} from '../data/portfolioData';

function ProjectVisualPreview({
  type,
  compact = false,
}: {
  type: ProjectItem['previewType'];
  compact?: boolean;
}) {
  if (type === 'cybertrace') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#131E30] via-[#172337] to-[#263951] p-4 sm:p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#40536B] pb-2.5">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-3.5 w-3.5 text-[#8BA7C9]" aria-hidden="true" />
            <span className="font-display text-xs font-semibold text-[#F5F7FA]">
              CYBERTRACE AI · Attack Graph
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#DCE3EC]">Incident Reconstruction</span>
        </div>

        <div className="my-3 space-y-2.5">
          <div className="flex items-center justify-between gap-1.5 rounded-lg border border-[#40536B] bg-[#172337]/85 px-3 py-2.5">
            <div className="rounded border border-[#8BA7C9]/45 bg-[#263951] px-2 py-1 text-[10px] font-mono text-[#F5F7FA]">
              Entry Vector
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-[#8BA7C9]/60 to-[#DCE3EC]/60" />
            <div className="rounded border border-[#DCE3EC]/40 bg-[#263951] px-2 py-1 text-[10px] font-mono text-[#F5F7FA]">
              Evidence Log
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-[#DCE3EC]/60 to-[#8BA7C9]/60" />
            <div className="rounded border border-[#8BA7C9]/45 bg-[#263951] px-2 py-1 text-[10px] font-mono text-[#DCE3EC]">
              Simulation
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-[#40536B] bg-[#172337]/80 p-2">
              <div className="text-[10px] text-[#AAB7C8]">Timeline</div>
              <div className="mt-1 h-1.5 w-4/5 rounded bg-[#8BA7C9]/65" />
            </div>
            <div className="rounded-lg border border-[#40536B] bg-[#172337]/80 p-2">
              <div className="text-[10px] text-[#AAB7C8]">Audit Logs</div>
              <div className="mt-1 h-1.5 w-3/4 rounded bg-[#DCE3EC]/65" />
            </div>
            <div className="rounded-lg border border-[#40536B] bg-[#172337]/80 p-2">
              <div className="text-[10px] text-[#AAB7C8]">Defense Path</div>
              <div className="mt-1 h-1.5 w-5/6 rounded bg-[#8BA7C9]/50" />
            </div>
          </div>
        </div>

        {!compact && (
          <div className="rounded-lg border border-[#40536B] bg-[#172337]/90 p-3 text-xs text-[#AAB7C8]">
            Reconstructs attack paths with React Flow, visualizes threat metrics via Recharts, and
            tracks governance audit logs.
          </div>
        )}
      </div>
    );
  }

  if (type === 'careerpilot') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#131E30] via-[#172337] to-[#263951] p-4 sm:p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#40536B] pb-2.5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-[#8BA7C9]" aria-hidden="true" />
            <span className="font-display text-xs font-semibold text-[#F5F7FA]">
              CAREERPILOT AI · Placement Suite
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#DCE3EC]">Gemini Powered</span>
        </div>

        <div className="my-3 grid grid-cols-12 gap-2.5">
          <div className="col-span-7 rounded-lg border border-[#40536B] bg-[#172337]/85 p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#8BA7C9]">AI Resume Analyzer</span>
              <Activity className="h-3 w-3 text-[#DCE3EC]" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-5/6 rounded bg-[#8BA7C9]/60" />
              <div className="h-1.5 w-3/4 rounded bg-[#DCE3EC]/55" />
              <div className="h-1.5 w-2/3 rounded bg-[#40536B]" />
            </div>
            <div className="pt-1 flex gap-1.5 text-[9px] font-mono text-[#AAB7C8]">
              <span className="rounded bg-[#263951] px-1.5 py-0.5 border border-[#40536B]">
                Skill Gap
              </span>
              <span className="rounded bg-[#263951] px-1.5 py-0.5 border border-[#40536B]">
                Roadmap
              </span>
            </div>
          </div>

          <div className="col-span-5 rounded-lg border border-[#40536B] bg-[#172337]/85 p-3 flex flex-col justify-between">
            <div className="text-[11px] font-semibold text-[#DCE3EC]">Mock Interview</div>
            <div className="mt-2 flex items-end gap-1.5 h-10">
              <div className="w-1/4 h-5 rounded-t bg-[#40536B]" />
              <div className="w-1/4 h-7 rounded-t bg-[#DCE3EC]/65" />
              <div className="w-1/4 h-6 rounded-t bg-[#8BA7C9]/55" />
              <div className="w-1/4 h-9 rounded-t bg-[#8BA7C9]/85" />
            </div>
          </div>
        </div>

        {!compact && (
          <div className="rounded-lg border border-[#40536B] bg-[#172337]/90 p-3 text-xs text-[#AAB7C8]">
            Integrates Express.js and Google Gemini AI for resume scoring, job matching, skill-gap
            analysis, and mock interview evaluation.
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#131E30] via-[#172337] to-[#263951] p-4 sm:p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-[#40536B] pb-2.5">
        <div className="flex items-center gap-2">
          <Lock className="h-3.5 w-3.5 text-[#8BA7C9]" aria-hidden="true" />
          <span className="font-display text-xs font-semibold text-[#F5F7FA]">
            Secure Exam Paper Workflow
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#DCE3EC]">AES-GCM · SHA-256</span>
      </div>

      <div className="my-3 grid grid-cols-12 gap-2.5">
        <div className="col-span-6 rounded-lg border border-[#40536B] bg-[#172337]/85 p-3 space-y-2">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#8BA7C9]">
            <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>AES-GCM Encryption</span>
          </div>
          <div className="font-mono text-[10px] leading-relaxed text-[#AAB7C8] break-all">
            U2FsdGVkX19xK8mP...
          </div>
          <div className="text-[10px] text-[#DCE3EC]">Plaintext → Protected Ciphertext</div>
        </div>

        <div className="col-span-6 rounded-lg border border-[#40536B] bg-[#172337]/85 p-3 space-y-2">
          <div className="text-[11px] font-semibold text-[#DCE3EC]">SHA-256 Integrity</div>
          <div className="font-mono text-[10px] text-[#8BA7C9] truncate">
            9F86D081884C7D65...
          </div>
          <div className="text-[10px] text-[#AAB7C8]">Hash Match &amp; Tamper Check</div>
        </div>
      </div>

      {!compact && (
        <div className="rounded-lg border border-[#40536B] bg-[#172337]/90 p-3 text-xs text-[#AAB7C8]">
          Author and preview exam papers, encrypt questions with AES-GCM 256-bit, and verify
          tamper resistance via SHA-256 hashing.
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="relative py-20 sm:py-24 border-t border-[#40536B] bg-[#22334B]/45">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#8BA7C9]">My Projects</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FA] text-balance">
            Featured GitHub engineering &amp; AI security builds
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#AAB7C8]">
            Explore source repositories, architectural modules, and technology stacks across my
            cybersecurity and AI-enabled applications.
          </p>
        </div>

        {/* 1-col mobile, 2-col tablet, 3-col desktop */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-60px'}}
              transition={{duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1]}}
              className="glass-surface group flex h-full flex-col overflow-hidden rounded-2xl border border-[#40536B] shadow-lg shadow-[#0E1624]/40 transition-all duration-200 hover:border-[#8BA7C9]/70 hover:-translate-y-1"
            >
              {/* Thumbnail Preview Container */}
              <div className="h-48 w-full border-b border-[#40536B]">
                <ProjectVisualPreview type={project.previewType} compact />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium">
                    <span className="font-mono tabular-nums text-[#8BA7C9]">
                      Project {project.number}
                    </span>
                    <span className="text-[#DCE3EC] truncate">{project.category}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#F5F7FA] group-hover:text-[#DCE3EC] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#AAB7C8]">{project.summary}</p>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#40536B]">
                  {/* Technology Stack Tags */}
                  <div className="flex flex-wrap gap-1.5" aria-label="Technology stack">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#40536B] bg-[#172337]/80 px-2 py-1 text-[11px] font-medium text-[#DCE3EC]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#8BA7C9] to-[#A6BED8] px-3.5 py-2 text-xs font-semibold text-[#172337] shadow-sm hover:from-[#A6BED8] hover:to-[#DCE3EC] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BA7C9]"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View on GitHub</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#40536B] bg-[#172337] px-3 py-2 text-xs font-semibold text-[#F5F7FA] hover:border-[#8BA7C9]/60 transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#40536B] bg-[#172337]/80 px-3 py-2 text-xs font-medium text-[#F5F7FA] hover:border-[#8BA7C9]/60 hover:text-[#DCE3EC] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BA7C9]"
                    >
                      <Layers className="h-3.5 w-3.5 text-[#8BA7C9]" aria-hidden="true" />
                      <span>Modules</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1624]/82 backdrop-blur-sm p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#40536B] bg-[#22334B] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#40536B] pb-4">
              <div>
                <p className="text-xs font-medium text-[#8BA7C9]">
                  <span className="font-mono tabular-nums">Project {selectedProject.number}</span>
                  <span className="mx-2 text-[#40536B]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#DCE3EC]">{selectedProject.subtitle}</span>
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-[#F5F7FA]"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="rounded-lg border border-[#40536B] bg-[#263951] p-2 text-[#AAB7C8] hover:text-[#F5F7FA] hover:border-[#8BA7C9]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BA7C9]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div className="overflow-hidden rounded-xl border border-[#40536B]">
                <ProjectVisualPreview type={selectedProject.previewType} />
              </div>

              <div className="space-y-2">
                <h4 className="font-display text-base font-semibold text-[#F5F7FA]">Overview</h4>
                <p className="text-sm sm:text-base leading-relaxed text-[#AAB7C8]">
                  {selectedProject.overview}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-display text-base font-semibold text-[#F5F7FA]">
                  Implemented Modules &amp; Functionality
                </h4>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-lg border border-[#40536B] bg-[#263951]/80 p-3 text-sm text-[#F5F7FA]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 text-[#8BA7C9] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-4 border-t border-[#40536B] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-medium text-[#DCE3EC]">Technology Stack</p>
                  <p className="mt-1 text-sm text-[#F5F7FA]">
                    {selectedProject.technologies.join(' · ')}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#40536B] bg-[#263951] px-4 py-2 text-xs font-semibold text-[#F5F7FA] hover:border-[#8BA7C9]/60 transition-colors"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#8BA7C9] to-[#A6BED8] px-4 py-2 text-xs font-semibold text-[#172337] hover:from-[#A6BED8] hover:to-[#DCE3EC] transition-all"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View on GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
