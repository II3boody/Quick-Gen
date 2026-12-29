import { AdminGuard } from '@/app/Components/Auth/Guards';
import DashboardShell from '@/app/Components/Dashboard/DashboardShell';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <AdminGuard><DashboardShell>{children}</DashboardShell></AdminGuard>;
}
