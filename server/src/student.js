import { Router } from 'express';
import multer from 'multer';
import { mkdirSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { db } from './db.js';
import { localizeRow, localizeRows, message } from './i18n.js';

export function student(auth) {
  const r = Router();
  const course = (id) => db.prepare('SELECT 1 FROM courses WHERE id=? AND active=1').get(id);
  const enrolled = (u, c) => db.prepare('SELECT 1 FROM enrollments WHERE userId=? AND courseId=?').get(u, c);

  r.get('/me/progress', auth, (req, res) => res.json({
    courses: db.prepare('SELECT courseId FROM enrollments WHERE userId=?').all(req.user.id).map((x) => x.courseId),
    lessons: db.prepare('SELECT lessonId FROM completions WHERE userId=?').all(req.user.id).map((x) => x.lessonId),
  }));
  r.post('/courses/:id/enroll', auth, (req, res) => {
    if (!course(req.params.id)) return res.status(404).json({ message: message(req, 'courseNotFound') });
    db.prepare('INSERT OR IGNORE INTO enrollments(userId,courseId) VALUES(?,?)').run(req.user.id, req.params.id);
    res.status(201).json({ ok: true });
  });
  r.get('/courses/:id/lessons', (req, res) => res.json(course(req.params.id)
    ? localizeRows(req, db.prepare('SELECT id,title,titleEn,duration,durationEn FROM lessons WHERE courseId=? AND active=1').all(req.params.id), ['title', 'duration']) : []));
  r.post('/lessons/:id/complete', auth, (req, res) => {
    const l = db.prepare('SELECT courseId FROM lessons WHERE id=? AND active=1').get(req.params.id);
    if (!l || !enrolled(req.user.id, l.courseId)) return res.status(403).json({ message: message(req, 'enrollFirst') });
    db.prepare('INSERT OR IGNORE INTO completions(userId,lessonId) VALUES(?,?)').run(req.user.id, req.params.id);
    res.json({ ok: true });
  });
  r.get('/paths/:id', (req, res) => {
    const path = db.prepare('SELECT * FROM paths WHERE id=? AND active=1').get(req.params.id);
    if (!path) return res.status(404).json({ message: message(req, 'pathNotFound') });
    Object.assign(path, localizeRow(req, path, ['title', 'description', 'levelName', 'duration']));
    path.courses = localizeRows(req, db.prepare('SELECT id,title,titleEn,description,descriptionEn,duration,durationEn FROM courses WHERE pathId=? AND active=1').all(path.id), ['title', 'description', 'duration'])
      .map((c) => ({ ...c, lessonIds: db.prepare('SELECT id FROM lessons WHERE courseId=? AND active=1').all(c.id).map((l) => l.id) }));
    res.json(path);
  });
  return r;
}

mkdirSync('uploads', { recursive: true });
const types = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };
export const upload = multer({
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, done) => done(null, file.mimetype in types),
  storage: multer.diskStorage({ destination: 'uploads',
    filename: (_req, file, done) => done(null, `${randomUUID()}.${types[file.mimetype]}`) }),
}).single('image');
