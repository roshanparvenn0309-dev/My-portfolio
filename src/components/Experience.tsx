import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {
  BarChart3,
  Briefcase,
  CheckCircle2,
  Cloud,
  Code2,
  ExternalLink,
  Eye,
  PenTool,
} from 'lucide-react';
import {COMPLETED_INTERNSHIPS, type CompletedInternship} from '../data/portfolioData';
import {
  formatFileSize,
  isSafeViewableCertificateUrl,
  subscribePublishedCertificates,
  type CertificateRecord,
} from '../services/certificateService';
import CertificateViewerModal from './CertificateViewerModal';

function renderDomainIcon(iconKey: CompletedInternship['iconKey']) {
  const cls = 'h-6 w-6 text-[#8BA7C9]';
  switch (iconKey) {
    case 'analytics':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={cls} aria-hidden="true" />;
    case 'design':
      return <PenTool className={cls} aria-hidden="true" />;
    case 'web':
      return <Code2 className={cls} aria-hidden="true" />;
  }
}

export default function Experience() {
  const [internshipCerts, setInternshipCerts] = useState<CertificateRecord[]>([]);
  const [viewerRecord, setViewerRecord] = useState<CertificateRecord | null>(null);

  useEffect(() => {
    const unsubscribe = subscribePublishedCertificates(
      (records) => setInternshipCerts(records),
      undefined,
      'Internship Certificate',
    );
    return () => unsubscribe();
  }, []);

  return (
    <section
      id="experience"
      className="relative py-20 sm:py-24 border-t border-[#40536B] bg-[#22334B]/45"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#8BA7C9]">
            Practical Exposure
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FA] text-balance">
            Internships &amp; Professional Experience
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#AAB7C8]">
            Completed internships across Data Analytics, Cloud Computing, UI/UX Design, and Web
            Development.
          </p>
        </div>

        {/* Four Distinct Completed Internship Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {COMPLETED_INTERNSHIPS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-60px'}}
              transition={{duration: 0.4, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1]}}
              className="glass-surface group flex flex-col justify-between rounded-2xl border border-[#40536B] p-6 shadow-lg shadow-[#0E1624]/40 transition-all duration-200 hover:border-[#8BA7C9]/70 hover:-translate-y-1"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#40536B] bg-[#172337] group-hover:border-[#8BA7C9]/60 transition-colors shrink-0">
                      {renderDomainIcon(item.iconKey)}
                    </div>
                    <div>
                      <p className="font-mono text-xs tabular-nums text-[#DCE3EC]">
                        Internship {item.number}
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#F5F7FA] group-hover:text-[#DCE3EC] transition-colors">
                        {item.organization}
                      </h3>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DCE3EC] shrink-0">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#8BA7C9]" aria-hidden="true" />
                    <span>{item.status}</span>
                  </span>
                </div>

                {/* Prominent Domain Display */}
                <div className="rounded-xl border border-[#40536B] bg-[#172337]/75 px-4 py-3">
                  <p className="text-[11px] font-medium text-[#AAB7C8]">Domain</p>
                  <p className="mt-0.5 font-display text-base font-semibold text-[#8BA7C9]">
                    {item.domain}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#AAB7C8]">{item.summary}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#40536B] flex items-center justify-between text-xs text-[#AAB7C8]">
                <span>{item.organization}</span>
                <span className="font-medium text-[#DCE3EC]">{item.domain}</span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Permanently Stored Internship Certificates from Firebase */}
        {internshipCerts.length > 0 && (
          <div className="mt-10 space-y-4">
            <p className="text-xs font-medium tracking-wide text-[#DCE3EC]">
              Verified Internship Certificates
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {internshipCerts.map((cert) => (
                <motion.article
                  key={cert.certificateId}
                  initial={{opacity: 0, y: 14}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, margin: '-60px'}}
                  transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                  className="glass-surface rounded-2xl border border-[#40536B] p-6 space-y-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#40536B] bg-[#172337] text-[#8BA7C9] shrink-0">
                        <Briefcase className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold text-[#F5F7FA] break-words">
                          {cert.title}
                        </h3>
                        <p className="text-xs font-medium text-[#8BA7C9]">
                          {cert.organization}
                          <span className="mx-2 text-[#40536B]" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-[#DCE3EC]">{formatFileSize(cert.fileSize)}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-start">
                      <button
                        type="button"
                        onClick={() => setViewerRecord(cert)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#8BA7C9] to-[#A6BED8] px-3.5 py-2 text-xs font-semibold text-[#172337] hover:from-[#A6BED8] hover:to-[#DCE3EC] transition-all"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View Certificate</span>
                      </button>

                      {isSafeViewableCertificateUrl(cert.downloadUrl) && (
                        <a
                          href={cert.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${cert.title} in new tab`}
                          title="Open in new tab"
                          className="inline-flex items-center justify-center rounded-lg border border-[#40536B] bg-[#22334B] p-2 text-[#DCE3EC] hover:border-[#8BA7C9] hover:text-[#F5F7FA] transition-colors"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>

      <CertificateViewerModal
        certificate={viewerRecord}
        onClose={() => setViewerRecord(null)}
      />
    </section>
  );
}
