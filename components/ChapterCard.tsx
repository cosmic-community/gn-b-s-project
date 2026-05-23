import Link from 'next/link';
import { Chapter } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function ChapterCard({ chapter }: { chapter: Chapter }) {
  const cover = chapter.metadata?.cover_page;
  const title = getMetafieldValue(chapter.metadata?.chapter_title) || chapter.title;
  const number = chapter.metadata?.chapter_number;
  const synopsis = getMetafieldValue(chapter.metadata?.synopsis);
  const pageCount = chapter.metadata?.page_count;

  return (
    <Link href={`/chapters/${chapter.slug}`} className="manga-card rounded-lg overflow-hidden block group">
      {cover && (
        <div className="aspect-[3/4] overflow-hidden bg-manga-bg">
          <img
            src={`${cover.imgix_url}?w=600&h=800&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-4">
        {number !== undefined && (
          <p className="text-xs text-manga-accent font-semibold mb-1">CHAPTER {number}</p>
        )}
        <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1">{title}</h3>
        {synopsis && <p className="text-sm text-gray-400 line-clamp-2 mb-2">{synopsis}</p>}
        {pageCount && <p className="text-xs text-gray-500">{pageCount} pages</p>}
      </div>
    </Link>
  );
}