'use client';

import { usePathname } from 'next/navigation';
import type { ComponentType } from 'react';
import { stripLocalePrefix } from './context/LocaleContext';
import AdminRoute from './components/AdminRoute';
import AdminCourses from './views/AdminCourses';
import Certificates from './views/Certificates';
import Contact from './views/Contact';
import CourseDetails from './views/CourseDetails';
import Courses from './views/Courses';
import Info, { INFO } from './views/Info';
import Home from './views/Home';
import Lessons from './views/Lessons';
import Messages from './views/Messages';
import NotFound from './views/NotFound';
import StudentDashboard from './views/StudentDashboard';
import Overview from './views/Overview';
import PathDetails from './views/PathDetails';
import Paths from './views/Paths';
import PromptGenerator from './views/PromptGenerator';
import SignIn from './views/SignIn';
import SignUp from './views/SignUp';
import ForgotPassword from './views/ForgotPassword';
import AuthCallback from './views/AuthCallback';
import Tracks from './views/Tracks';
import Users from './views/Users';
import Verification from './views/Verification';

const adminPages: Record<string, ComponentType> = {
  '/admin': Overview,
  '/admin/users': Users,
  '/admin/tracks': Tracks,
  '/admin/courses': AdminCourses,
  '/admin/lessons': Lessons,
  '/admin/messages': Messages,
  '/admin/certificates': Certificates,
};

export default function App() {
  const pathname = stripLocalePrefix(usePathname().replace(/\/+$/, '') || '/');
  const AdminPage = adminPages[pathname];

  if (AdminPage) return <AdminRoute><AdminPage /></AdminRoute>;
  if (/^\/paths\/[^/]+$/.test(pathname)) return <PathDetails />;
  if (/^\/courses\/[^/]+$/.test(pathname)) return <CourseDetails />;

  if (Object.hasOwn(INFO, pathname)) return <Info path={pathname} />;

  switch (pathname) {
    case '/': return <Home />;
    case '/dashboard': return <StudentDashboard />;
    case '/paths': return <Paths />;
    case '/courses': return <Courses />;
    case '/prompt': return <PromptGenerator />;
    case '/verify': return <Verification />;
    case '/contact': return <Contact />;
    case '/sign-in': return <SignIn />;
    case '/sign-up': return <SignUp />;
    case '/forgot-password': return <ForgotPassword />;
    case '/auth/callback': return <AuthCallback />;
    default: return <NotFound />;
  }
}
