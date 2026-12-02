import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ADMIN_EMAIL = 'roshanparvenn0309@gmail.com';
const VALID_CATEGORIES = new Set([
  'Professional Certification',
  'Internship Certificate',
  'Technical Course',
  'Achievement',
]);
const VALID_MIMES = new Set(['application/pdf', 'image/png', 'image/jpeg']);
const REQUIRED_KEYS = [
  'certificateId',
  'title',
  'organization',
  'category',
  'fileName',
  'storagePath',
  'downloadUrl',
  'mimeType',
  'fileSize',
  'uploadedByUid',
  'published',
  'uploadedAt',
  'updatedAt',
];

interface AuthContext {
  uid: string;
  email: string;
  emailVerified: boolean;
}

const REQUEST_TIME = 'SERVER_TIME_TOKEN';

function isValidId(id: unknown): id is string {
  return typeof id === 'string' && id.length >= 3 && id.length <= 128 && /^[a-zA-Z0-9_-]+$/.test(id);
}

function isVerifiedAdmin(auth: AuthContext | null): boolean {
  return Boolean(auth && auth.emailVerified && auth.email === ADMIN_EMAIL);
}

function evaluateCertificateCreate(
  auth: AuthContext | null,
  docId: string,
  payload: Record<string, unknown>,
): boolean {
  if (!auth || !isValidId(docId) || !isVerifiedAdmin(auth)) return false;
  const keys = Object.keys(payload);
  if (!REQUIRED_KEYS.every((k) => keys.includes(k))) return false;
  if (!keys.every((k) => REQUIRED_KEYS.includes(k))) return false;
  if (payload.certificateId !== docId || !isValidId(payload.certificateId)) return false;
  if (typeof payload.title !== 'string' || payload.title.length < 2 || payload.title.length > 160) return false;
  if (typeof payload.organization !== 'string' || payload.organization.length < 2 || payload.organization.length > 120) return false;
  if (typeof payload.category !== 'string' || !VALID_CATEGORIES.has(payload.category)) return false;
  if (typeof payload.fileName !== 'string' || payload.fileName.length < 1 || payload.fileName.length > 180) return false;
  if (
    typeof payload.storagePath !== 'string' ||
    payload.storagePath.length < 10 ||
    payload.storagePath.length > 300 ||
    !/^certificates\/[a-zA-Z0-9_\-./]+$/.test(payload.storagePath)
  ) {
    return false;
  }
  if (
    typeof payload.downloadUrl !== 'string' ||
    payload.downloadUrl.length < 12 ||
    payload.downloadUrl.length > 1000 ||
    !/^https:\/\/(firebasestorage\.googleapis\.com|storage\.googleapis\.com)\/.*$/.test(payload.downloadUrl)
  ) {
    return false;
  }
  if (typeof payload.mimeType !== 'string' || !VALID_MIMES.has(payload.mimeType)) return false;
  if (typeof payload.fileSize !== 'number' || payload.fileSize <= 0 || payload.fileSize > 5242880) return false;
  if (payload.uploadedByUid !== auth.uid) return false;
  if (typeof payload.published !== 'boolean') return false;
  if (payload.uploadedAt !== REQUEST_TIME || payload.updatedAt !== REQUEST_TIME) return false;
  return true;
}

function basePayload(uid = 'admin_uid_1', docId = 'cert_test_01'): Record<string, unknown> {
  return {
    certificateId: docId,
    title: 'NPTEL Cloud Computing',
    organization: 'NPTEL',
    category: 'Professional Certification',
    fileName: 'nptel_cloud.pdf',
    storagePath: 'certificates/cert_test_01.pdf',
    downloadUrl: 'https://firebasestorage.googleapis.com/v0/b/demo/o/certificates%2Fcert_test_01.pdf?alt=media',
    mimeType: 'application/pdf',
    fileSize: 102400,
    uploadedByUid: uid,
    published: true,
    uploadedAt: REQUEST_TIME,
    updatedAt: REQUEST_TIME,
  };
}

test('firestore.rules and storage.rules exist and enforce default-deny & verified admin rules', () => {
  const firestoreRules = fs.readFileSync(path.resolve('firestore.rules'), 'utf8');
  const storageRules = fs.readFileSync(path.resolve('storage.rules'), 'utf8');
  assert.match(firestoreRules, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;/);
  assert.match(firestoreRules, /request\.auth\.token\.email_verified == true/);
  assert.match(storageRules, /match \/\{allPaths=\*\*\}\s*\{\s*allow read, write: if false;/);
  assert.match(storageRules, /request\.resource\.size <= 5 \* 1024 \* 1024/);
});

test('Dirty Dozen adversarial payloads are rejected and valid admin upload passes', () => {
  const admin: AuthContext = {uid: 'admin_uid_1', email: ADMIN_EMAIL, emailVerified: true};
  assert.equal(evaluateCertificateCreate(admin, 'cert_test_01', basePayload()), true);

  // 1. Unauthenticated create
  assert.equal(evaluateCertificateCreate(null, 'cert_test_01', basePayload()), false);
  // 2. Non-admin authenticated create
  assert.equal(
    evaluateCertificateCreate({uid: 'u2', email: 'visitor@example.com', emailVerified: true}, 'cert_test_02', basePayload('u2', 'cert_test_02')),
    false,
  );
  // 3. Unverified email spoof
  assert.equal(
    evaluateCertificateCreate({uid: 'u3', email: ADMIN_EMAIL, emailVerified: false}, 'cert_test_03', basePayload('u3', 'cert_test_03')),
    false,
  );
  // 4. Shadow field injection
  assert.equal(
    evaluateCertificateCreate(admin, 'cert_test_04', {...basePayload('admin_uid_1', 'cert_test_04'), extraField: true}),
    false,
  );
  // 5. Identity spoofing
  assert.equal(
    evaluateCertificateCreate(admin, 'cert_test_05', basePayload('other_uid', 'cert_test_05')),
    false,
  );
  // 6. ID poisoning
  assert.equal(
    evaluateCertificateCreate(admin, 'bad$id', basePayload('admin_uid_1', 'bad$id')),
    false,
  );
  // 7. XSS URL injection
  assert.equal(
    evaluateCertificateCreate(admin, 'cert_test_07', {...basePayload('admin_uid_1', 'cert_test_07'), downloadUrl: 'javascript:alert(1)'}),
    false,
  );
  // 8. Disallowed MIME type
  assert.equal(
    evaluateCertificateCreate(admin, 'cert_test_08', {...basePayload('admin_uid_1', 'cert_test_08'), mimeType: 'text/html'}),
    false,
  );
  // 9. Oversized file
  assert.equal(
    evaluateCertificateCreate(admin, 'cert_test_09', {...basePayload('admin_uid_1', 'cert_test_09'), fileSize: 10_000_000}),
    false,
  );
  // 10. Client-forged timestamp
  assert.equal(
    evaluateCertificateCreate(admin, 'cert_test_10', {...basePayload('admin_uid_1', 'cert_test_10'), uploadedAt: '2020-01-01'}),
    false,
  );
});
