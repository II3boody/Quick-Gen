import { GuestGuard } from '@/app/Components/Auth/Guards';
import SignIn from '@/app/Components/Auth/SignIn';

export default function Route() {
  return <GuestGuard><SignIn /></GuestGuard>;
}
