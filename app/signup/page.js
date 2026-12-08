// @purpose Sign-up page.
import AuthForm from '../../components/AuthForm';
import { signupAction } from '../actions';

export const metadata = { title: "Sign up" };
export const dynamic = "force-dynamic";

export default async function Signup({ searchParams }) {
  const sp = await searchParams;
  return <AuthForm mode="signup" action={signupAction} error={sp.error} next={sp.next} />;
}
