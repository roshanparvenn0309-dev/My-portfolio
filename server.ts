import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import express from 'express';
import type {Request, Response} from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(__dirname, 'data');
const UPLOAD_DIR = path.resolve(__dirname, 'public', 'certificates', 'uploads');

fs.mkdirSync(DATA_DIR, {recursive: true});
fs.mkdirSync(UPLOAD_DIR, {recursive: true});

const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');
const INTERNSHIPS_FILE = path.join(DATA_DIR, 'internships.json');
const CERT_FILES_FILE = path.join(DATA_DIR, 'certificate-files.json');

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  emailDispatched: boolean;
}

interface InternshipRecord {
  id: string;
  role: string;
  organization: string;
  period: string;
  technologies: string[];
  summary: string;
  outcomes: string[];
  certificateUrl: string;
  certificateMimeType: string;
  certificateOriginalName: string;
  createdAt: string;
}

interface CertificateAttachmentMap {
  [certificateId: string]: {
    url: string;
    mimeType: string;
    fileName: string;
    uploadedAt: string;
  };
}

function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJsonFile<T>(filePath: string, data: T): void {
  const tempPath = `${filePath}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tempPath, filePath);
}

function detectFileSignature(
  buffer: Buffer,
): {ext: string; mime: string} | null {
  if (buffer.length < 12) return null;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return {ext: '.png', mime: 'image/png'};
  }
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return {ext: '.jpg', mime: 'image/jpeg'};
  }
  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return {ext: '.webp', mime: 'image/webp'};
  }
  // PDF: %PDF-
  if (buffer.subarray(0, 5).toString('ascii') === '%PDF-') {
    return {ext: '.pdf', mime: 'application/pdf'};
  }
  return null;
}

function saveBase64Upload(
  dataBase64: string,
  originalName: string,
): {url: string; mimeType: string; safeName: string} {
  const cleaned = dataBase64.replace(/^data:[^;]+;base64,/, '');
  const buffer = Buffer.from(cleaned, 'base64');

  const maxBytes = 5 * 1024 * 1024;
  if (buffer.length === 0 || buffer.length > maxBytes) {
    throw new Error('File must be non-empty and under 5 MB.');
  }

  const detected = detectFileSignature(buffer);
  if (!detected) {
    throw new Error('Only PNG, JPG, WebP, or PDF certificate files are supported.');
  }

  const baseSanitized = path
    .basename(originalName || 'certificate', path.extname(originalName || ''))
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 40);

  const fileName = `${Date.now()}_${crypto.randomBytes(4).toString('hex')}_${baseSanitized || 'cert'}${detected.ext}`;
  const resolvedPath = path.resolve(UPLOAD_DIR, fileName);

  if (!resolvedPath.startsWith(UPLOAD_DIR + path.sep)) {
    throw new Error('Invalid storage path.');
  }

  fs.writeFileSync(resolvedPath, buffer);
  return {
    url: `/certificates/uploads/${fileName}`,
    mimeType: detected.mime,
    safeName: fileName,
  };
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '8mb'}));

  // Serve certificate files explicitly with inline headers so PDFs/images open directly in browser tabs
  app.use(
    '/certificates',
    express.static(path.resolve(__dirname, 'public', 'certificates'), {
      fallthrough: true,
      setHeaders: (res) => {
        res.setHeader('Content-Disposition', 'inline');
        res.setHeader('X-Content-Type-Options', 'nosniff');
      },
    }),
  );

  // Serve remaining public assets cleanly
  app.use(express.static(path.resolve(__dirname, 'public')));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({status: 'ok', service: 'roshan-portfolio'});
  });

  // Contact submission endpoint: validates input, persists on server, and dispatches via Resend if configured
  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 100) {
      res.status(400).json({error: 'Please enter your full name (2-100 characters).'});
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({error: 'Please enter a valid email address.'});
      return;
    }
    if (subject.length < 3 || subject.length > 160) {
      res.status(400).json({error: 'Please enter a subject (3-160 characters).'});
      return;
    }
    if (message.length < 10 || message.length > 3000) {
      res.status(400).json({error: 'Please write a message (10-3000 characters).'});
      return;
    }

    let emailDispatched = false;
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL?.trim();

    if (resendApiKey && recipientEmail) {
      try {
        const resendResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'Portfolio Contact <onboarding@resend.dev>',
            to: [recipientEmail],
            reply_to: email,
            subject: `[Portfolio Inquiry] ${subject}`,
            text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
          }),
        });
        emailDispatched = resendResponse.ok;
      } catch {
        emailDispatched = false;
      }
    }

    const record: ContactMessage = {
      id: crypto.randomUUID(),
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
      emailDispatched,
    };

    const existing = readJsonFile<ContactMessage[]>(MESSAGES_FILE, []);
    existing.unshift(record);
    writeJsonFile(MESSAGES_FILE, existing.slice(0, 200));

    res.status(201).json({
      success: true,
      id: record.id,
      emailDispatched,
      createdAt: record.createdAt,
    });
  });

  // Retrieve uploaded internship records
  app.get('/api/internships', (_req: Request, res: Response) => {
    const records = readJsonFile<InternshipRecord[]>(INTERNSHIPS_FILE, []);
    res.json({internships: records});
  });

  // Upload an internship experience + certificate file
  app.post('/api/internships/upload', (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      const role = typeof body.role === 'string' ? body.role.trim() : '';
      const organization = typeof body.organization === 'string' ? body.organization.trim() : '';
      const period = typeof body.period === 'string' ? body.period.trim() : '';
      const summary = typeof body.summary === 'string' ? body.summary.trim() : '';
      const technologiesRaw = typeof body.technologies === 'string' ? body.technologies : '';
      const outcomesRaw = typeof body.outcomes === 'string' ? body.outcomes : '';
      const fileData = typeof body.fileData === 'string' ? body.fileData : '';
      const fileName = typeof body.fileName === 'string' ? body.fileName : 'internship_certificate';

      if (role.length < 2 || role.length > 120) {
        res.status(400).json({error: 'Please enter a valid internship role or title.'});
        return;
      }
      if (organization.length < 2 || organization.length > 140) {
        res.status(400).json({error: 'Please enter the organization name.'});
        return;
      }
      if (!fileData) {
        res.status(400).json({error: 'Please attach a certificate file (PNG, JPG, WebP, or PDF).'});
        return;
      }

      const savedFile = saveBase64Upload(fileData, fileName);

      const technologies = technologiesRaw
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 12);

      const outcomes = outcomesRaw
        .split('\n')
        .map((o) => o.trim())
        .filter(Boolean)
        .slice(0, 8);

      const record: InternshipRecord = {
        id: crypto.randomUUID(),
        role,
        organization,
        period: period || 'Completed',
        technologies,
        summary:
          summary ||
          'Completed practical internship responsibilities and technical deliverables.',
        outcomes,
        certificateUrl: savedFile.url,
        certificateMimeType: savedFile.mimeType,
        certificateOriginalName: path.basename(fileName).slice(0, 100),
        createdAt: new Date().toISOString(),
      };

      const existing = readJsonFile<InternshipRecord[]>(INTERNSHIPS_FILE, []);
      existing.unshift(record);
      writeJsonFile(INTERNSHIPS_FILE, existing);

      res.status(201).json({internship: record});
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to save internship record.';
      res.status(400).json({error: msg});
    }
  });

  // Delete an uploaded internship record
  app.delete('/api/internships/:id', (req: Request, res: Response) => {
    const id = req.params.id;
    const existing = readJsonFile<InternshipRecord[]>(INTERNSHIPS_FILE, []);
    const target = existing.find((item) => item.id === id);
    if (!target) {
      res.status(404).json({error: 'Internship record not found.'});
      return;
    }
    const updated = existing.filter((item) => item.id !== id);
    writeJsonFile(INTERNSHIPS_FILE, updated);

    if (target.certificateUrl.startsWith('/certificates/uploads/')) {
      const filePath = path.resolve(
        UPLOAD_DIR,
        path.basename(target.certificateUrl),
      );
      if (filePath.startsWith(UPLOAD_DIR + path.sep) && fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
    res.json({deleted: true});
  });

  // Retrieve custom uploaded certificate scans for the 6 certifications
  app.get('/api/certificates/attachments', (_req: Request, res: Response) => {
    const map = readJsonFile<CertificateAttachmentMap>(CERT_FILES_FILE, {});
    res.json({attachments: map});
  });

  // Attach an actual scanned certificate file to any existing certification card
  app.post('/api/certificates/:certId/upload', (req: Request, res: Response) => {
    try {
      const certId = req.params.certId.replace(/[^a-zA-Z0-9_-]/g, '');
      const body = req.body as Record<string, unknown>;
      const fileData = typeof body.fileData === 'string' ? body.fileData : '';
      const fileName = typeof body.fileName === 'string' ? body.fileName : certId;

      if (!certId || !fileData) {
        res.status(400).json({error: 'Certificate ID and file data are required.'});
        return;
      }

      const savedFile = saveBase64Upload(fileData, fileName);
      const map = readJsonFile<CertificateAttachmentMap>(CERT_FILES_FILE, {});
      map[certId] = {
        url: savedFile.url,
        mimeType: savedFile.mimeType,
        fileName: path.basename(fileName).slice(0, 100),
        uploadedAt: new Date().toISOString(),
      };
      writeJsonFile(CERT_FILES_FILE, map);

      res.status(201).json({certId, attachment: map[certId]});
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to upload certificate.';
      res.status(400).json({error: msg});
    }
  });

  // Never fall back to index.html (SPA homepage) for missing static assets or API paths
  app.use(['/certificates', '/resume', '/images'], (_req: Request, res: Response) => {
    res.status(404).type('text/plain').send('Requested file not found.');
  });
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({error: 'API route not found.'});
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
