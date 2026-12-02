import type {User} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
  type Timestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytesResumable,
} from 'firebase/storage';
import {
  db,
  handleFirestoreError,
  isAdminUser,
  OperationType,
  storage,
} from '../lib/firebase';

export const CERTIFICATE_CATEGORIES = [
  'Professional Certification',
  'Internship Certificate',
  'Technical Course',
  'Achievement',
] as const;

export type CertificateCategory = (typeof CERTIFICATE_CATEGORIES)[number];
export type AllowedCertificateMime = 'application/pdf' | 'image/png' | 'image/jpeg';

export const MAX_CERTIFICATE_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

export interface CertificateRecord {
  certificateId: string;
  title: string;
  organization: string;
  category: CertificateCategory;
  fileName: string;
  storagePath: string;
  downloadUrl: string;
  mimeType: AllowedCertificateMime;
  fileSize: number;
  uploadedByUid: string;
  published: boolean;
  uploadedAt: Date | null;
  updatedAt: Date | null;
  source?: 'firebase' | 'bundled';
}

export const BUNDLED_CERTIFICATES: CertificateRecord[] = [
  {
    certificateId: 'nptel-cyber-security-privacy',
    title: 'Cyber Security and Privacy – Elite Certification',
    organization: 'NPTEL',
    category: 'Professional Certification',
    fileName: 'RoshanPraveen_131_Cyber security and privacy.pdf',
    storagePath: '',
    downloadUrl:
      '/certificates/uploads/1796185283699_ea6cf86d_RoshanPraveen_131_Cyber_security_and_pri.pdf',
    mimeType: 'application/pdf',
    fileSize: 1261179,
    uploadedByUid: 'bundled',
    published: true,
    uploadedAt: new Date('2026-12-02T04:21:23.701Z'),
    updatedAt: new Date('2026-12-02T04:21:23.701Z'),
    source: 'bundled',
  },
  {
    certificateId: 'nptel-software-testing',
    title: 'Software Testing – Topper',
    organization: 'NPTEL',
    category: 'Professional Certification',
    fileName: 'NOC26CS131S268009170 (1).pdf',
    storagePath: '',
    downloadUrl:
      '/certificates/uploads/1796185352478_8c81d7a2_NOC26CS131S268009170__1_.pdf',
    mimeType: 'application/pdf',
    fileSize: 772740,
    uploadedByUid: 'bundled',
    published: true,
    uploadedAt: new Date('2026-12-02T04:22:32.479Z'),
    updatedAt: new Date('2026-12-02T04:22:32.479Z'),
    source: 'bundled',
  },
  {
    certificateId: 'nptel-deep-learning',
    title: 'Deep Learning',
    organization: 'NPTEL',
    category: 'Professional Certification',
    fileName: 'NOC26CS66S15030766604276176.pdf',
    storagePath: '',
    downloadUrl:
      '/certificates/uploads/1796185360583_aeef990f_NOC26CS66S15030766604276176.pdf',
    mimeType: 'application/pdf',
    fileSize: 1406908,
    uploadedByUid: 'bundled',
    published: true,
    uploadedAt: new Date('2026-12-02T04:22:40.584Z'),
    updatedAt: new Date('2026-12-02T04:22:40.584Z'),
    source: 'bundled',
  },
  {
    certificateId: 'tata-genai-data-analytics',
    title: 'GenAI Powered Data Analytics Job Simulation',
    organization: 'Tata – Forage',
    category: 'Professional Certification',
    fileName: 'Tata_Forage_GenAI_Data_Analytics_Certificate.pdf',
    storagePath: '',
    downloadUrl:
      '/certificates/uploads/1796185422477_194d75a3_io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_693a.pdf',
    mimeType: 'application/pdf',
    fileSize: 123264,
    uploadedByUid: 'bundled',
    published: true,
    uploadedAt: new Date('2026-12-02T04:23:42.478Z'),
    updatedAt: new Date('2026-12-02T04:23:42.478Z'),
    source: 'bundled',
  },
  {
    certificateId: 'tata-data-visualization',
    title: 'Data Visualization',
    organization: 'Tata – Forage',
    category: 'Professional Certification',
    fileName: 'Tata_Forage_Data_Visualization_Certificate.pdf',
    storagePath: '',
    downloadUrl:
      '/certificates/uploads/1796185428811_bfa013ce_gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_693a.pdf',
    mimeType: 'application/pdf',
    fileSize: 168365,
    uploadedByUid: 'bundled',
    published: true,
    uploadedAt: new Date('2026-12-02T04:23:48.812Z'),
    updatedAt: new Date('2026-12-02T04:23:48.812Z'),
    source: 'bundled',
  },
  {
    certificateId: 'saylor-cryptography-network-security',
    title: 'Introduction to Cryptography and Network Security',
    organization: 'Saylor University',
    category: 'Technical Course',
    fileName: 'Saylor_Cryptography_Network_Security.pdf',
    storagePath: '',
    downloadUrl:
      '/certificates/uploads/1796185453910_5cb76d91_certificate.pdf',
    mimeType: 'application/pdf',
    fileSize: 3951349,
    uploadedByUid: 'bundled',
    published: true,
    uploadedAt: new Date('2026-12-02T04:24:13.914Z'),
    updatedAt: new Date('2026-12-02T04:24:13.914Z'),
    source: 'bundled',
  },
  {
    certificateId: 'novitech-data-analytics-masterclass',
    title: '30 Days Masterclass in Data Analytics',
    organization: 'Novitech Pvt. Ltd.',
    category: 'Technical Course',
    fileName: 'ROSHAN PARVEEN S.pdf',
    storagePath: '',
    downloadUrl:
      '/certificates/uploads/1796185469670_d644fbcd_ROSHAN_PARVEEN_S.pdf',
    mimeType: 'application/pdf',
    fileSize: 234545,
    uploadedByUid: 'bundled',
    published: true,
    uploadedAt: new Date('2026-12-02T04:24:29.671Z'),
    updatedAt: new Date('2026-12-02T04:24:29.671Z'),
    source: 'bundled',
  },
  {
    certificateId: 'hplife-professional-networking',
    title: 'Professional Networking for Career Growth',
    organization: 'HP LIFE',
    category: 'Professional Certification',
    fileName: 'Certificate of Completion - HP LIFE.pdf',
    storagePath: '',
    downloadUrl:
      '/certificates/uploads/1796185371921_23b2928a_Certificate_of_Completion_-_HP_LIFE.pdf',
    mimeType: 'application/pdf',
    fileSize: 146178,
    uploadedByUid: 'bundled',
    published: true,
    uploadedAt: new Date('2026-12-02T04:22:51.921Z'),
    updatedAt: new Date('2026-12-02T04:22:51.921Z'),
    source: 'bundled',
  },
  {
    certificateId: 'canva-work-smarter-with-ai',
    title: 'Work Smarter with AI',
    organization: 'Canva',
    category: 'Technical Course',
    fileName: 's.roshan-parveen-work-smarter-with-ai-certificate.pdf',
    storagePath: '',
    downloadUrl:
      '/certificates/uploads/1796185379955_f45c52e3_s_roshan-parveen-work-smarter-with-ai-ce.pdf',
    mimeType: 'application/pdf',
    fileSize: 1115109,
    uploadedByUid: 'bundled',
    published: true,
    uploadedAt: new Date('2026-12-02T04:22:59.956Z'),
    updatedAt: new Date('2026-12-02T04:22:59.956Z'),
    source: 'bundled',
  },
  {
    certificateId: 'skillrack-c-programming',
    title: 'C Programming',
    organization: 'SkillRack',
    category: 'Technical Course',
    fileName: 'SkillRack_C_Programming.png',
    storagePath: '',
    downloadUrl:
      '/certificates/uploads/1796185239461_d4b09512_Screenshot_2026-12-01_213331.png',
    mimeType: 'image/png',
    fileSize: 49882,
    uploadedByUid: 'bundled',
    published: true,
    uploadedAt: new Date('2026-12-02T04:20:39.461Z'),
    updatedAt: new Date('2026-12-02T04:20:39.461Z'),
    source: 'bundled',
  },
  {
    certificateId: 'skillrack-mysql',
    title: 'MySQL',
    organization: 'SkillRack',
    category: 'Technical Course',
    fileName: 'SkillRack_MySQL.png',
    storagePath: '',
    downloadUrl:
      '/certificates/uploads/1796185231562_abf2b971_Screenshot_2026-12-01_213425.png',
    mimeType: 'image/png',
    fileSize: 48228,
    uploadedByUid: 'bundled',
    published: true,
    uploadedAt: new Date('2026-12-02T04:20:31.562Z'),
    updatedAt: new Date('2026-12-02T04:20:31.562Z'),
    source: 'bundled',
  },
  {
    certificateId: 'skillrack-python',
    title: 'Python',
    organization: 'SkillRack',
    category: 'Technical Course',
    fileName: 'SkillRack_Python.png',
    storagePath: '',
    downloadUrl:
      '/certificates/uploads/1796185212314_492c1a67_Screenshot_2026-12-01_213510.png',
    mimeType: 'image/png',
    fileSize: 51295,
    uploadedByUid: 'bundled',
    published: true,
    uploadedAt: new Date('2026-12-02T04:20:12.314Z'),
    updatedAt: new Date('2026-12-02T04:20:12.314Z'),
    source: 'bundled',
  },
  {
    certificateId: 'skillrack-java',
    title: 'Java',
    organization: 'SkillRack',
    category: 'Technical Course',
    fileName: 'SkillRack_Java.png',
    storagePath: '',
    downloadUrl:
      '/certificates/uploads/1796185203856_a10f8488_Screenshot_2026-12-01_213204.png',
    mimeType: 'image/png',
    fileSize: 50488,
    uploadedByUid: 'bundled',
    published: true,
    uploadedAt: new Date('2026-12-02T04:20:03.857Z'),
    updatedAt: new Date('2026-12-02T04:20:03.857Z'),
    source: 'bundled',
  },
];

const MIME_TO_EXT: Record<AllowedCertificateMime, string> = {
  'application/pdf': '.pdf',
  'image/png': '.png',
  'image/jpeg': '.jpg',
};

export function isSafeStorageUrl(url: string): boolean {
  return /^https:\/\/(firebasestorage\.googleapis\.com|storage\.googleapis\.com)\/.*$/.test(url);
}

export function isSafeViewableCertificateUrl(url: string): boolean {
  if (isSafeStorageUrl(url)) return true;
  if (url.includes('..')) return false;
  return /^\/certificates\/uploads\/[a-zA-Z0-9_.\-]+$/.test(url);
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export async function validateCertificateFile(file: File): Promise<AllowedCertificateMime> {
  if (!file) {
    throw new Error('Please select a certificate file (PDF, JPG, or PNG).');
  }
  if (file.size <= 0 || file.size > MAX_CERTIFICATE_FILE_BYTES) {
    throw new Error('Certificate file size must be between 1 byte and 5 MB.');
  }

  const allowedTypes: AllowedCertificateMime[] = [
    'application/pdf',
    'image/png',
    'image/jpeg',
  ];
  if (!allowedTypes.includes(file.type as AllowedCertificateMime)) {
    throw new Error('Only PDF, PNG, and JPG/JPEG certificate files are supported.');
  }

  const headerBytes = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  const isPdf =
    headerBytes[0] === 0x25 &&
    headerBytes[1] === 0x50 &&
    headerBytes[2] === 0x44 &&
    headerBytes[3] === 0x46;
  const isPng =
    headerBytes[0] === 0x89 &&
    headerBytes[1] === 0x50 &&
    headerBytes[2] === 0x4e &&
    headerBytes[3] === 0x47;
  const isJpeg =
    headerBytes[0] === 0xff &&
    headerBytes[1] === 0xd8 &&
    headerBytes[2] === 0xff;

  if (file.type === 'application/pdf' && !isPdf) {
    throw new Error('The selected file does not appear to be a valid PDF document.');
  }
  if (file.type === 'image/png' && !isPng) {
    throw new Error('The selected file does not appear to be a valid PNG image.');
  }
  if (file.type === 'image/jpeg' && !isJpeg) {
    throw new Error('The selected file does not appear to be a valid JPG/JPEG image.');
  }

  return file.type as AllowedCertificateMime;
}

function mapDocToCertificate(id: string, data: Record<string, unknown>): CertificateRecord {
  const toDate = (val: unknown): Date | null => {
    if (!val) return null;
    if (typeof (val as Timestamp).toDate === 'function') {
      return (val as Timestamp).toDate();
    }
    return null;
  };

  return {
    certificateId: typeof data.certificateId === 'string' ? data.certificateId : id,
    title: typeof data.title === 'string' ? data.title : 'Untitled Certificate',
    organization: typeof data.organization === 'string' ? data.organization : 'Unknown Organization',
    category: CERTIFICATE_CATEGORIES.includes(data.category as CertificateCategory)
      ? (data.category as CertificateCategory)
      : 'Professional Certification',
    fileName: typeof data.fileName === 'string' ? data.fileName : 'certificate',
    storagePath: typeof data.storagePath === 'string' ? data.storagePath : '',
    downloadUrl: typeof data.downloadUrl === 'string' ? data.downloadUrl : '',
    mimeType:
      data.mimeType === 'application/pdf' ||
      data.mimeType === 'image/png' ||
      data.mimeType === 'image/jpeg'
        ? data.mimeType
        : 'application/pdf',
    fileSize: typeof data.fileSize === 'number' ? data.fileSize : 0,
    uploadedByUid: typeof data.uploadedByUid === 'string' ? data.uploadedByUid : '',
    published: Boolean(data.published),
    uploadedAt: toDate(data.uploadedAt),
    updatedAt: toDate(data.updatedAt),
  };
}

export function subscribePublishedCertificates(
  onData: (certificates: CertificateRecord[]) => void,
  onError?: (message: string) => void,
  categoryFilter?: CertificateCategory,
): Unsubscribe {
  const certCollection = collection(db, 'certificates');
  const q = categoryFilter
    ? query(
        certCollection,
        where('published', '==', true),
        where('category', '==', categoryFilter),
      )
    : query(certCollection, where('published', '==', true));

  return onSnapshot(
    q,
    (snapshot) => {
      const records = snapshot.docs
        .map((docSnap) => mapDocToCertificate(docSnap.id, docSnap.data()))
        .sort((a, b) => {
          const timeA = a.uploadedAt ? a.uploadedAt.getTime() : 0;
          const timeB = b.uploadedAt ? b.uploadedAt.getTime() : 0;
          return timeB - timeA;
        });
      onData(records);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'certificates');
      } catch (wrapped) {
        if (onError) {
          onError(
            wrapped instanceof Error
              ? 'Unable to load certificates from Firebase Firestore.'
              : 'Unable to load certificates.',
          );
        }
      }
    },
  );
}

export async function uploadCertificate(params: {
  file: File;
  title: string;
  organization: string;
  category: CertificateCategory;
  user: User | null;
  existingCertificates: CertificateRecord[];
  onProgress?: (percent: number) => void;
}): Promise<CertificateRecord> {
  const {file, title, organization, category, user, existingCertificates, onProgress} = params;

  if (!isAdminUser(user) || !user) {
    throw new Error('Only the authenticated administrator can upload certificates.');
  }

  const trimmedTitle = title.trim();
  const trimmedOrg = organization.trim();

  if (trimmedTitle.length < 2 || trimmedTitle.length > 160) {
    throw new Error('Certificate title must be between 2 and 160 characters.');
  }
  if (trimmedOrg.length < 2 || trimmedOrg.length > 120) {
    throw new Error('Issuing organization must be between 2 and 120 characters.');
  }
  if (!CERTIFICATE_CATEGORIES.includes(category)) {
    throw new Error('Please select a valid certificate category.');
  }

  const normalizedTitle = trimmedTitle.toLowerCase();
  const normalizedOrg = trimmedOrg.toLowerCase();
  const isDuplicate = existingCertificates.some(
    (item) =>
      item.title.trim().toLowerCase() === normalizedTitle &&
      item.organization.trim().toLowerCase() === normalizedOrg,
  );
  if (isDuplicate) {
    throw new Error(
      `A certificate titled "${trimmedTitle}" from "${trimmedOrg}" already exists.`,
    );
  }

  const validatedMime = await validateCertificateFile(file);
  const ext = MIME_TO_EXT[validatedMime];
  const randomSuffix = Math.random().toString(36).slice(2, 8);
  const certificateId = `cert_${Date.now()}_${randomSuffix}`;
  const storagePath = `certificates/${certificateId}${ext}`;
  const safeFileName = file.name.trim().slice(0, 180) || `${certificateId}${ext}`;

  const storageRef = ref(storage, storagePath);

  const downloadUrl = await new Promise<string>((resolve, reject) => {
    const uploadTask = uploadBytesResumable(storageRef, file, {
      contentType: validatedMime,
    });

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        if (snapshot.totalBytes > 0 && onProgress) {
          const pct = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
          onProgress(pct);
        }
      },
      (error) => {
        const code = error?.code || '';
        const rawMsg = error?.message || '';
        let msg = 'Failed to upload file to Firebase Cloud Storage.';
        if (code === 'storage/unauthorized') {
          msg =
            'Storage upload rejected: check Firebase Cloud Storage rules and admin sign-in.';
        } else if (
          code === 'storage/bucket-not-found' ||
          code === 'storage/project-not-found' ||
          rawMsg.includes('404') ||
          rawMsg.includes('Not Found') ||
          code === 'storage/unknown'
        ) {
          msg =
            'Firebase Cloud Storage is not activated on this Firebase project yet. Enable Storage in the Firebase Console (Storage -> Get Started) and publish storage.rules to upload new certificates.';
        } else if (rawMsg) {
          msg = rawMsg;
        }
        reject(new Error(msg));
      },
      async () => {
        try {
          const url = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(url);
        } catch (err) {
          reject(
            err instanceof Error
              ? err
              : new Error('Upload succeeded, but failed to retrieve download URL.'),
          );
        }
      },
    );
  });

  if (!isSafeStorageUrl(downloadUrl)) {
    await deleteObject(storageRef).catch(() => {});
    throw new Error('Unexpected storage download URL returned.');
  }

  const docPath = `certificates/${certificateId}`;
  try {
    await setDoc(doc(db, 'certificates', certificateId), {
      certificateId,
      title: trimmedTitle,
      organization: trimmedOrg,
      category,
      fileName: safeFileName,
      storagePath,
      downloadUrl,
      mimeType: validatedMime,
      fileSize: file.size,
      uploadedByUid: user.uid,
      published: true,
      uploadedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    // Roll back Storage object if Firestore write fails so no orphan file remains
    await deleteObject(storageRef).catch(() => {});
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }

  return {
    certificateId,
    title: trimmedTitle,
    organization: trimmedOrg,
    category,
    fileName: safeFileName,
    storagePath,
    downloadUrl,
    mimeType: validatedMime,
    fileSize: file.size,
    uploadedByUid: user.uid,
    published: true,
    uploadedAt: new Date(),
    updatedAt: new Date(),
  };
}

export async function deleteCertificate(
  certificate: CertificateRecord,
  user: User | null,
): Promise<void> {
  if (!isAdminUser(user) || !user) {
    throw new Error('Only the authenticated administrator can delete certificates.');
  }

  const docPath = `certificates/${certificate.certificateId}`;
  try {
    await deleteDoc(doc(db, 'certificates', certificate.certificateId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }

  if (certificate.storagePath && certificate.storagePath.startsWith('certificates/')) {
    try {
      await deleteObject(ref(storage, certificate.storagePath));
    } catch (error: unknown) {
      // Ignore if the storage file was already deleted manually
      const code = (error as {code?: string})?.code;
      if (code !== 'storage/object-not-found') {
        console.warn('Storage file cleanup warning:', error);
      }
    }
  }
}
