import { api } from '@/lib/api';

export type Row = Record<string, any>;
export interface AdminOverview { stats: Row; courses: Row[]; messages: Row[] }

export async function getAdminOverview(): Promise<AdminOverview> {
  const [stats, courses, messages] = await Promise.all([
    api<Row>('/api/admin/stats'), api<Row[]>('/api/admin/courses'), api<Row[]>('/api/admin/messages')]);
  return { stats, courses, messages };
}

export async function getStudentDashboard() {
  const [all, mine, certificates] = await Promise.all([
    api<Row[]>('/api/courses'), api<{ courses: number[]; lessons: number[] }>('/api/me/progress'), api<Row[]>('/api/me/certificates')]);
  const courses = await Promise.all(all.filter((c) => mine.courses.includes(c.id)).map(async (c) => {
    const lessons = (await api<Row[]>(`/api/courses/${c.id}/lessons`)).map((l): Row => ({ ...l, done: mine.lessons.includes(l.id) }));
    return { ...c, lessons, done: lessons.filter((l) => l.done).length, next: lessons.find((l) => !l.done) } as Row;
  }));
  return { courses, certificates };
}
