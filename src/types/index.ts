export interface Path {
  id: number;
  title: string;
  description?: string;
  icon?: string;
  levelName?: string;
  coursesCount?: number;
  duration?: string;
  price: number;
}

export interface Course {
  id: number;
  title: string;
  description?: string;
  thumbnailUrl?: string;
  level?: string;
  duration?: string;
  studentsCount?: number;
  lessonsCount?: number;
  rating?: number;
  price?: number;
}

export type Role = 'admin' | 'student';

export interface User {
  name: string;
  email: string;
  role: Role;
}
