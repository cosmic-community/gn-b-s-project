// app/chapters/[slug]/page.tsx
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getChapterBySlug, getChapters, getMetafieldValue } from '@/lib/cosmic';

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const chapter = await getChapterBySlug(slug);

  if (!chapter) {
    notFound();
  }

  const allChapters = await getChapters();
  const currentIndex = allChapters.findIndex((c) => c.id === chapter.id);
  const prevChapter = currentIndex > 0 ? allChapters[currentIndex - 1] : null;
  const nextChapter = currentIndex < allChapters.length - 1 ? allChapters[currentIndex + 1] : null;

  const title = getMetafieldValue(chapter.metadata?.chapter_title) || chapter.title;
  const number = chapter.metadata?.chapter_number;
  const synopsis = getMetafieldValue(chapter.metadata?.synopsis);
  const cover = chapter.metadata?.cover_page;
  const pages = chapter.metadata?.pages || [];
  const commentary = getMetafieldValue(chapter.metadata?.author_commentary);
  const featuredCharacters = chapter.metadata?.featured_characters || [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 text-center">
        {number !== undefined && (
          <p className="text-sm text-manga-accent font-semibold mb-2">CHAPTER {number}</p>
        )}
        <h1 className="text-4xl lg:text-5xl font-display tracking-wider gradient-text mb-4">{title}</h1>
        {synopsis && <p className="text-gray-400 max-w-2xl mx-auto">{synopsis}</p>}
      </div>

      {cover && (
        <div className="mb-2">
          <img
            src={`${cover.imgix_url}?w=1600&h=2400&fit=max&auto=format,compress`}
            alt={`${title} cover`}
            className="w-full rounded-lg"
          />
        </div>
      )}

      <div className="space-y-2">
        {pages.map((page, idx) => (
          <div key={idx} className="bg-manga-card rounded-lg overflow-hidden">
            <img
              src={`${page.imgix_url}?w=1600&h=2400&fit=max&auto=format,compress`}
              alt={`Page ${idx + 1}`}
              className="w-full"
            />
          </div>
        ))}
      </div>

      {pages.length === 0 && !cover && (
        <p className="text-center text-gray-500 py-12">No pages available for this chapter yet.</p>
      )}

      <div className="flex items-center justify-between mt-12 pt-8 border-t border-manga-border">
        {prevChapter ? (
          <Link href={`/chapters/${prevChapter.slug}`} className="px-4 py-2 bg-manga-card border border-manga-border rounded-lg hover:border-manga-accent transition">
            ← Previous
          </Link>
        ) : <div />}
        <Link href="/chapters" className="text-gray-400 hover:text-white transition">All Chapters</Link>
        {nextChapter ? (
          <Link href={`/chapters/${nextChapter.slug}`} className="px-4 py-2 bg-manga-card border border-manga-border rounded-lg hover:border-manga-accent transition">
            Next →
          </Link>
        ) : <div />}
      </div>

      {commentary && (
        <div className="mt-12 p-6 bg-manga-card border border-manga-border rounded-lg">
          <h3 className="text-lg font-semibold text-white mb-3">Author's Commentary</h3>
          <div className="text-gray-300 prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: commentary }} />
        </div>
      )}

      {featuredCharacters.length > 0 && (
        <div className="mt-12">
          <h3 className="text-2xl font-display tracking-wider text-white mb-4">FEATURED CHARACTERS</h3>
          <div className="flex flex-wrap gap-3">
            {featuredCharacters.map((char) => (
              <Link
                key={char.id}
                href={`/characters/${char.slug}`}
                className="px-4 py-2 bg-manga-card border border-manga-border rounded-lg hover:border-manga-accent transition text-sm"
              >
                {getMetafieldValue(char.metadata?.name) || char.title}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}