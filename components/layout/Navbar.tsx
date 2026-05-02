import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800">
      <nav className="flex items-center justify-between px-8 py-4 max-w-7xl mx-auto">
        <Link href="/" className="text-xl font-bold tracking-tighter text-white">
          PORTFOLIO<span className="text-cyan-500">.</span>
        </Link>
        <ul className="flex gap-6 text-sm font-medium text-zinc-400">
          <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
          <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
          <li><Link href="/skills" className="hover:text-white transition-colors">Skills</Link></li>
          <li><Link href="/projects" className="hover:text-white transition-colors">Projects</Link></li>
          <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}
