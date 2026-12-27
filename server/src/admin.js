import { Router } from 'express';
import { db } from './db.js';
import { localizeRows, message } from './i18n.js';

// Whitelisted columns per resource; `need` is required on create.
const resources = {
  users: { cols: ['name', 'email', 'active'], create: false,
    list: "SELECT id,name,email,active,createdAt FROM users WHERE role='student'", where: " AND role='student'" },
  paths: { cols: ['title', 'titleEn', 'description', 'descriptionEn', 'levelName', 'levelNameEn', 'duration', 'durationEn', 'price', 'active'], need: ['title', 'titleEn'],
    list: 'SELECT p.*, (SELECT COUNT(*) FROM courses WHERE pathId=p.id) coursesCount, (SELECT COUNT(DISTINCT e.userId) FROM enrollments e JOIN courses c ON c.id=e.courseId WHERE c.pathId=p.id) studentsCount FROM paths p' },
  courses: { cols: ['title', 'titleEn', 'description', 'descriptionEn', 'level', 'levelEn', 'duration', 'durationEn', 'price', 'pathId', 'thumbnailUrl', 'active'], need: ['title', 'titleEn'],
    list: 'SELECT c.*, p.title pathTitle, p.titleEn pathTitleEn, (SELECT COUNT(*) FROM lessons WHERE courseId=c.id) lessonsCount, (SELECT COUNT(*) FROM enrollments WHERE courseId=c.id) studentsCount FROM courses c LEFT JOIN paths p ON p.id=c.pathId' },
  lessons: { cols: ['title', 'titleEn', 'duration', 'durationEn', 'courseId', 'active'], need: ['title', 'titleEn', 'courseId'],
    list: 'SELECT l.*, c.title courseTitle, c.titleEn courseTitleEn FROM lessons l JOIN courses c ON c.id=l.courseId' },
  certificates: { cols: ['userId', 'courseId', 'active'], need: ['userId', 'courseId'],
    list: 'SELECT ct.*, u.name student, c.title courseTitle, c.titleEn courseTitleEn FROM certificates ct JOIN users u ON u.id=ct.userId JOIN courses c ON c.id=ct.courseId' },
};

const localizedFields = {
  paths: ['title', 'description', 'levelName', 'duration'],
  courses: ['title', 'description', 'level', 'duration', 'pathTitle'],
  lessons: ['title', 'duration', 'courseTitle'],
  certificates: ['courseTitle'],
};

export function admin(newCode) {
  const r = Router();
  r.get('/stats', (_req, res) => {
    const count = (from) => db.prepare(`SELECT COUNT(*) n FROM ${from}`).get().n;
    res.json({ users: count("users WHERE role='student'"), paths: count('paths WHERE active=1'),
      courses: count('courses'), certificates: count('certificates WHERE active=1') });
  });

  r.get('/messages', (_req, res) => res.json(db.prepare('SELECT * FROM messages ORDER BY id DESC').all()));
  r.delete('/messages/:id', (req, res) => { db.prepare('DELETE FROM messages WHERE id=?').run(req.params.id); res.json({ ok: true }); });

  for (const [name, { cols, need = [], list, where = '', create = true }] of Object.entries(resources)) {
    const pick = (body = {}) => Object.fromEntries(cols.filter((c) => body[c] !== undefined).map((c) => {
      let v = body[c] === '' ? null : body[c];
      if (typeof v === 'boolean') v = Number(v);
      if (v !== null && !['string', 'number'].includes(typeof v)) throw Object.assign(new Error('bad'), { status: 400 });
      if (v === null && ['name', 'email', 'title', 'titleEn', 'price', 'active'].includes(c)) throw Object.assign(new Error('bad'), { status: 400 });
      return [c, v];
    }));

    r.get(`/${name}`, (req, res) => res.json(localizeRows(req, db.prepare(list).all(), localizedFields[name] ?? [])));
    if (create) r.post(`/${name}`, (req, res) => {
      const data = pick(req.body);
      if (need.some((c) => !data[c])) return res.status(400).json({ message: message(req, 'requiredFields') });
      if (name === 'certificates') data.code = newCode();
      const keys = Object.keys(data);
      const out = db.prepare(`INSERT INTO ${name}(${keys}) VALUES(${keys.map(() => '?')})`).run(...Object.values(data));
      res.status(201).json({ id: Number(out.lastInsertRowid) });
    });
    r.patch(`/${name}/:id`, (req, res) => {
      const data = pick(req.body);
      const keys = Object.keys(data);
      if (!keys.length) return res.status(400).json({ message: message(req, 'noData') });
      const out = db.prepare(`UPDATE ${name} SET ${keys.map((k) => `${k}=?`)} WHERE id=?${where}`).run(...Object.values(data), req.params.id);
      res.status(out.changes ? 200 : 404).json({ ok: !!out.changes });
    });
    r.delete(`/${name}/:id`, (req, res) => {
      const out = db.prepare(`DELETE FROM ${name} WHERE id=?${where}`).run(req.params.id);
      res.status(out.changes ? 200 : 404).json({ ok: !!out.changes });
    });
  }
  return r;
}
