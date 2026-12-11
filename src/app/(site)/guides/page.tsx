import { Index } from "@/components/Library";
import { collections } from "@/content/library";

export const metadata = { title: collections["guides"].title };
export default function Page() { return <Index name="guides" />; }
