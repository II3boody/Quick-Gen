import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import jwt from 'jsonwebtoken';
import { rateLimit } from 'express-rate-limit';
import { randomBytes } from 'node:crypto';
import { all, one, run, initDb, hashPassword, checkPassword } from './db.js';
import { student, upload } from './student.js';
import { admin } from './admin.js';
import { localizeRow, localizeRows, message, requestLocale } from './i18n.js';
import { openApiSpec } from './swagger.js';

const SECRET = process.env.JWT_SECRET;
if (!SECRET || SECRET.length < 16) throw new Error('JWT_SECRET must be at least 16 characters');

const app = express();
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  // Swagger UI loads from the unpkg CDN (local assets don't survive serverless).
  contentSecurityPolicy: { directives: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'", 'https://unpkg.com', "'unsafe-inline'"],
    styleSrc: ["'self'", 'https://unpkg.com', "'unsafe-inline'"],
    imgSrc: ["'self'", 'data:', 'https:'],
    connectSrc: ["'self'"],
  } },
}), cors({ origin: process.env.CORS_ORIGIN ?? 'http://localhost:3000' }));
app.use((req, _res, next) => { req.locale = requestLocale(req); next(); });
app.use(express.json({ limit: '50kb' }));
app.get('/', (_req, res) => res.json({ name: 'QuickGen API', status: 'ok', docs: '/docs' }));
app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.get(['/docs.json', '/openapi.json'], (_req, res) => res.json(openApiSpec));
app.get('/docs', (_req, res) => res.type('html').send(`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>QuickGen API Docs</title>
<link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css">
</head><body>
<div id="swagger-ui"></div>
<script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js" crossorigin></script>
<script>
  window.onload = () => {
    window.ui = SwaggerUIBundle({ url: '/docs.json', dom_id: '#swagger-ui', deepLinking: true });
  };
</script>
</body></html>`));
const ready = initDb();
app.use(async (_req, _res, next) => { try { await ready; next(); } catch (e) { next(e); } });
const limit = rateLimit({ windowMs: 15 * 60_000, limit: 30 });
const fail = (res, status, message) => res.status(status).json({ message });
const auth = async (req, res, next) => {
  try {
    const { id } = jwt.verify((req.headers.authorization ?? '').replace('Bearer ', ''), SECRET);
    req.user = await one('SELECT id, role FROM users WHERE id=? AND active=1', [id]);
  } catch { req.user = null; }
  req.user ? next() : fail(res, 401, message(req, 'loginAgain'));
};
const text = (v, max = 200) => (typeof v === 'string' && v.trim() && v.length <= max ? v.trim() : null);

app.post('/api/auth/register', limit, async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (!text(name) || !/^\S+@\S+\.\S+$/.test(email ?? '') || text(password, 100) === null || password.length < 8)
    return fail(res, 400, message(req, 'invalidRegistration'));
  if (await one('SELECT 1 FROM users WHERE email=?', [email.trim().toLowerCase()])) return fail(res, 409, message(req, 'emailUsed'));
  await run('INSERT INTO users(name,email,password) VALUES(?,?,?)', [name.trim(), email.trim().toLowerCase(), hashPassword(password)]);
  res.status(201).json({ ok: true });
});

app.post('/api/auth/login', limit, async (req, res) => {
  const { email, password } = req.body ?? {};
  const u = await one('SELECT * FROM users WHERE email=?', [String(email ?? '').trim().toLowerCase()]);
  if (!u || !u.active || !checkPassword(String(password ?? ''), u.password))
    return fail(res, 401, message(req, 'invalidCredentials'));
  res.json({ token: jwt.sign({ id: u.id }, SECRET, { expiresIn: '1d' }), user: { name: u.name, email: u.email, role: u.role } });
});

app.get('/api/paths', async (req, res) => res.json(localizeRows(req, await all(`SELECT p.*,
  (SELECT COUNT(*) FROM courses c WHERE c.pathId=p.id AND c.active=1) coursesCount,
  (SELECT COUNT(DISTINCT e.userId) FROM enrollments e JOIN courses c ON c.id=e.courseId WHERE c.pathId=p.id) studentsCount FROM paths p WHERE active=1`), ['title', 'description', 'levelName', 'duration'])));
app.get('/api/courses', async (req, res) => res.json(localizeRows(req, await all(`SELECT c.*,
  (SELECT COUNT(*) FROM lessons l WHERE l.courseId=c.id AND l.active=1) lessonsCount,
  (SELECT COUNT(*) FROM enrollments e WHERE e.courseId=c.id) studentsCount FROM courses c WHERE active=1`), ['title', 'description', 'level', 'duration'])));

app.get('/api/certificates/:code', limit, async (req, res) => {
  const row = await one(`SELECT ct.code, ct.issuedAt, u.name student, c.title course, c.titleEn courseEn FROM certificates ct
    JOIN users u ON u.id=ct.userId JOIN courses c ON c.id=ct.courseId WHERE ct.code=? AND ct.active=1`, [req.params.code]);
  row ? res.json(localizeRow(req, row, ['course'])) : fail(res, 404, message(req, 'certificateNotFound'));
});

// Gmail SMTP when SMTP_* env is set; message is always stored first.
let mailer = null;
if (process.env.SMTP_USER && process.env.SMTP_PASS) {
  const { default: nodemailer } = await import('nodemailer');
  mailer = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: Number(process.env.SMTP_PORT ?? 465) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}
app.post('/api/contact', limit, async (req, res) => {
  const { name, email, subject, body } = req.body ?? {};
  const values = [text(name), text(email), text(subject), text(body, 3000)];
  if (values.includes(null)) return fail(res, 400, message(req, 'contactRequired'));
  await run('INSERT INTO messages(name,email,subject,body,locale) VALUES(?,?,?,?,?)', [...values, req.locale]);
  if (mailer) {
    try {
      await mailer.sendMail({
        from: process.env.SMTP_FROM ?? process.env.SMTP_USER,
        to: process.env.CONTACT_TO_EMAIL ?? process.env.ADMIN_EMAIL ?? process.env.SMTP_USER,
        replyTo: values[1],
        subject: `[QuickGen] ${values[2]}`,
        text: `Name: ${values[0]}\nEmail: ${values[1]}\n\n${values[3]}`,
      });
    } catch (e) { console.error('contact email failed', e.message); }
  }
  res.status(201).json({ ok: true });
});

app.use('/uploads', express.static('uploads'));
app.use('/api', student(auth));

const adminOnly = (req, res, next) => (req.user.role === 'admin' ? next() : fail(res, 403, message(req, 'notAllowed')));
app.post('/api/admin/upload', auth, adminOnly, upload, (req, res) =>
  req.file ? res.status(201).json({ url: req.file.url }) : fail(res, 400, message(req, 'imageUpload')));
app.use('/api/admin', auth, adminOnly, admin(() => `CERT-${new Date().getFullYear()}-${randomBytes(4).toString('hex').toUpperCase()}`));

app.use('/api', (req, res) => res.status(404).json({
  message: req.locale === 'en' ? 'API endpoint not found.' : 'مسار API غير موجود.',
}));

app.use((err, req, res, _next) => {
  if (String(err.message).includes('FOREIGN KEY') || err.code === '23503') return fail(res, 409, message(req, 'relatedData'));
  if (String(err.message).includes('UNIQUE') || err.code === '23505') return fail(res, 409, message(req, 'valueUsed'));
  if (err.code === 'LIMIT_FILE_SIZE') return fail(res, 413, message(req, 'imageTooLarge'));
  if (err.status < 500) return fail(res, err.status, message(req, 'invalidRequest'));
  console.error(err);
  fail(res, 500, message(req, 'serverError'));
});

export default app;
if (!process.env.VERCEL) {
  ready.then(() => app.listen(process.env.PORT ?? 4000, () => console.log('API ready')))
    .catch((e) => { console.error(e); process.exit(1); });
}
