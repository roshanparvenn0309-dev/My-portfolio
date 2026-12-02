import {useEffect, useMemo, useState} from 'react';
import {motion} from 'motion/react';
import {
  Award,
  ExternalLink,
  Eye,
  FileText,
  ImageOff,
} from 'lucide-react';
import {
  BUNDLED_CERTIFICATES,
  CERTIFICATE_CATEGORIES,
  formatFileSize,
  isSafeViewableCertificateUrl,
  subscribePublishedCertificates,
  type CertificateCategory,
  type CertificateRecord,
} from '../services/certificateService';
import CertificateViewerModal from './CertificateViewerModal';

function CertificatePreviewThumb({certificate}: {certificate: CertificateRecord}) {
  const [imgFailed, setImgFailed] = useState(false);
  const validUrl = isSafeViewableCertificateUrl(certificate.downloadUrl);

  if (certificate.mimeType === 'application/pdf') {
    return (
      <div className="flex h-40 w-full flex-col items-center justify-center gap-2 rounded-xl border border-[#40536B] bg-[#172337]/85 p-4 text-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#40536B] bg-[#22334B] text-[#8BA7C9]">
          <FileText className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="text-xs font-semibold text-[#DCE3EC]">PDF Document</span>
        <span className="max-w-full truncate text-[11px] text-[#AAB7C8]">
          {certificate.fileName}
        </span>
      </div>
    );
  }

  if (!validUrl || imgFailed) {
    return (
      <div className="flex h-40 w-full flex-col items-center justify-center gap-2 rounded-xl border border-[#40536B] bg-[#172337]/85 p-4 text-center">
        <ImageOff className="h-6 w-6 text-[#AAB7C8]" aria-hidden="true" />
        <span className="text-xs text-[#AAB7C8]">Preview unavailable</span>
      </div>
    );
  }

  return (
    <div className="h-40 w-full overflow-hidden rounded-xl border border-[#40536B] bg-[#172337]/85">
      <img
        src={certificate.downloadUrl}
        alt={`${certificate.title} preview`}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </div>
  );
}

export default function Certifications() {
  const [firebaseCertificates, setFirebaseCertificates] = useState<CertificateRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<'All' | CertificateCategory>('All');
  const [viewerTarget, setViewerTarget] = useState<CertificateRecord | null>(null);

  useEffect(() => {
    const unsubscribe = subscribePublishedCertificates(
      (records) => {
        setFirebaseCertificates(records);
        setLoading(false);
        setLoadError(null);
      },
      (errMessage) => {
        setLoadError(errMessage);
        setLoading(false);
      },
    );
    return () => unsubscribe();
  }, []);

  const certificates = useMemo(() => {
    const seenIds = new Set(firebaseCertificates.map((c) => c.certificateId));
    const seenTitleOrg = new Set(
      firebaseCertificates.map(
        (c) => `${c.title.trim().toLowerCase()}::${c.organization.trim().toLowerCase()}`,
      ),
    );
    const remainingBundled = BUNDLED_CERTIFICATES.filter(
      (b) =>
        !seenIds.has(b.certificateId) &&
        !seenTitleOrg.has(
          `${b.title.trim().toLowerCase()}::${b.organization.trim().toLowerCase()}`,
        ),
    );
    return [...firebaseCertificates, ...remainingBundled];
  }, [firebaseCertificates]);

  const filteredCertificates =
    activeCategory === 'All'
      ? certificates
      : certificates.filter((c) => c.category === activeCategory);

  return (
    <section id="certifications" className="relative py-20 sm:py-24 border-t border-[#40536B]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#8BA7C9]">
              Credentials &amp; Learning
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FA] text-balance">
              Certifications &amp; Professional Learning
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#AAB7C8]">
              Verified certifications and technical credentials across issuing institutions with
              full document previews.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Certificate categories">
          {(['All', ...CERTIFICATE_CATEGORIES] as const).map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'border-[#8BA7C9] bg-[#8BA7C9] text-[#172337] font-semibold'
                    : 'border-[#40536B] bg-[#22334B]/70 text-[#AAB7C8] hover:border-[#8BA7C9]/60 hover:text-[#F5F7FA]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Live Firebase Public Certificate Gallery */}
        {loadError && (
          <div
            role="alert"
            className="mb-8 rounded-2xl border border-[#40536B] bg-[#22334B]/80 p-5 text-sm text-[#AAB7C8]"
          >
            {loadError}
          </div>
        )}

        {loading && certificates.length === 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="glass-surface h-72 animate-pulse rounded-2xl border border-[#40536B] p-5"
              />
            ))}
          </div>
        ) : filteredCertificates.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCertificates.map((cert, idx) => (
              <motion.article
                key={cert.certificateId}
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-60px'}}
                transition={{duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1]}}
                className="glass-surface group flex flex-col justify-between rounded-2xl border border-[#40536B] p-5 shadow-lg shadow-[#0E1624]/40 transition-all duration-200 hover:border-[#8BA7C9]/65 hover:-translate-y-0.5 space-y-4"
              >
                <div className="space-y-4">
                  <CertificatePreviewThumb certificate={cert} />

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#8BA7C9]">
                      <span className="truncate">{cert.organization}</span>
                      <span className="text-[#DCE3EC] shrink-0">{cert.category}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold leading-snug text-[#F5F7FA]">
                      {cert.title}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#40536B] pt-3.5">
                  <span className="text-[11px] text-[#AAB7C8] tabular-nums">
                    {cert.uploadedAt
                      ? cert.uploadedAt.toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })
                      : formatFileSize(cert.fileSize)}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setViewerTarget(cert)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#8BA7C9] to-[#A6BED8] px-3 py-2 text-xs font-semibold text-[#172337] hover:from-[#A6BED8] hover:to-[#DCE3EC] transition-all whitespace-nowrap"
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
        ) : (
          <div className="rounded-2xl border border-[#40536B] bg-[#22334B]/55 p-8 text-center space-y-2">
            <Award className="mx-auto h-7 w-7 text-[#8BA7C9]" aria-hidden="true" />
            <p className="font-display text-base font-semibold text-[#F5F7FA]">
              {activeCategory === 'All'
                ? 'No uploaded certificates published yet'
                : `No certificates uploaded under "${activeCategory}" yet`}
            </p>
            <p className="text-xs text-[#AAB7C8]">
              Published certificates uploaded via the admin dashboard will appear here permanently.
            </p>
          </div>
        )}
      </div>

      <CertificateViewerModal
        certificate={viewerTarget}
        onClose={() => setViewerTarget(null)}
      />
    </section>
  );
}
