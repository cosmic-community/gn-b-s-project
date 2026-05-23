import Link from 'next/link';
import { StoryArc } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function ArcCard({ arc }: { arc: StoryArc }) {
  const cover = arc.metadata?.cover_image;
  const title = getMetafieldValue(arc.metadata?.arc_title) || arc.title;
  const number = arc.metadata?.arc_number;
  const summary = getMetafieldValue(arc.metadata?.summary);
  const status = getMetafieldValue(arc.metadata?.status);
  const chapterRange = getMetafieldValue(arc.metadata?.chapter_range);

  return (
    <Link href={`/arcs/${arc.slug}`} className="manga-card rounded-lg overflow-hidden block group">
      {cover && (
        <div className="aspect-video overflow-hidden bg-manga-bg">
          <img
            src={`${cover.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          {number !== undefined && (
            <span className="text-xs text-manga-pink font-bold">ARC {number}</span>
          )}
          {status && (
            <span className="px-2 py-0.5 text-xs bg-manga-border rounded text-gray-300">{status}</span>
          )}
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        {chapterRange && <p className="text-xs text-gray-500 mb-2">Chapters {chapterRange}</p>}
        {summary && <p className="text-sm text-gray-400 line-clamp-3">{summary}</p>}
      </div>
    </Link>
  );
}