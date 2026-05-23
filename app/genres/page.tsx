import { getGenres, getMetafieldValue } from '@/lib/cosmic';

export default async function GenresPage() {
  const genres = await getGenres();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl lg:text-5xl font-display tracking-wider gradient-text mb-2">GENRES</h1>
      <p className="text-gray-400 mb-10">The flavors that define this story.</p>
      {genres.length === 0 ? (
        <p className="text-gray-500">No genres available yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {genres.map((genre) => {
            const name = getMetafieldValue(genre.metadata?.genre_name) || genre.title;
            const description = getMetafieldValue(genre.metadata?.description);

            return (
              <div key={genre.id} className="manga-card rounded-lg p-6">
                <h3 className="text-xl font-bold text-white mb-2">{name}</h3>
                {description && <p className="text-sm text-gray-400">{description}</p>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}