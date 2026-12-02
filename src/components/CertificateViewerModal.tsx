import {useEffect, useRef, useState} from 'react';
import {
  AlertCircle,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  X,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  formatFileSize,
  isSafeViewableCertificateUrl,
  type CertificateRecord,
} from '../services/certificateService';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface CertificateViewerModalProps {
  certificate: CertificateRecord | null;
  onClose: () => void;
}

interface PdfCanvasViewerProps {
  url: string;
  title: string;
  onMissingOrHtml: () => void;
}

function PdfCanvasViewer({url, title, onMissingOrHtml}: PdfCanvasViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [loading, setLoading] = useState(true);
  const [pageCount, setPageCount] = useState(0);
  const [fallbackToIframe, setFallbackToIframe] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    let activePdf: pdfjsLib.PDFDocumentProxy | null = null;
    let activeLoadingTask: pdfjsLib.PDFDocumentLoadingTask | null = null;

    setLoading(true);
    setPageCount(0);
    setFallbackToIframe(false);

    if (containerRef.current) {
      containerRef.current.innerHTML = '';
    }

    async function loadAndRenderPdf() {
      try {
        const response = await fetch(url, {
          method: 'GET',
          signal: controller.signal,
        });

        const contentType = (response.headers.get('content-type') || '').toLowerCase();
        if (!response.ok || contentType.includes('text/html')) {
          if (!cancelled) onMissingOrHtml();
          return;
        }

        const buffer = await response.arrayBuffer();
        if (cancelled) return;

        // Verify PDF magic header (%PDF) so HTML SPA fallbacks are never rendered
        const header = new Uint8Array(buffer.slice(0, 4));
        const isPdfBytes =
          header.length === 4 &&
          header[0] === 0x25 &&
          header[1] === 0x50 &&
          header[2] === 0x44 &&
          header[3] === 0x46;

        if (!isPdfBytes) {
          onMissingOrHtml();
          return;
        }

        activeLoadingTask = pdfjsLib.getDocument({data: buffer});
        activePdf = await activeLoadingTask.promise;
        if (cancelled) {
          await activePdf.cleanup();
          await activeLoadingTask.destroy();
          return;
        }

        setPageCount(activePdf.numPages);

        const host = containerRef.current;
        if (!host) return;
        host.innerHTML = '';

        const availableWidth = Math.max((host.clientWidth || 680) - 24, 300);
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

        for (let pageNum = 1; pageNum <= activePdf.numPages; pageNum += 1) {
          if (cancelled) break;
          const page = await activePdf.getPage(pageNum);
          if (cancelled) break;

          const baseViewport = page.getViewport({scale: 1});
          const fitScale = availableWidth / baseViewport.width;
          const viewport = page.getViewport({scale: fitScale});

          const wrapper = document.createElement('div');
          wrapper.className =
            'overflow-hidden rounded-lg border border-[#40536B] bg-white shadow-md';

          const canvas = document.createElement('canvas');
          canvas.width = Math.floor(viewport.width * pixelRatio);
          canvas.height = Math.floor(viewport.height * pixelRatio);
          canvas.style.width = '100%';
          canvas.style.height = 'auto';
          canvas.style.display = 'block';
          canvas.setAttribute('aria-label', `${title} — Page ${pageNum}`);

          const context = canvas.getContext('2d');
          if (context) {
            await page.render({
              canvas,
              canvasContext: context,
              viewport,
              transform: pixelRatio !== 1 ? [pixelRatio, 0, 0, pixelRatio, 0, 0] : undefined,
            }).promise;
          }

          if (!cancelled) {
            wrapper.appendChild(canvas);
            host.appendChild(wrapper);
          }
        }

        if (!cancelled) {
          setLoading(false);
        }
      } catch (err) {
        if (cancelled || (err as {name?: string})?.name === 'AbortError') {
          return;
        }
        // If cross-origin CORS blocks fetch on an external storage URL, fall back to iframe
        if (!url.startsWith('/')) {
          setFallbackToIframe(true);
          setLoading(false);
        } else {
          onMissingOrHtml();
        }
      }
    }

    void loadAndRenderPdf();

    return () => {
      cancelled = true;
      controller.abort();
      if (activePdf) {
        void activePdf.cleanup();
      }
      if (activeLoadingTask) {
        void activeLoadingTask.destroy();
      }
    };
  }, [url, title, onMissingOrHtml]);

  if (fallbackToIframe) {
    return (
      <iframe
        src={url}
        title={`${title} PDF`}
        className="h-[500px] w-full rounded-xl border border-[#40536B] bg-[#172337]"
      />
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[11px] text-[#AAB7C8]">
        <span>{loading ? 'Rendering PDF document...' : `${pageCount} ${pageCount === 1 ? 'page' : 'pages'}`}</span>
        <span>Scroll to read full certificate</span>
      </div>

      <div className="relative max-h-[500px] min-h-[340px] overflow-y-auto rounded-xl border border-[#40536B] bg-[#172337] p-3">
        {loading && (
          <div className="flex h-[320px] flex-col items-center justify-center gap-2 text-xs text-[#AAB7C8]">
            <Loader2 className="h-6 w-6 animate-spin text-[#8BA7C9]" aria-hidden="true" />
            <span>Loading certificate PDF...</span>
          </div>
        )}
        <div ref={containerRef} className="space-y-4" />
      </div>
    </div>
  );
}

export default function CertificateViewerModal({
  certificate,
  onClose,
}: CertificateViewerModalProps) {
  const [mediaLoadError, setMediaLoadError] = useState(false);

  useEffect(() => {
    setMediaLoadError(false);
  }, [certificate]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!certificate) return null;

  const hasValidUrl = isSafeViewableCertificateUrl(certificate.downloadUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-viewer-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1624]/85 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#40536B] bg-[#22334B] p-6 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#40536B] pb-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#8BA7C9]">
              {certificate.organization} · {certificate.category}
            </p>
            <h3
              id="cert-viewer-modal-title"
              className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#F5F7FA] break-words"
            >
              {certificate.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="rounded-lg border border-[#40536B] bg-[#263951] p-2 text-[#AAB7C8] hover:text-[#F5F7FA] transition-colors shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-4">
          {!hasValidUrl || mediaLoadError ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-[#40536B] bg-[#172337] p-8 text-center space-y-3">
              <AlertCircle className="h-8 w-8 text-[#8BA7C9]" aria-hidden="true" />
              <p className="text-sm font-semibold text-[#F5F7FA]">
                Certificate preview is unavailable
              </p>
              <p className="text-xs text-[#AAB7C8] max-w-md">
                The certificate file could not be embedded inline. Use the options below to open or
                download the document directly.
              </p>
              {hasValidUrl && (
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                  <a
                    href={certificate.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#40536B] bg-[#263951] px-3.5 py-2 text-xs font-semibold text-[#DCE3EC] hover:border-[#8BA7C9]"
                  >
                    <FileText className="h-4 w-4 text-[#8BA7C9]" aria-hidden="true" />
                    <span>Open in new tab</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={certificate.downloadUrl}
                    download={certificate.fileName}
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#8BA7C9] to-[#A6BED8] px-3.5 py-2 text-xs font-semibold text-[#172337] hover:from-[#A6BED8] hover:to-[#DCE3EC] transition-all"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download Certificate</span>
                  </a>
                </div>
              )}
            </div>
          ) : certificate.mimeType === 'application/pdf' ? (
            <div className="space-y-3">
              <PdfCanvasViewer
                url={certificate.downloadUrl}
                title={certificate.title}
                onMissingOrHtml={() => setMediaLoadError(true)}
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={certificate.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#40536B] bg-[#263951] px-3.5 py-2 text-xs font-semibold text-[#DCE3EC] hover:border-[#8BA7C9]"
                  >
                    <FileText className="h-4 w-4 text-[#8BA7C9]" aria-hidden="true" />
                    <span>Open PDF in new tab</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={certificate.downloadUrl}
                    download={certificate.fileName}
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#8BA7C9] to-[#A6BED8] px-3.5 py-2 text-xs font-semibold text-[#172337] hover:from-[#A6BED8] hover:to-[#DCE3EC] transition-all"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
                <span className="text-xs text-[#AAB7C8]">
                  {certificate.fileName} ({formatFileSize(certificate.fileSize)})
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="overflow-hidden rounded-xl border border-[#40536B] bg-[#172337] p-2">
                <img
                  src={certificate.downloadUrl}
                  alt={`${certificate.title} certificate`}
                  referrerPolicy="no-referrer"
                  onError={() => setMediaLoadError(true)}
                  className="max-h-[500px] w-full object-contain mx-auto rounded-lg"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={certificate.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#40536B] bg-[#263951] px-3.5 py-2 text-xs font-semibold text-[#DCE3EC] hover:border-[#8BA7C9]"
                  >
                    <span>Open full image</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={certificate.downloadUrl}
                    download={certificate.fileName}
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#8BA7C9] to-[#A6BED8] px-3.5 py-2 text-xs font-semibold text-[#172337] hover:from-[#A6BED8] hover:to-[#DCE3EC] transition-all"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download Image</span>
                  </a>
                </div>
                <span className="text-xs text-[#AAB7C8]">
                  {certificate.fileName} ({formatFileSize(certificate.fileSize)})
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
