import Link from 'next/link';
import { getLocations, getMetafieldValue } from '@/lib/cosmic';

export default async function LocationsPage() {
  const locations = await getLocations();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl lg:text-5xl font-display tracking-wider gradient-text mb-2">LOCATIONS</h1>
      <p className="text-gray-400 mb-10">Explore the world where the story unfolds.</p>
      {locations.length === 0 ? (
        <p className="text-gray-500">No locations available yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location) => {
            const name = getMetafieldValue(location.metadata?.location_name) || location.title;
            const description = getMetafieldValue(location.metadata?.description);
            const region = getMetafieldValue(location.metadata?.region);
            const image = location.metadata?.image;

            return (
              <Link key={location.id} href={`/locations/${location.slug}`} className="manga-card rounded-lg overflow-hidden block group">
                {image && (
                  <div className="aspect-video overflow-hidden bg-manga-bg">
                    <img
                      src={`${image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
                      alt={name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-5">
                  {region && (
                    <span className="text-xs text-manga-orange font-semibold uppercase">{region}</span>
                  )}
                  <h3 className="text-xl font-bold text-white mt-1 mb-2">{name}</h3>
                  {description && <p className="text-sm text-gray-400 line-clamp-3">{description}</p>}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}