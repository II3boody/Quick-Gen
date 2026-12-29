import { GuestGuard } from '@/app/Components/Auth/Guards';
import ForgotPassword from '@/app/Components/Auth/ForgotPassword';

export default function Route() {
  return <GuestGuard><ForgotPassword /></GuestGuard>;
}
