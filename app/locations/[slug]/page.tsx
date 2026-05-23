// app/locations/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getLocationBySlug, getMetafieldValue } from '@/lib/cosmic';

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = await getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

  const name = getMetafieldValue(location.metadata?.location_name) || location.title;
  const description = getMetafieldValue(location.metadata?.description);
  const significance = getMetafieldValue(location.metadata?.significance);
  const region = getMetafieldValue(location.metadata?.region);
  const image = location.metadata?.image;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {image && (
        <div className="rounded-xl overflow-hidden mb-8 aspect-video">
          <img
            src={`${image.imgix_url}?w=2000&h=1125&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {region && (
        <span className="inline-block px-3 py-1 bg-manga-orange/20 border border-manga-orange text-manga-orange text-xs font-bold rounded-full mb-4 uppercase">
          {region}
        </span>
      )}
      <h1 className="text-5xl lg:text-6xl font-display tracking-wider gradient-text mb-6">{name}</h1>

      {description && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-3">Description</h2>
          <div className="text-gray-300 prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: description }} />
        </div>
      )}

      {significance && (
        <div className="mb-8 p-6 bg-manga-card border border-manga-border rounded-lg">
          <h2 className="text-xl font-semibold text-white mb-3">Significance</h2>
          <div className="text-gray-300 prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: significance }} />
        </div>
      )}

      <Link href="/locations" className="text-manga-accent hover:text-manga-pink transition">← Back to all locations</Link>
    </div>
  );
}