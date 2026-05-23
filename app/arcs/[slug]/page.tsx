// app/arcs/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getStoryArcBySlug, getChapters, getMetafieldValue } from '@/lib/cosmic';
import ChapterCard from '@/components/ChapterCard';

export default async function ArcPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const arc = await getStoryArcBySlug(slug);

  if (!arc) {
    notFound();
  }

  const allChapters = await getChapters();
  const arcChapters = allChapters.filter((c) => c.metadata?.story_arc?.id === arc.id);

  const title = getMetafieldValue(arc.metadata?.arc_title) || arc.title;
  const number = arc.metadata?.arc_number;
  const summary = getMetafieldValue(arc.metadata?.summary);
  const cover = arc.metadata?.cover_image;
  const status = getMetafieldValue(arc.metadata?.status);
  const chapterRange = getMetafieldValue(arc.metadata?.chapter_range);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {cover && (
        <div className="relative h-64 lg:h-96 rounded-xl overflow-hidden mb-8">
          <img
            src={`${cover.imgix_url}?w=2400&h=1000&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-manga-bg to-transparent" />
        </div>
      )}

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          {number !== undefined && (
            <span className="px-3 py-1 bg-manga-pink/20 border border-manga-pink text-manga-pink text-xs font-bold rounded-full">
              ARC {number}
            </span>
          )}
          {status && (
            <span className="px-3 py-1 bg-manga-card border border-manga-border text-gray-300 text-xs rounded-full">
              {status}
            </span>
          )}
        </div>
        <h1 className="text-4xl lg:text-6xl font-display tracking-wider gradient-text mb-3">{title}</h1>
        {chapterRange && <p className="text-gray-500 mb-4">Chapters {chapterRange}</p>}
        {summary && <p className="text-lg text-gray-300 leading-relaxed max-w-3xl">{summary}</p>}
      </div>

      {arcChapters.length > 0 && (
        <div>
          <h2 className="text-2xl font-display tracking-wider text-white mb-6">CHAPTERS IN THIS ARC</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {arcChapters.map((chapter) => (
              <ChapterCard key={chapter.id} chapter={chapter} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-12">
        <Link href="/arcs" className="text-manga-accent hover:text-manga-pink transition">← Back to all arcs</Link>
      </div>
    </div>
  );
}