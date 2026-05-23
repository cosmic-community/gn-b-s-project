import Link from 'next/link';
import { MangaSeries } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function MangaHero({ series }: { series: MangaSeries }) {
  const banner = series.metadata?.banner_image;
  const cover = series.metadata?.cover_art;
  const title = getMetafieldValue(series.metadata?.series_title) || series.title;
  const subtitle = getMetafieldValue(series.metadata?.subtitle);
  const synopsis = getMetafieldValue(series.metadata?.synopsis);
  const status = getMetafieldValue(series.metadata?.status);

  return (
    <section className="relative overflow-hidden">
      {banner && (
        <div className="absolute inset-0">
          <img
            src={`${banner.imgix_url}?w=2400&h=1200&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-manga-bg via-manga-bg/80 to-transparent" />
        </div>
      )}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {cover && (
            <div className="relative">
              <img
                src={`${cover.imgix_url}?w=800&h=1200&fit=crop&auto=format,compress`}
                alt={title}
                className="rounded-lg shadow-2xl max-w-sm mx-auto"
              />
            </div>
          )}
          <div>
            {status && (
              <span className="inline-block px-3 py-1 bg-manga-accent/20 border border-manga-accent text-manga-accent text-xs font-semibold rounded-full mb-4">
                {status}
              </span>
            )}
            <h1 className="text-5xl lg:text-7xl font-display tracking-wider gradient-text mb-4">{title}</h1>
            {subtitle && <p className="text-xl text-gray-400 mb-6">{subtitle}</p>}
            {synopsis && <p className="text-gray-300 leading-relaxed mb-8 line-clamp-4">{synopsis}</p>}
            <div className="flex gap-4">
              <Link
                href="/chapters"
                className="px-6 py-3 bg-gradient-to-r from-manga-pink to-manga-accent text-white font-semibold rounded-lg hover:opacity-90 transition"
              >
                Start Reading
              </Link>
              <Link
                href={`/series/${series.slug}`}
                className="px-6 py-3 border border-manga-border text-gray-300 font-semibold rounded-lg hover:border-manga-accent transition"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}