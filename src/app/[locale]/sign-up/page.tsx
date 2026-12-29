import { GuestGuard } from '@/app/Components/Auth/Guards';
import SignUp from '@/app/Components/Auth/SignUp';

export default function Route() {
  return <GuestGuard><SignUp /></GuestGuard>;
}
