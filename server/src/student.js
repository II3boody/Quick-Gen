import { Router } from 'express';
import multer from 'multer';
import { mkdirSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { all, one, run } from './db.js';
import { localizeRow, localizeRows, message } from './i18n.js';

export function student(auth) {
  const r = Router();
  const course = (id) => one('SELECT 1 FROM courses WHERE id=? AND active=1',[id]);
  const enrolled = (u, c) => one('SELECT 1 FROM enrollments WHERE userId=? AND courseId=?',[u,c]);

  r.get('/me/progress', auth, async (req, res) => res.json({
    courses: (await all('SELECT courseId FROM enrollments WHERE userId=?',[req.user.id])).map((x) => x.courseId),
    lessons: (await all('SELECT lessonId FROM completions WHERE userId=?',[req.user.id])).map((x) => x.lessonId),
  }));
  r.get('/me/notifications', auth, async (req, res) => res.json({
    pendingLessons: Number((await one(`SELECT COUNT(*) n FROM enrollments e
      JOIN lessons l ON l.courseId=e.courseId AND l.active=1
      LEFT JOIN completions c ON c.lessonId=l.id AND c.userId=e.userId
      WHERE e.userId=? AND c.lessonId IS NULL`,[req.user.id])).n),
  }));
  r.get('/me/certificates', auth, async (req, res) => res.json(localizeRows(req, await all(
    'SELECT ct.code, c.title courseTitle, c.titleEn courseTitleEn FROM certificates ct JOIN courses c ON c.id=ct.courseId WHERE ct.userId=? AND ct.active=1',[req.user.id]), ['courseTitle'])));
  r.post('/courses/:id/enroll', auth, async (req, res) => {
    if (!(await course(req.params.id))) return res.status(404).json({ message: message(req, 'courseNotFound') });
    await run('INSERT OR IGNORE INTO enrollments(userId,courseId) VALUES(?,?)',[req.user.id, req.params.id]);
    res.status(201).json({ ok: true });
  });
  r.get('/courses/:id/lessons', async (req, res) => res.json((await course(req.params.id))
    ? localizeRows(req, await all('SELECT id,title,titleEn,duration,durationEn FROM lessons WHERE courseId=? AND active=1',[req.params.id]), ['title', 'duration']) : []));
  r.post('/lessons/:id/complete', auth, async (req, res) => {
    const l = await one('SELECT courseId FROM lessons WHERE id=? AND active=1',[req.params.id]);
    if (!l || !(await enrolled(req.user.id, l.courseId))) return res.status(403).json({ message: message(req, 'enrollFirst') });
    await run('INSERT OR IGNORE INTO completions(userId,lessonId) VALUES(?,?)',[req.user.id, req.params.id]);
    res.json({ ok: true });
  });
  r.get('/paths/:id', async (req, res) => {
    const path = await one('SELECT * FROM paths WHERE id=? AND active=1',[req.params.id]);
    if (!path) return res.status(404).json({ message: message(req, 'pathNotFound') });
    Object.assign(path, localizeRow(req, path, ['title', 'description', 'levelName', 'duration']));
    path.courses = await Promise.all(localizeRows(req, await all('SELECT id,title,titleEn,description,descriptionEn,duration,durationEn FROM courses WHERE pathId=? AND active=1',[path.id]), ['title', 'description', 'duration'])
      .map(async (c) => ({ ...c, lessonIds: (await all('SELECT id FROM lessons WHERE courseId=? AND active=1',[c.id])).map((l) => l.id) })));
    res.json(path);
  });
  return r;
}

const types = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };
const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
export const cloudinaryEnabled = !!(CLOUDINARY_CLOUD_NAME && CLOUDINARY_API_KEY && CLOUDINARY_API_SECRET);
let cloudinary = null;
if (cloudinaryEnabled) {
  ({ v2: cloudinary } = await import('cloudinary'));
  cloudinary.config({ cloud_name: CLOUDINARY_CLOUD_NAME, api_key: CLOUDINARY_API_KEY, api_secret: CLOUDINARY_API_SECRET, secure: true });
} else {
  mkdirSync('uploads', { recursive: true });
}
const multerUpload = multer({
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, done) => done(null, file.mimetype in types),
  storage: cloudinaryEnabled ? multer.memoryStorage()
    : multer.diskStorage({ destination: 'uploads',
        filename: (_req, file, done) => done(null, `${randomUUID()}.${types[file.mimetype]}`) }),
}).single('image');
// Sets req.file.url: Cloudinary secure_url, or local /uploads path.
export const upload = (req, res, next) => multerUpload(req, res, async (err) => {
  if (err || !req.file) return next(err);
  if (!cloudinaryEnabled) { req.file.url = `/uploads/${req.file.filename}`; return next(); }
  try {
    const out = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: process.env.CLOUDINARY_FOLDER ?? 'quickgen', resource_type: 'image' },
        (e, result) => (e ? reject(e) : resolve(result)));
      stream.end(req.file.buffer);
    });
    req.file.url = out.secure_url;
    next();
  } catch (e) { next(e); }
});
