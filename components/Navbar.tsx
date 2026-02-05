import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-[#010a13] border-b border-gold-500/20 py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-black uppercase italic tracking-tighter text-white">
            LEAGUE<span className="text-gold-500">STATS</span>
          </span>
        </Link>
        <div className="flex gap-8">
          <Link href="/" className="text-zinc-400 hover:text-gold-400 text-xs font-bold uppercase tracking-widest transition-colors">
            Champions
          </Link>
          <Link href="/builds" className="text-zinc-400 hover:text-gold-400 text-xs font-bold uppercase tracking-widest transition-colors">
            My Builds
          </Link>
        </div>
      </div>
    </nav>
  );
}
