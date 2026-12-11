import Link from "next/link";
export default function NotFound() {
  return <div className="green grid min-h-screen place-items-center p-6 text-center"><div><h1 className="h2">Page not found</h1><Link href="/" className="btn btn-lime mt-6">Back home</Link></div></div>;
}
