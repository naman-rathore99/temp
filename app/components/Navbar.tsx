import Link from "next/link";
import { Button } from "./ui/button";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="text-xl font-bold tracking-tighter text-white"
          >
            MP<span className="text-blue-500">CONVENT.</span>
          </Link>
          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-400">
            <Link href="/academics" className="hover:text-white transition">
              Academics
            </Link>
            <Link href="/facilities" className="hover:text-white transition">
              Campus
            </Link>
            <Link href="/about" className="hover:text-white transition">
              About
            </Link>
          </div>
        </div>

        <div className="flex gap-4">
          <Link href="/login">
            <Button variant="ghost" className="text-white hover:bg-white/10">
              Log in
            </Button>
          </Link>
          <Link href="/apply">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6">
              Apply Now
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
