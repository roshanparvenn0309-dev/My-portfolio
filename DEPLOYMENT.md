# Deployment & Firebase Setup Guide — Roshan Parveen S Portfolio

## 1. Firebase Project Configuration (Already Provisioned in AI Studio)
Your portfolio uses `firebase-applet-config.json` (and optional `VITE_FIREBASE_*` overrides in `.env`) with:
- **Firebase Authentication** (Google Sign-In for admin access only)
- **Cloud Firestore** (permanent certificate metadata in `/certificates/{certificateId}`)
- **Firebase Cloud Storage** (permanent PDF, JPG, and PNG storage in `certificates/`)

### One-Time Firebase Console Checklist
1. Open the [Firebase Console](https://console.firebase.google.com/) and select project **`clever-sanctuary-pdckx`**.
2. **Authentication -> Sign-in method**: Ensure **Google** provider is enabled, and verify your preview/deployed hostnames are listed under **Authentication -> Settings -> Authorized domains**.
3. **Storage**: Ensure **Firebase Cloud Storage** is enabled for the project, and publish the rules from `storage.rules` (via Firebase Console -> Storage -> Rules, or `firebase deploy --only storage`).
4. **Firestore Rules**: `firestore.rules` is deployed automatically via AI Studio, or manually via `firebase deploy --only firestore:rules`.

## 2. Environment Variables
Public browser Firebase identifiers (never put Admin SDK private keys in `VITE_*` variables):
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_FIREBASE_FIRESTORE_DATABASE_ID`
- `VITE_ADMIN_EMAIL` (defaults to `roshanparvenn0309@gmail.com`)

Optional server-side contact email delivery:
- `RESEND_API_KEY`
- `CONTACT_RECIPIENT_EMAIL`

## 3. Using the Admin Certificate Dashboard
- Open your portfolio with `#admin` at the end of the URL (or click the **Admin** button in the footer).
- Sign in with Google using `roshanparvenn0309@gmail.com`.
- Upload PDF, JPG, or PNG certificates (up to 5 MB), preview before saving, and manage or delete existing certificates.
- Ordinary visitors only see the public **Certifications** gallery and **Experience** internship certificates without upload or delete controls.

## 4. Local Verification & Deployment
```bash
npm install
npm run lint
npm run build
NODE_ENV=production npm start
```
The Express + Vite server runs on `http://localhost:3000`.
