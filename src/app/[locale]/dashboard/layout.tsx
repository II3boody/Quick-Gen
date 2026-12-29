import { StudentGuard } from '@/app/Components/Auth/Guards';
import DashboardShell from '@/app/Components/Dashboard/DashboardShell';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <StudentGuard><DashboardShell>{children}</DashboardShell></StudentGuard>;
}
