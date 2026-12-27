import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import jwt from 'jsonwebtoken';
import { rateLimit } from 'express-rate-limit';
import { randomBytes } from 'node:crypto';
import { db, hashPassword, checkPassword } from './db.js';
import { student, upload } from './student.js';
import { admin } from './admin.js';
import { localizeRow, localizeRows, message, requestLocale } from './i18n.js';

const SECRET = process.env.JWT_SECRET;
if (!SECRET || SECRET.length < 16) throw new Error('JWT_SECRET must be at least 16 characters');

const app = express();
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }), cors({ origin: process.env.CORS_ORIGIN ?? 'http://localhost:3000' }));
app.use((req, _res, next) => { req.locale = requestLocale(req); next(); });
app.use(express.json({ limit: '50kb' }));
const limit = rateLimit({ windowMs: 15 * 60_000, limit: 30 });
const fail = (res, status, message) => res.status(status).json({ message });
const auth = (req, res, next) => {
  try {
    const { id } = jwt.verify((req.headers.authorization ?? '').replace('Bearer ', ''), SECRET);
    req.user = db.prepare('SELECT id, role FROM users WHERE id=? AND active=1').get(id);
  } catch { req.user = null; }
  req.user ? next() : fail(res, 401, message(req, 'loginAgain'));
};
const text = (v, max = 200) => (typeof v === 'string' && v.trim() && v.length <= max ? v.trim() : null);

app.post('/api/auth/register', limit, (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (!text(name) || !/^\S+@\S+\.\S+$/.test(email ?? '') || text(password, 100) === null || password.length < 8)
    return fail(res, 400, message(req, 'invalidRegistration'));
  if (db.prepare('SELECT 1 FROM users WHERE email=?').get(email.trim())) return fail(res, 409, message(req, 'emailUsed'));
  db.prepare('INSERT INTO users(name,email,password) VALUES(?,?,?)').run(name.trim(), email.trim(), hashPassword(password));
  res.status(201).json({ ok: true });
});

app.post('/api/auth/login', limit, (req, res) => {
  const { email, password } = req.body ?? {};
  const u = db.prepare('SELECT * FROM users WHERE email=?').get(String(email ?? '').trim());
  if (!u || !u.active || !checkPassword(String(password ?? ''), u.password))
    return fail(res, 401, message(req, 'invalidCredentials'));
  res.json({ token: jwt.sign({ id: u.id }, SECRET, { expiresIn: '1d' }), user: { name: u.name, email: u.email, role: u.role } });
});

app.get('/api/paths', (req, res) => res.json(localizeRows(req, db.prepare(`SELECT p.*,
  (SELECT COUNT(*) FROM courses c WHERE c.pathId=p.id AND c.active=1) coursesCount,
  (SELECT COUNT(DISTINCT e.userId) FROM enrollments e JOIN courses c ON c.id=e.courseId WHERE c.pathId=p.id) studentsCount FROM paths p WHERE active=1`).all(), ['title', 'description', 'levelName', 'duration'])));
app.get('/api/courses', (req, res) => res.json(localizeRows(req, db.prepare(`SELECT c.*,
  (SELECT COUNT(*) FROM lessons l WHERE l.courseId=c.id AND l.active=1) lessonsCount,
  (SELECT COUNT(*) FROM enrollments e WHERE e.courseId=c.id) studentsCount FROM courses c WHERE active=1`).all(), ['title', 'description', 'level', 'duration'])));

app.get('/api/certificates/:code', limit, (req, res) => {
  const row = db.prepare(`SELECT ct.code, ct.issuedAt, u.name student, c.title course, c.titleEn courseEn FROM certificates ct
    JOIN users u ON u.id=ct.userId JOIN courses c ON c.id=ct.courseId WHERE ct.code=? AND ct.active=1`).get(req.params.code);
  row ? res.json(localizeRow(req, row, ['course'])) : fail(res, 404, message(req, 'certificateNotFound'));
});

app.post('/api/contact', limit, (req, res) => {
  const { name, email, subject, body } = req.body ?? {};
  const values = [text(name), text(email), text(subject), text(body, 3000)];
  if (values.includes(null)) return fail(res, 400, message(req, 'contactRequired'));
  db.prepare('INSERT INTO messages(name,email,subject,body,locale) VALUES(?,?,?,?,?)').run(...values, req.locale);
  res.status(201).json({ ok: true });
});

app.use('/uploads', express.static('uploads'));
app.use('/api', student(auth));

const adminOnly = (req, res, next) => (req.user.role === 'admin' ? next() : fail(res, 403, message(req, 'notAllowed')));
app.post('/api/admin/upload', auth, adminOnly, upload, (req, res) =>
  req.file ? res.status(201).json({ url: `/uploads/${req.file.filename}` }) : fail(res, 400, message(req, 'imageUpload')));
app.use('/api/admin', auth, adminOnly, admin(() => `CERT-${new Date().getFullYear()}-${randomBytes(4).toString('hex').toUpperCase()}`));

app.use('/api', (req, res) => res.status(404).json({
  message: req.locale === 'en' ? 'API endpoint not found.' : 'مسار API غير موجود.',
}));

app.use((err, req, res, _next) => {
  if (String(err.message).includes('FOREIGN KEY')) return fail(res, 409, message(req, 'relatedData'));
  if (String(err.message).includes('UNIQUE')) return fail(res, 409, message(req, 'valueUsed'));
  if (err.code === 'LIMIT_FILE_SIZE') return fail(res, 413, message(req, 'imageTooLarge'));
  if (err.status < 500) return fail(res, err.status, message(req, 'invalidRequest'));
  console.error(err);
  fail(res, 500, message(req, 'serverError'));
});

app.listen(process.env.PORT ?? 4000, () => console.log('API ready'));
