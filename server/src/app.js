import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import jwt from 'jsonwebtoken';
import { rateLimit } from 'express-rate-limit';
import { randomBytes, randomInt, createHash, timingSafeEqual } from 'node:crypto';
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
// Gmail SMTP when SMTP_* env is set; messages are always stored first.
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
const sendMail = async (opts) => {
  if (!mailer) return false;
  await mailer.sendMail({ from: process.env.SMTP_FROM ?? process.env.SMTP_USER, ...opts });
  return true;
};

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


// ---- Password reset with a 6-digit email OTP ----
const otpHash = (userId, code) => createHash('sha256').update(`${userId}:${code}:${SECRET}`).digest('hex');

app.post('/api/auth/forgot-password', limit, async (req, res) => {
  const email = String(req.body?.email ?? '').trim().toLowerCase();
  // Always answer the same way so the endpoint never reveals registered emails.
  const done = () => res.json({ ok: true, message: message(req, 'otpSent') });
  if (!/^\S+@\S+\.\S+$/.test(email)) return fail(res, 400, message(req, 'invalidEmail'));
  const u = await one('SELECT id, name, active FROM users WHERE email=?', [email]);
  if (!u || !u.active) return done();
  const existing = await one('SELECT sentAt FROM password_resets WHERE userId=?', [u.id]);
  if (existing && Date.now() - Number(existing.sentAt) < 60_000) return done(); // 60s resend cooldown
  const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
  await run('DELETE FROM password_resets WHERE userId=?', [u.id]);
  await run('INSERT INTO password_resets(userId,codeHash,expiresAt,sentAt,attempts) VALUES(?,?,?,?,0)',
    [u.id, otpHash(u.id, code), Date.now() + 10 * 60_000, Date.now()]);
  try {
    const sent = await sendMail({
      to: email,
      subject: req.locale === 'en' ? 'Your QuickGen password reset code' : 'كود إعادة تعيين كلمة المرور في QuickGen',
      text: req.locale === 'en'
        ? `Hi ${u.name},\n\nYour password reset code is: ${code}\nIt expires in 10 minutes. If you did not request it, ignore this email.`
        : `أهلاً ${u.name}،\n\nكود إعادة تعيين كلمة المرور هو: ${code}\nالكود صالح لمدة 10 دقائق. لو ما طلبتش الكود، تجاهل الرسالة دي.`,
    });
    if (!sent) console.log(`[password-reset] OTP for ${email}: ${code} (SMTP not configured)`);
  } catch (e) { console.error('otp email failed', e.message); }
  done();
});

app.post('/api/auth/reset-password', limit, async (req, res) => {
  const email = String(req.body?.email ?? '').trim().toLowerCase();
  const code = String(req.body?.code ?? '').trim();
  const password = String(req.body?.password ?? '');
  if (!/^\d{6}$/.test(code) || password.length < 8 || password.length > 100)
    return fail(res, 400, message(req, 'invalidReset'));
  const u = await one('SELECT id FROM users WHERE email=? AND active=1', [email]);
  const reset = u && await one('SELECT * FROM password_resets WHERE userId=?', [u.id]);
  if (!reset) return fail(res, 400, message(req, 'otpInvalid'));
  if (Date.now() > Number(reset.expiresAt)) {
    await run('DELETE FROM password_resets WHERE userId=?', [u.id]);
    return fail(res, 400, message(req, 'otpExpired'));
  }
  if (reset.attempts >= 5) return fail(res, 429, message(req, 'otpTooMany'));
  const expected = Buffer.from(reset.codeHash);
  const given = Buffer.from(otpHash(u.id, code));
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) {
    await run('UPDATE password_resets SET attempts=attempts+1 WHERE userId=?', [u.id]);
    return fail(res, 400, message(req, 'otpInvalid'));
  }
  await run('UPDATE users SET password=? WHERE id=?', [hashPassword(password), u.id]);
  await run('DELETE FROM password_resets WHERE userId=?', [u.id]);
  res.json({ ok: true, message: message(req, 'passwordResetDone') });
});

// ---- Google / GitHub OAuth ----
const frontendBase = () => (process.env.FRONTEND_URL ?? process.env.CORS_ORIGIN ?? 'http://localhost:3000').split(',')[0].trim().replace(/\/$/, '');
const backendBase = (req) => (process.env.OAUTH_REDIRECT_BASE ?? `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
const OAUTH = {
  google: {
    id: () => process.env.GOOGLE_CLIENT_ID, secret: () => process.env.GOOGLE_CLIENT_SECRET,
    authUrl: (req, state) => 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID, redirect_uri: `${backendBase(req)}/api/auth/google/callback`,
      response_type: 'code', scope: 'openid email profile', state, prompt: 'select_account',
    }),
    profile: async (req, code) => {
      const token = await (await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          code, client_id: process.env.GOOGLE_CLIENT_ID, client_secret: process.env.GOOGLE_CLIENT_SECRET,
          redirect_uri: `${backendBase(req)}/api/auth/google/callback`, grant_type: 'authorization_code',
        }),
      })).json();
      if (!token.access_token) throw new Error('google token exchange failed');
      const me = await (await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
        headers: { Authorization: `Bearer ${token.access_token}` },
      })).json();
      return { id: String(me.sub), email: me.email, name: me.name };
    },
  },
  github: {
    id: () => process.env.GITHUB_CLIENT_ID, secret: () => process.env.GITHUB_CLIENT_SECRET,
    authUrl: (req, state) => 'https://github.com/login/oauth/authorize?' + new URLSearchParams({
      client_id: process.env.GITHUB_CLIENT_ID, redirect_uri: `${backendBase(req)}/api/auth/github/callback`,
      scope: 'read:user user:email', state,
    }),
    profile: async (req, code) => {
      const token = await (await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          code, client_id: process.env.GITHUB_CLIENT_ID, client_secret: process.env.GITHUB_CLIENT_SECRET,
          redirect_uri: `${backendBase(req)}/api/auth/github/callback`,
        }),
      })).json();
      if (!token.access_token) throw new Error('github token exchange failed');
      const headers = { Authorization: `Bearer ${token.access_token}`, Accept: 'application/vnd.github+json', 'User-Agent': 'QuickGen' };
      const me = await (await fetch('https://api.github.com/user', { headers })).json();
      let email = me.email;
      if (!email) {
        const emails = await (await fetch('https://api.github.com/user/emails', { headers })).json();
        email = (Array.isArray(emails) && (emails.find((e) => e.primary && e.verified) ?? emails.find((e) => e.verified)))?.email;
      }
      return { id: String(me.id), email, name: me.name ?? me.login };
    },
  },
};
const signInRedirect = (locale, params) =>
  `${frontendBase()}${locale === 'en' ? '/en' : ''}/sign-in?${new URLSearchParams(params)}`;

for (const [provider, cfg] of Object.entries(OAUTH)) {
  app.get(`/api/auth/${provider}`, (req, res) => {
    const locale = req.query.locale === 'en' ? 'en' : 'ar';
    if (!cfg.id() || !cfg.secret())
      return res.redirect(signInRedirect(locale, { authError: `${provider}_not_configured` }));
    const state = jwt.sign({ provider, locale, nonce: randomBytes(8).toString('hex') }, SECRET, { expiresIn: '10m' });
    res.redirect(cfg.authUrl(req, state));
  });

  app.get(`/api/auth/${provider}/callback`, async (req, res) => {
    let locale = 'ar';
    try {
      const state = jwt.verify(String(req.query.state ?? ''), SECRET);
      locale = state.locale === 'en' ? 'en' : 'ar';
      if (state.provider !== provider || !req.query.code) throw new Error('bad oauth state');
      const profile = await cfg.profile(req, String(req.query.code));
      const email = String(profile.email ?? '').trim().toLowerCase();
      if (!email) return res.redirect(signInRedirect(locale, { authError: 'oauth_no_email' }));
      let u = await one('SELECT * FROM users WHERE oauthProvider=? AND oauthId=?', [provider, profile.id])
        ?? await one('SELECT * FROM users WHERE email=?', [email]);
      if (!u) {
        const inserted = await run('INSERT INTO users(name,email,password,oauthProvider,oauthId) VALUES(?,?,?,?,?)',
          [profile.name?.trim() || email.split('@')[0], email, hashPassword(randomBytes(24).toString('hex')), provider, profile.id]);
        u = await one('SELECT * FROM users WHERE id=?', [inserted.lastInsertRowid]);
      } else if (!u.oauthId) {
        await run('UPDATE users SET oauthProvider=?, oauthId=? WHERE id=?', [provider, profile.id, u.id]);
      }
      if (!u.active) return res.redirect(signInRedirect(locale, { authError: 'account_disabled' }));
      const token = jwt.sign({ id: u.id }, SECRET, { expiresIn: '1d' });
      const user = Buffer.from(JSON.stringify({ name: u.name, email: u.email, role: u.role })).toString('base64url');
      res.redirect(`${frontendBase()}${locale === 'en' ? '/en' : ''}/auth/callback#token=${token}&user=${user}`);
    } catch (e) {
      console.error(`${provider} oauth failed`, e.message);
      res.redirect(signInRedirect(locale, { authError: 'oauth_failed' }));
    }
  });
}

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

app.post('/api/contact', limit, async (req, res) => {
  const { name, email, subject, body } = req.body ?? {};
  const values = [text(name), text(email), text(subject), text(body, 3000)];
  if (values.includes(null)) return fail(res, 400, message(req, 'contactRequired'));
  await run('INSERT INTO messages(name,email,subject,body,locale) VALUES(?,?,?,?,?)', [...values, req.locale]);
  if (mailer) {
    try {
      await sendMail({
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
