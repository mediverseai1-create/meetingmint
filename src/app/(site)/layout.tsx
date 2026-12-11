import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AskBar } from "@/components/AskBar";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (<><Header /><main>{children}</main><Footer /><AskBar /></>);
}
