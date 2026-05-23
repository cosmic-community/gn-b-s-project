import { getChapters } from '@/lib/cosmic';
import ChapterCard from '@/components/ChapterCard';

export default async function ChaptersPage() {
  const chapters = await getChapters();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl lg:text-5xl font-display tracking-wider gradient-text mb-2">ALL CHAPTERS</h1>
      <p className="text-gray-400 mb-10">Browse through every chapter of the journey.</p>
      {chapters.length === 0 ? (
        <p className="text-gray-500">No chapters available yet.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {chapters.map((chapter) => (
            <ChapterCard key={chapter.id} chapter={chapter} />
          ))}
        </div>
      )}
    </div>
  );
}