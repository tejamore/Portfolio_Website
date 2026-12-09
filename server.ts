import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';
import {
  buildBookingsXlsxBuffer,
  type DiscoveryBookingRow,
} from './server/xlsxWriter.ts';

// Dedicated v1beta client for Gemini 3.8 TTS (speechMetadata & speechConfig require v1beta)
const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const TTS_CACHE = new Map<string, Buffer>();
const TTS_CACHE_MAX = 48;

function getCachedTts(key: string): Buffer | undefined {
  const hit = TTS_CACHE.get(key);
  if (!hit) return undefined;
  // Refresh LRU order
  TTS_CACHE.delete(key);
  TTS_CACHE.set(key, hit);
  return hit;
}

function setCachedTts(key: string, wav: Buffer) {
  if (TTS_CACHE.size >= TTS_CACHE_MAX) {
    const oldestKey = TTS_CACHE.keys().next().value;
    if (oldestKey) TTS_CACHE.delete(oldestKey);
  }
  TTS_CACHE.set(key, wav);
}

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const TTS_CACHE_DIR = path.resolve(DATA_DIR, 'tts-cache');
const EXCEL_PATH = path.resolve(DATA_DIR, 'discovery-bookings.xlsx');
const EXCEL_TMP_PATH = path.resolve(DATA_DIR, 'discovery-bookings.xlsx.tmp');
const STORE_PATH = path.resolve(DATA_DIR, 'discovery-bookings.json');
const STORE_TMP_PATH = path.resolve(DATA_DIR, 'discovery-bookings.json.tmp');
const AUTH_PATH = path.resolve(DATA_DIR, 'admin-auth.json');

function assertConfined(targetPath: string) {
  if (!targetPath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Path escapes server data directory');
  }
}

[
  TTS_CACHE_DIR,
  EXCEL_PATH,
  EXCEL_TMP_PATH,
  STORE_PATH,
  STORE_TMP_PATH,
  AUTH_PATH,
].forEach(assertConfined);

function getDiskCachedTts(cacheKey: string): Buffer | undefined {
  const hit = getCachedTts(cacheKey);
  if (hit) return hit;

  try {
    const hash = crypto.createHash('sha256').update(cacheKey).digest('hex');
    const filePath = path.resolve(TTS_CACHE_DIR, `${hash}.wav`);
    assertConfined(filePath);
    if (fs.existsSync(filePath)) {
      const buf = fs.readFileSync(filePath);
      setCachedTts(cacheKey, buf);
      return buf;
    }
  } catch {
    // Ignore disk cache read issues gracefully
  }
  return undefined;
}

function saveDiskCachedTts(cacheKey: string, wav: Buffer) {
  setCachedTts(cacheKey, wav);
  try {
    ensureDataDir();
    if (!fs.existsSync(TTS_CACHE_DIR)) {
      fs.mkdirSync(TTS_CACHE_DIR, { recursive: true, mode: 0o700 });
    }
    const existing = fs.readdirSync(TTS_CACHE_DIR);
    if (existing.length < 80) {
      const hash = crypto.createHash('sha256').update(cacheKey).digest('hex');
      const filePath = path.resolve(TTS_CACHE_DIR, `${hash}.wav`);
      assertConfined(filePath);
      fs.writeFileSync(filePath, wav, { mode: 0o600 });
    }
  } catch {
    // Ignore disk cache write issues gracefully
  }
}

const ALLOWED_OFFERINGS = new Set([
  'ERP Wrapper · Manufacturing',
  'ERP Wrapper · Real Estate',
  'Excel & Apps Script Mail',
  'Operations Chatbot',
  'Web Dev & Cloud Hosting',
  'Custom Automation',
]);

// Serialize all disk writes so concurrent submissions never corrupt the workbook
let writeQueue: Promise<unknown> = Promise.resolve();

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
}

/** Neutralize Excel formula injection (=, +, -, @, tab, CR) on untrusted cell strings */
function sanitizeExcelCell(value: string): string {
  const cleaned = value.replace(/\r?\n/g, ' ').trim();
  if (/^[=+\-@\t\r]/.test(cleaned)) {
    return `'${cleaned}`;
  }
  return cleaned;
}

function readStoredRows(): DiscoveryBookingRow[] {
  ensureDataDir();
  if (!fs.existsSync(STORE_PATH)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as DiscoveryBookingRow[]) : [];
  } catch {
    return [];
  }
}

function persistRowsAndExcel(rows: DiscoveryBookingRow[]) {
  ensureDataDir();

  fs.writeFileSync(STORE_TMP_PATH, JSON.stringify(rows, null, 2), {
    mode: 0o600,
  });
  fs.renameSync(STORE_TMP_PATH, STORE_PATH);

  const xlsxBuffer = buildBookingsXlsxBuffer(rows);
  fs.writeFileSync(EXCEL_TMP_PATH, xlsxBuffer, { mode: 0o600 });
  fs.renameSync(EXCEL_TMP_PATH, EXCEL_PATH);
}

function ensureExcelWorkbookExists() {
  ensureDataDir();
  if (!fs.existsSync(EXCEL_PATH)) {
    const rows = readStoredRows();
    persistRowsAndExcel(rows);
  }
}

interface BookingInput {
  name: string;
  phone: string;
  email: string;
  contact: string;
  offering: string;
  notes: string;
  sourcePage: string;
}

interface BookingResult {
  id: string;
  submittedAt: string;
  rowNumber: number;
}

function appendBookingToExcel(input: BookingInput): Promise<BookingResult> {
  const run = async (): Promise<BookingResult> => {
    const rows = readStoredRows();
    const id = `NH-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    rows.push({
      id,
      submittedAt,
      name: sanitizeExcelCell(input.name),
      phone: sanitizeExcelCell(input.phone),
      email: sanitizeExcelCell(input.email),
      contact: sanitizeExcelCell(input.contact),
      offering: sanitizeExcelCell(input.offering),
      notes: sanitizeExcelCell(input.notes),
      sourcePage: sanitizeExcelCell(input.sourcePage),
    });

    persistRowsAndExcel(rows);

    return {
      id,
      submittedAt,
      rowNumber: rows.length + 1, // Row 1 is the Excel header row
    };
  };

  const next = writeQueue.then(run, run);
  writeQueue = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

function getBookingSummary() {
  const rows = readStoredRows();
  return {
    count: rows.length,
    recent: rows
      .slice(-8)
      .reverse()
      .map((r) => ({
        id: r.id,
        submittedAt: r.submittedAt,
        name: r.name,
        phone: r.phone ?? '',
        email: r.email ?? '',
        contact: r.contact,
        offering: r.offering,
      })),
  };
}

// --- Server-Side Admin Passcode Auth (protects PII Excel downloads) ---
interface StoredAdminAuth {
  salt: string;
  hash: string;
  claimedAt: string;
}

const ADMIN_SESSIONS = new Map<string, number>();
const SESSION_TTL_MS = 2 * 60 * 60 * 1000;

function readStoredAdminAuth(): StoredAdminAuth | null {
  try {
    if (!fs.existsSync(AUTH_PATH)) return null;
    const raw = fs.readFileSync(AUTH_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoredAdminAuth>;
    if (typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return {
        salt: parsed.salt,
        hash: parsed.hash,
        claimedAt: String(parsed.claimedAt ?? ''),
      };
    }
    return null;
  } catch {
    return null;
  }
}

function getEnvAdminPasscode(): string {
  return (process.env.ADMIN_EXPORT_PASSCODE ?? '').trim();
}

function isAdminConfigured(): boolean {
  return getEnvAdminPasscode().length > 0 || readStoredAdminAuth() !== null;
}

function verifyConstantTimeString(a: string, b: string): boolean {
  const digestA = crypto.createHash('sha256').update(a).digest();
  const digestB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

function verifyAdminPasscode(candidate: string): boolean {
  const envCode = getEnvAdminPasscode();
  if (envCode.length > 0) {
    return verifyConstantTimeString(candidate, envCode);
  }
  const stored = readStoredAdminAuth();
  if (!stored) return false;
  const derived = crypto.scryptSync(candidate, stored.salt, 64).toString('hex');
  return verifyConstantTimeString(derived, stored.hash);
}

function issueAdminSession(): string {
  const now = Date.now();
  for (const [token, exp] of ADMIN_SESSIONS.entries()) {
    if (exp <= now) ADMIN_SESSIONS.delete(token);
  }
  const token = crypto.randomBytes(32).toString('hex');
  ADMIN_SESSIONS.set(token, now + SESSION_TTL_MS);
  return token;
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization ?? '';
  const match = /^Bearer\s+([a-f0-9]{64})$/i.exec(authHeader.trim());
  if (!match) {
    res.status(401).json({ error: 'Admin sign-in required.' });
    return;
  }
  const expiresAt = ADMIN_SESSIONS.get(match[1]);
  if (!expiresAt || expiresAt <= Date.now()) {
    ADMIN_SESSIONS.delete(match[1]);
    res.status(401).json({ error: 'Session expired. Please sign in again.' });
    return;
  }
  next();
}

// --- Simple In-Memory Rate Limiter ---
function createRateLimiter(maxHits: number, windowMs: number) {
  const buckets = new Map<string, { count: number; resetAt: number }>();

  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const bucket = buckets.get(ip);

    if (!bucket || bucket.resetAt <= now) {
      buckets.set(ip, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }

    if (bucket.count >= maxHits) {
      res.status(429).json({ error: 'Too many requests. Please try again shortly.' });
      return;
    }

    bucket.count += 1;
    next();
  };
}

async function startServer() {
  ensureExcelWorkbookExists();

  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  const bookingLimiter = createRateLimiter(15, 10 * 60 * 1000);
  const authLimiter = createRateLimiter(10, 15 * 60 * 1000);
  const ttsLimiter = createRateLimiter(45, 10 * 60 * 1000);

  // Health check endpoint for EC2 / Nginx / CI deploy verification
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Consistent, calm, easy-to-understand human voice via Gemini 3.8 Flash Lite TTS (audio/wav)
  app.post('/api/bot-voice', ttsLimiter, async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({ error: 'Voice service is not configured.' });
        return;
      }

      const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
      const cleanText = rawText.replace(/\s+/g, ' ');
      if (cleanText.length < 2 || cleanText.length > 340) {
        res.status(400).json({ error: 'Voice prompt must be 2–340 characters.' });
        return;
      }

      // Include voice version in cache key so updated consistent voice persona is always served
      const cacheKey = `kore-v2:${cleanText.toLowerCase()}`;
      const cached = getDiskCachedTts(cacheKey);
      if (cached) {
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Cache-Control', 'private, max-age=86400');
        res.send(cached);
        return;
      }

      const requestVoice = async () =>
        ttsAi.models.generateContent({
          model: 'gemini-3.8-flash-lite-tts',
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: cleanText,
                  speechMetadata: {
                    style:
                      'Consistent, warm, calm human guide speaking clearly at a natural, relaxed, easy-to-understand conversational pace with steady tone',
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Kore' },
              },
            },
          },
        });

      let response;
      try {
        response = await requestVoice();
      } catch (firstErr) {
        const firstStatus = (firstErr as { status?: unknown })?.status;
        if (firstStatus === 429) {
          await new Promise((r) => setTimeout(r, 900));
          response = await requestVoice();
        } else {
          throw firstErr;
        }
      }

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        res.status(502).json({ error: 'No audio returned from speech model.' });
        return;
      }

      // Unary Gemini 3.8 TTS returns a complete 24kHz mono 16-bit WAV file
      const wavBuffer = Buffer.from(base64Audio, 'base64');
      saveDiskCachedTts(cacheKey, wavBuffer);

      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'private, max-age=86400');
      res.send(wavBuffer);
    } catch (err) {
      const status =
        typeof (err as { status?: unknown })?.status === 'number'
          ? (err as { status: number }).status
          : 502;
      res.status(status >= 400 && status < 600 ? status : 502).json({
        error: 'Could not generate human voice right now.',
      });
    }
  });

  // Public endpoint: Save Book Discovery submission directly into backend Excel workbook
  app.post('/api/discovery-bookings', bookingLimiter, async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      if (!body || typeof body !== 'object') {
        res.status(400).json({ error: 'Invalid request payload.' });
        return;
      }

      const name = typeof body.name === 'string' ? body.name.trim() : '';
      const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
      const email = typeof body.email === 'string' ? body.email.trim() : '';
      const rawContact = typeof body.contact === 'string' ? body.contact.trim() : '';
      const combinedContact =
        rawContact || [phone, email].filter(Boolean).join(' | ');
      const offering = typeof body.offering === 'string' ? body.offering.trim() : '';
      const notes = typeof body.notes === 'string' ? body.notes.trim() : '';
      const sourcePage = typeof body.sourcePage === 'string' ? body.sourcePage.trim() : '#/';

      if (name.length < 2 || name.length > 120) {
        res.status(400).json({ error: 'Please enter a valid name (2–120 characters).' });
        return;
      }
      if (phone.length > 40) {
        res.status(400).json({ error: 'Please enter a valid phone number.' });
        return;
      }
      if (email.length > 160) {
        res.status(400).json({ error: 'Please enter a valid email address.' });
        return;
      }
      if (combinedContact.length < 4 || combinedContact.length > 220) {
        res.status(400).json({ error: 'Please share your phone number and email ID.' });
        return;
      }
      if (!ALLOWED_OFFERINGS.has(offering)) {
        res.status(400).json({ error: 'Please select a valid Nhurdel solution.' });
        return;
      }
      if (notes.length > 500) {
        res.status(400).json({ error: 'Notes must be 500 characters or fewer.' });
        return;
      }

      const saved = await appendBookingToExcel({
        name,
        phone,
        email,
        contact: combinedContact,
        offering,
        notes,
        sourcePage: sourcePage.slice(0, 40),
      });

      res.status(201).json({
        ok: true,
        bookingId: saved.id,
        rowNumber: saved.rowNumber,
        submittedAt: saved.submittedAt,
      });
    } catch {
      res.status(500).json({ error: 'Could not save booking to Excel workbook.' });
    }
  });

  // Admin status (reveals only whether an admin passcode is configured, never secrets)
  app.get('/api/admin/status', (_req, res) => {
    res.json({
      configured: isAdminConfigured(),
      usesEnvSecret: getEnvAdminPasscode().length > 0,
    });
  });

  // First-run atomic admin claim (locked immediately once configured or env var set)
  app.post('/api/admin/setup', authLimiter, (req, res) => {
    if (isAdminConfigured()) {
      res.status(409).json({ error: 'Admin passcode is already configured.' });
      return;
    }

    const passcode =
      typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (passcode.length < 8 || passcode.length > 128) {
      res.status(400).json({ error: 'Passcode must be at least 8 characters.' });
      return;
    }

    ensureDataDir();
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(passcode, salt, 64).toString('hex');
    const payload: StoredAdminAuth = {
      salt,
      hash,
      claimedAt: new Date().toISOString(),
    };

    try {
      // Atomic exclusive file creation prevents concurrent claim races
      fs.writeFileSync(AUTH_PATH, JSON.stringify(payload), {
        flag: 'wx',
        mode: 0o600,
      });
    } catch {
      res.status(409).json({ error: 'Admin passcode is already configured.' });
      return;
    }

    const token = issueAdminSession();
    res.status(201).json({ token });
  });

  // Admin login
  app.post('/api/admin/login', authLimiter, (req, res) => {
    const passcode =
      typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (!passcode || !verifyAdminPasscode(passcode)) {
      res.status(401).json({ error: 'Invalid passcode.' });
      return;
    }
    const token = issueAdminSession();
    res.json({ token });
  });

  // Protected summary of Excel bookings
  app.get('/api/discovery-bookings', requireAdminAuth, (_req, res) => {
    try {
      res.json(getBookingSummary());
    } catch {
      res.status(500).json({ error: 'Could not read Excel workbook.' });
    }
  });

  // Protected download of the live backend Excel workbook (.xlsx)
  app.get('/api/discovery-bookings/export', requireAdminAuth, (_req, res) => {
    try {
      ensureExcelWorkbookExists();
      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      );
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="nhurdel-discovery-bookings.xlsx"'
      );
      res.sendFile(EXCEL_PATH);
    } catch {
      res.status(500).json({ error: 'Could not export Excel workbook.' });
    }
  });

  // Frontend middleware / static serving
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nhurdel server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Nhurdel server:', err);
  process.exit(1);
});
