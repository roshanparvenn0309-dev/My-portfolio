import {useEffect, useRef, useState} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  FileText,
  Lock,
  LogIn,
  LogOut,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  ADMIN_EMAIL,
  auth,
  googleProvider,
  isAdminUser,
} from '../lib/firebase';
import {
  CERTIFICATE_CATEGORIES,
  deleteCertificate,
  formatFileSize,
  subscribePublishedCertificates,
  uploadCertificate,
  validateCertificateFile,
  type CertificateCategory,
  type CertificateRecord,
} from '../services/certificateService';
import CertificateViewerModal from './CertificateViewerModal';

interface AdminCertificateDashboardProps {
  open: boolean;
  onClose: () => void;
}

export default function AdminCertificateDashboard({
  open,
  onClose,
}: AdminCertificateDashboardProps) {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [viewerTarget, setViewerTarget] = useState<CertificateRecord | null>(null);

  const [title, setTitle] = useState('');
  const [organization, setOrganization] = useState('');
  const [category, setCategory] = useState<CertificateCategory>(
    'Professional Certification',
  );
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);

  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!open || !isAdminUser(user)) return;
    const unsubscribe = subscribePublishedCertificates(
      (records) => setCertificates(records),
      (errMsg) => setUploadError(errMsg),
    );
    return () => unsubscribe();
  }, [open, user]);

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !viewerTarget) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, viewerTarget, onClose]);

  if (!open) return null;

  const isAdmin = isAdminUser(user);

  async function handleGoogleSignIn() {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = (err as {code?: string})?.code;
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('Sign-in was cancelled before completion.');
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          'This domain is not yet allowlisted in Firebase Authentication Authorized Domains.',
        );
      } else {
        setAuthError(err instanceof Error ? err.message : 'Unable to sign in.');
      }
    }
  }

  async function handleSignOut() {
    setAuthError(null);
    await signOut(auth);
  }

  async function handleFileSelect(file: File | null) {
    setUploadError(null);
    setUploadSuccess(null);
    if (!file) {
      setSelectedFile(null);
      return;
    }
    try {
      await validateCertificateFile(file);
      setSelectedFile(file);
    } catch (err) {
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setUploadError(err instanceof Error ? err.message : 'Invalid file.');
    }
  }

  async function handleUploadSubmit(e: React.FormEvent) {
    e.preventDefault();
    setUploadError(null);
    setUploadSuccess(null);

    if (!selectedFile) {
      setUploadError('Please select a PDF, JPG, or PNG certificate file.');
      return;
    }

    setUploading(true);
    setUploadProgress(0);
    try {
      const created = await uploadCertificate({
        file: selectedFile,
        title,
        organization,
        category,
        user,
        existingCertificates: certificates,
        onProgress: (pct) => setUploadProgress(pct),
      });
      setUploadSuccess(
        `"${created.title}" was uploaded to Firebase Cloud Storage and saved permanently in Firestore.`,
      );
      setTitle('');
      setOrganization('');
      setCategory('Professional Certification');
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err) {
      setUploadError(
        err instanceof Error
          ? err.message
          : 'Failed to upload certificate. Please try again.',
      );
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(cert: CertificateRecord) {
    setUploadError(null);
    setUploadSuccess(null);
    setDeletingId(cert.certificateId);
    try {
      await deleteCertificate(cert, user);
      setConfirmDeleteId(null);
      setUploadSuccess(`"${cert.title}" was permanently deleted.`);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Failed to delete certificate.',
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-dashboard-title"
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1624]/88 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <div
          className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#40536B] bg-[#172337] p-6 sm:p-8 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[#40536B] pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#40536B] bg-[#263951] text-[#8BA7C9] shrink-0">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#8BA7C9]">
                  Admin Certificate Management
                </p>
                <h2
                  id="admin-dashboard-title"
                  className="font-display text-xl sm:text-2xl font-bold text-[#F5F7FA]"
                >
                  Permanent Certificate Storage
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {user && (
                <button
                  type="button"
                  onClick={() => void handleSignOut()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#40536B] bg-[#22334B] px-3 py-2 text-xs font-medium text-[#AAB7C8] hover:text-[#F5F7FA] hover:border-[#8BA7C9]/60 transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close admin dashboard"
                className="rounded-lg border border-[#40536B] bg-[#22334B] p-2 text-[#AAB7C8] hover:text-[#F5F7FA]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Auth Gate */}
          {authLoading ? (
            <div className="py-12 text-center text-sm text-[#AAB7C8]">
              Checking authentication status...
            </div>
          ) : !user ? (
            <div className="my-8 mx-auto max-w-md rounded-2xl border border-[#40536B] bg-[#22334B] p-6 text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#40536B] bg-[#172337] text-[#8BA7C9]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                Administrator Sign-In Required
              </h3>
              <p className="text-xs leading-relaxed text-[#AAB7C8]">
                Only the portfolio owner ({ADMIN_EMAIL}) can upload or delete certificates stored in
                Firebase Cloud Storage and Firestore.
              </p>

              {authError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-rose-400/40 bg-rose-950/35 p-3 text-left text-xs text-rose-200"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-300" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="button"
                onClick={() => void handleGoogleSignIn()}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8BA7C9] to-[#A6BED8] px-5 py-3 text-sm font-semibold text-[#172337] hover:from-[#A6BED8] hover:to-[#DCE3EC] transition-all"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span>Sign in with Google</span>
              </button>
            </div>
          ) : !isAdmin ? (
            <div className="my-8 mx-auto max-w-md rounded-2xl border border-rose-400/40 bg-[#22334B] p-6 text-center space-y-4">
              <AlertCircle className="mx-auto h-8 w-8 text-rose-300" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                Access Denied
              </h3>
              <p className="text-xs leading-relaxed text-[#AAB7C8]">
                Signed in as <span className="text-[#F5F7FA]">{user.email}</span>. Only the
                verified administrator account ({ADMIN_EMAIL}) is authorized to manage certificates.
              </p>
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#40536B] bg-[#172337] px-4 py-2.5 text-xs font-semibold text-[#F5F7FA] hover:border-[#8BA7C9]"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Sign out and switch account</span>
              </button>
            </div>
          ) : (
            <div className="mt-6 space-y-8">
              {/* Upload Certificate Form */}
              <form
                onSubmit={handleUploadSubmit}
                className="rounded-2xl border border-[#40536B] bg-[#22334B] p-5 sm:p-6 space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#40536B] pb-3">
                  <h3 className="font-display text-base font-bold text-[#F5F7FA]">
                    Upload New Certificate
                  </h3>
                  <span className="text-xs text-[#DCE3EC]">
                    Signed in as {user.email}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="admin-cert-title"
                      className="block text-xs font-medium text-[#AAB7C8]"
                    >
                      Certificate Title *
                    </label>
                    <input
                      id="admin-cert-title"
                      type="text"
                      required
                      minLength={2}
                      maxLength={160}
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Cyber Security and Privacy – Elite"
                      className="mt-1.5 w-full rounded-xl border border-[#40536B] bg-[#172337] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder-[#AAB7C8]/60 focus:border-[#8BA7C9] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admin-cert-org"
                      className="block text-xs font-medium text-[#AAB7C8]"
                    >
                      Issuing Organization *
                    </label>
                    <input
                      id="admin-cert-org"
                      type="text"
                      required
                      minLength={2}
                      maxLength={120}
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="e.g. NPTEL / Shriram Finance"
                      className="mt-1.5 w-full rounded-xl border border-[#40536B] bg-[#172337] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder-[#AAB7C8]/60 focus:border-[#8BA7C9] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="admin-cert-category"
                      className="block text-xs font-medium text-[#AAB7C8]"
                    >
                      Certificate Category *
                    </label>
                    <select
                      id="admin-cert-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as CertificateCategory)}
                      className="mt-1.5 w-full rounded-xl border border-[#40536B] bg-[#172337] px-3.5 py-2.5 text-sm text-[#F5F7FA] focus:border-[#8BA7C9] focus:outline-none"
                    >
                      {CERTIFICATE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="admin-cert-file"
                      className="block text-xs font-medium text-[#AAB7C8]"
                    >
                      Certificate File (PDF, JPG, PNG · max 5 MB) *
                    </label>
                    <input
                      ref={fileInputRef}
                      id="admin-cert-file"
                      type="file"
                      accept="application/pdf,image/png,image/jpeg,.pdf,.png,.jpg,.jpeg"
                      onChange={(e) => void handleFileSelect(e.target.files?.[0] || null)}
                      className="mt-1.5 block w-full text-xs text-[#AAB7C8] file:mr-3 file:rounded-lg file:border file:border-[#40536B] file:bg-[#263951] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#DCE3EC] hover:file:border-[#8BA7C9]"
                    />
                  </div>
                </div>

                {/* Pre-upload Preview */}
                {selectedFile && previewUrl && (
                  <div className="rounded-xl border border-[#40536B] bg-[#172337] p-4 space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#DCE3EC]">
                      <span>Preview before saving: {selectedFile.name}</span>
                      <span className="font-mono">{formatFileSize(selectedFile.size)}</span>
                    </div>
                    {selectedFile.type === 'application/pdf' ? (
                      <iframe
                        src={previewUrl}
                        title="Selected PDF preview"
                        className="h-56 w-full rounded-lg border border-[#40536B]"
                      />
                    ) : (
                      <img
                        src={previewUrl}
                        alt="Selected certificate preview"
                        className="max-h-56 w-full object-contain rounded-lg border border-[#40536B]"
                      />
                    )}
                  </div>
                )}

                {/* Upload Progress */}
                {uploading && (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[#DCE3EC]">
                      <span>Uploading to Firebase Cloud Storage...</span>
                      <span className="font-mono tabular-nums">{uploadProgress}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#172337]">
                      <div
                        className="h-full bg-gradient-to-r from-[#8BA7C9] to-[#DCE3EC] transition-all duration-150"
                        style={{width: `${uploadProgress}%`}}
                      />
                    </div>
                  </div>
                )}

                {uploadError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-rose-400/40 bg-rose-950/35 p-3.5 text-xs text-rose-200"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-300" />
                    <span>{uploadError}</span>
                  </div>
                )}

                {uploadSuccess && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-[#8BA7C9]/50 bg-[#172337] p-3.5 text-xs text-[#F5F7FA]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#8BA7C9]" />
                    <span>{uploadSuccess}</span>
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={uploading}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8BA7C9] to-[#A6BED8] px-5 py-2.5 text-xs font-semibold text-[#172337] hover:from-[#A6BED8] hover:to-[#DCE3EC] disabled:opacity-60 transition-all"
                  >
                    <Upload className="h-4 w-4" aria-hidden="true" />
                    <span>{uploading ? 'Uploading...' : 'Save Certificate Permanently'}</span>
                  </button>
                </div>
              </form>

              {/* Stored Certificates List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-[#F5F7FA]">
                    Stored Certificates ({certificates.length})
                  </h3>
                </div>

                {certificates.length === 0 ? (
                  <div className="rounded-xl border border-[#40536B] bg-[#22334B] p-6 text-center text-xs text-[#AAB7C8]">
                    No additional certificates uploaded to Firebase Firestore yet. Your 13 bundled
                    certificates remain visible in the public Certifications gallery.
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {certificates.map((cert) => (
                      <li
                        key={cert.certificateId}
                        className="flex flex-col gap-3 rounded-xl border border-[#40536B] bg-[#22334B] p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#40536B] bg-[#172337] text-[#8BA7C9] shrink-0">
                            <FileText className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-display text-sm font-bold text-[#F5F7FA] truncate">
                              {cert.title}
                            </p>
                            <p className="text-xs text-[#AAB7C8] truncate">
                              {cert.organization} · {cert.category} · {formatFileSize(cert.fileSize)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setViewerTarget(cert)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#40536B] bg-[#172337] px-3 py-1.5 text-xs font-semibold text-[#F5F7FA] hover:border-[#8BA7C9]"
                          >
                            <Eye className="h-3.5 w-3.5 text-[#8BA7C9]" aria-hidden="true" />
                            <span>View</span>
                          </button>

                          {confirmDeleteId === cert.certificateId ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={deletingId === cert.certificateId}
                                onClick={() => void handleDelete(cert)}
                                className="rounded-lg bg-rose-500/90 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-500 disabled:opacity-60"
                              >
                                {deletingId === cert.certificateId ? 'Deleting...' : 'Confirm'}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="rounded-lg border border-[#40536B] px-2.5 py-1.5 text-xs text-[#AAB7C8]"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(cert.certificateId)}
                              aria-label={`Delete ${cert.title}`}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#40536B] bg-[#172337] px-2.5 py-1.5 text-xs text-[#AAB7C8] hover:border-rose-400/50 hover:text-rose-300"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Delete</span>
                            </button>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <CertificateViewerModal
        certificate={viewerTarget}
        onClose={() => setViewerTarget(null)}
      />
    </>
  );
}
