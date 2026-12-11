import { AuthForm, type Search } from "../AuthForm";

export default function Page({ searchParams }: { searchParams: Search }) {
  return <AuthForm mode="forgot-password" searchParams={searchParams} />;
}
