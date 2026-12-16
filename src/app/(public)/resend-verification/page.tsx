import { AuthFlow } from '@/features/auth/components/auth-flow';
export default function Page() {
  return <AuthFlow flow='resend-verification' />;
}
