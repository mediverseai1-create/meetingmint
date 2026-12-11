import { Index } from "@/components/Library";
import { collections } from "@/content/library";

export const metadata = { title: collections["customers"].title };
export default function Page() { return <Index name="customers" />; }
