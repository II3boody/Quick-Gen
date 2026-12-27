import { DatabaseSync } from 'node:sqlite';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

export const db = new DatabaseSync(process.env.DB_FILE ?? 'quickgen.db');
db.exec(`PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  password TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'student', active INTEGER NOT NULL DEFAULT 1, createdAt TEXT DEFAULT CURRENT_DATE);
CREATE TABLE IF NOT EXISTS paths(id INTEGER PRIMARY KEY, title TEXT NOT NULL, titleEn TEXT, description TEXT, descriptionEn TEXT,
  levelName TEXT, levelNameEn TEXT, duration TEXT, durationEn TEXT,
  price REAL NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS courses(id INTEGER PRIMARY KEY, title TEXT NOT NULL, titleEn TEXT, description TEXT, descriptionEn TEXT,
  level TEXT, levelEn TEXT, duration TEXT, durationEn TEXT,
  price REAL NOT NULL DEFAULT 0, pathId INTEGER REFERENCES paths(id), active INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS lessons(id INTEGER PRIMARY KEY, title TEXT NOT NULL, titleEn TEXT, duration TEXT, durationEn TEXT,
  courseId INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE, active INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS certificates(id INTEGER PRIMARY KEY, code TEXT NOT NULL UNIQUE,
  userId INTEGER NOT NULL REFERENCES users(id), courseId INTEGER NOT NULL REFERENCES courses(id),
  issuedAt TEXT DEFAULT CURRENT_DATE, active INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS messages(id INTEGER PRIMARY KEY, name TEXT, email TEXT, subject TEXT, body TEXT,
  locale TEXT NOT NULL DEFAULT 'ar', createdAt TEXT DEFAULT CURRENT_TIMESTAMP);`);

db.exec(`CREATE TABLE IF NOT EXISTS enrollments(userId INTEGER REFERENCES users(id) ON DELETE CASCADE,
  courseId INTEGER REFERENCES courses(id) ON DELETE CASCADE, PRIMARY KEY(userId,courseId));
CREATE TABLE IF NOT EXISTS completions(userId INTEGER REFERENCES users(id) ON DELETE CASCADE,
  lessonId INTEGER REFERENCES lessons(id) ON DELETE CASCADE, PRIMARY KEY(userId,lessonId));`);
const columns = {
  paths: { titleEn: 'TEXT', descriptionEn: 'TEXT', levelNameEn: 'TEXT', durationEn: 'TEXT' },
  courses: { titleEn: 'TEXT', descriptionEn: 'TEXT', levelEn: 'TEXT', durationEn: 'TEXT', thumbnailUrl: 'TEXT' },
  lessons: { titleEn: 'TEXT', durationEn: 'TEXT' },
  messages: { locale: "TEXT NOT NULL DEFAULT 'ar'" },
};
for (const [table, additions] of Object.entries(columns)) {
  const existing = new Set(db.prepare(`PRAGMA table_info(${table})`).all().map((column) => column.name));
  for (const [column, definition] of Object.entries(additions)) {
    if (!existing.has(column)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  }
}

export function hashPassword(p, salt = randomBytes(16).toString('hex')) {
  return `${salt}:${scryptSync(p, salt, 64).toString('hex')}`;
}
export const checkPassword = (p, stored) =>
  timingSafeEqual(Buffer.from(hashPassword(p, stored.split(':')[0])), Buffer.from(stored));

const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (ADMIN_EMAIL && ADMIN_PASSWORD)
  db.prepare("INSERT OR IGNORE INTO users(name,email,password,role) VALUES('Admin',?,?,'admin')")
    .run(ADMIN_EMAIL, hashPassword(ADMIN_PASSWORD));
