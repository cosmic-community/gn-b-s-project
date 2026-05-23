import Link from 'next/link';
import { getMangaSeries, getChapters, getCharacters, getStoryArcs } from '@/lib/cosmic';
import MangaHero from '@/components/MangaHero';
import ChapterCard from '@/components/ChapterCard';
import CharacterCard from '@/components/CharacterCard';
import ArcCard from '@/components/ArcCard';

export default async function HomePage() {
  const [series, chapters, characters, arcs] = await Promise.all([
    getMangaSeries(),
    getChapters(),
    getCharacters(),
    getStoryArcs(),
  ]);

  const featuredSeries = series[0];
  const recentChapters = chapters.slice(-6).reverse();
  const featuredCharacters = characters.slice(0, 4);
  const recentArcs = arcs.slice(0, 3);

  return (
    <div>
      {featuredSeries ? (
        <MangaHero series={featuredSeries} />
      ) : (
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-5xl font-display gradient-text mb-4">Welcome to Çgn B's Project</h1>
          <p className="text-gray-400">No manga series found. Add one in your Cosmic bucket to get started.</p>
        </div>
      )}

      {recentChapters.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-display tracking-wider text-white">LATEST CHAPTERS</h2>
            <Link href="/chapters" className="text-sm text-manga-accent hover:text-manga-pink transition">View All →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {recentChapters.map((chapter) => (
              <ChapterCard key={chapter.id} chapter={chapter} />
            ))}
          </div>
        </section>
      )}

      {recentArcs.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-display tracking-wider text-white">STORY ARCS</h2>
            <Link href="/arcs" className="text-sm text-manga-accent hover:text-manga-pink transition">View All →</Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentArcs.map((arc) => (
              <ArcCard key={arc.id} arc={arc} />
            ))}
          </div>
        </section>
      )}

      {featuredCharacters.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-display tracking-wider text-white">FEATURED CHARACTERS</h2>
            <Link href="/characters" className="text-sm text-manga-accent hover:text-manga-pink transition">View All →</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featuredCharacters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}