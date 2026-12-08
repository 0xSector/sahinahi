// @purpose Log-in page.
import AuthForm from '../../components/AuthForm';
import { loginAction } from '../actions';

export const metadata = { title: "Log in" };
export const dynamic = "force-dynamic";

export default async function Login({ searchParams }) {
  const sp = await searchParams;
  return <AuthForm mode="login" action={loginAction} error={sp.error} next={sp.next} />;
}
