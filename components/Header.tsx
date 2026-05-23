import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-manga-bg/90 backdrop-blur-lg border-b border-manga-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🌀</span>
            <span className="text-xl font-bold gradient-text font-display tracking-wider">ÇGN B'S PROJECT</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/chapters" className="text-sm font-medium text-gray-300 hover:text-white transition">Chapters</Link>
            <Link href="/arcs" className="text-sm font-medium text-gray-300 hover:text-white transition">Arcs</Link>
            <Link href="/characters" className="text-sm font-medium text-gray-300 hover:text-white transition">Characters</Link>
            <Link href="/locations" className="text-sm font-medium text-gray-300 hover:text-white transition">Locations</Link>
            <Link href="/genres" className="text-sm font-medium text-gray-300 hover:text-white transition">Genres</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}