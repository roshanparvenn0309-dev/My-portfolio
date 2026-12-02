# Security Specification & Payload-First Verification

## Phase 1 & 2: Collections & Master Source of Truth

1. **`/certificates/{certificateId}`**:
   - **Master Source of Truth**: Verified administrator identity (`roshanparvenn0309@gmail.com` with `email_verified == true` or existence in `/admins/{uid}`).
   - **Data Invariants**:
     - Public visitors can only `get` or `list` records where `published == true`.
     - Only verified admins can `create`, `update`, or `delete` records.
     - `certificateId` must match the document ID (`^[a-zA-Z0-9_\-]+$`, max 128 chars).
     - `downloadUrl` must be an HTTPS Firebase Storage / GCS URL (`^https://(firebasestorage\.googleapis\.com|storage\.googleapis\.com)/.*$`).
     - `storagePath` must be strictly confined under `certificates/`.
     - `mimeType` must be one of `application/pdf`, `image/png`, `image/jpeg`.
     - `fileSize` must be strictly `> 0` and `<= 5242880` (5 MB).
     - `uploadedByUid` must equal `request.auth.uid` on create and remain immutable on update.
     - `uploadedAt` must equal `request.time` on create and remain immutable on update; `updatedAt` must equal `request.time`.
     - Strict `hasAll` + `hasOnly` prevents shadow/ghost fields.

2. **`/admins/{adminId}`**:
   - **Master Source of Truth**: Bootstrapped verified admin email (`roshanparvenn0309@gmail.com` with `email_verified == true`).
   - **Data Invariants**:
     - Users cannot self-assign admin privileges during document creation or update.
     - Only the bootstrapped verified admin can list, create, or remove additional admin records.

## Phase 0: The "Dirty Dozen" Adversarial Payloads (Expected: PERMISSION_DENIED)

1. **Unauthenticated Create**: Anonymous visitor submits a valid `Certificate` payload to `/certificates/cert_01`.
2. **Non-Admin Authenticated Create**: Signed-in user with `visitor@gmail.com` (`email_verified: true`) attempts to create `/certificates/cert_02`.
3. **Unverified Admin Email Spoof**: Signed-in user with `email: "roshanparvenn0309@gmail.com"` but `email_verified: false` attempts to write to `/certificates/cert_03`.
4. **Shadow/Ghost Field Injection**: Admin attempts to create `/certificates/cert_04` with an extra undeclared field `isFeaturedOverride: true`.
5. **Identity Spoofing (`uploadedByUid`)**: Admin creates `/certificates/cert_05` with `uploadedByUid: "another_uid"`.
6. **Document ID / Path Poisoning**: Admin creates `/certificates/bad$id..slash` or mismatches `certificateId !== docId`.
7. **XSS / Unsafe URL Scheme Injection**: Admin attempts to set `downloadUrl: "javascript:alert(1)"` or `"data:text/html,..."`.
8. **Disallowed File Type**: Admin sets `mimeType: "application/x-msdownload"` or `"text/html"`.
9. **Oversized File Metadata**: Admin sets `fileSize: 99999999` (> 5 MB limit).
10. **Client-Forged Timestamp**: Admin sets `uploadedAt` to a past date instead of `request.time`.
11. **Immortal Field Mutation on Update**: Admin attempts to alter `uploadedAt`, `uploadedByUid`, or `certificateId` during an update.
12. **Self-Assigned Admin Escalation**: Non-admin user attempts to write `{ uid: request.auth.uid, email: "attacker@example.com", role: "admin" }` to `/admins/{uid}`.
