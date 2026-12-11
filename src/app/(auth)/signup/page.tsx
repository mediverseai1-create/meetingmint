import { AuthForm, type Search } from "../AuthForm";

export default function Page({ searchParams }: { searchParams: Search }) {
  return <AuthForm mode="signup" searchParams={searchParams} />;
}
