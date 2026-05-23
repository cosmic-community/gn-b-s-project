// app/characters/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getCharacterBySlug, getMetafieldValue } from '@/lib/cosmic';

export default async function CharacterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const character = await getCharacterBySlug(slug);

  if (!character) {
    notFound();
  }

  const name = getMetafieldValue(character.metadata?.name) || character.title;
  const alias = getMetafieldValue(character.metadata?.alias);
  const role = getMetafieldValue(character.metadata?.role);
  const age = getMetafieldValue(character.metadata?.age);
  const gender = getMetafieldValue(character.metadata?.gender);
  const bio = getMetafieldValue(character.metadata?.bio);
  const abilities = getMetafieldValue(character.metadata?.abilities);
  const art = character.metadata?.character_art;
  const gallery = character.metadata?.gallery || [];
  const themeColor = getMetafieldValue(character.metadata?.theme_color) || '#7c3aed';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid lg:grid-cols-2 gap-12 mb-12">
        {art && (
          <div className="relative">
            <img
              src={`${art.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
              alt={name}
              className="rounded-xl w-full"
            />
            <div
              className="absolute bottom-0 left-0 right-0 h-2 rounded-b-xl"
              style={{ backgroundColor: themeColor }}
            />
          </div>
        )}
        <div>
          {role && (
            <span
              className="inline-block px-3 py-1 text-xs font-bold rounded-full mb-4"
              style={{ backgroundColor: `${themeColor}33`, color: themeColor }}
            >
              {role}
            </span>
          )}
          <h1 className="text-5xl lg:text-6xl font-display tracking-wider text-white mb-2">{name}</h1>
          {alias && <p className="text-2xl italic text-gray-400 mb-6">"{alias}"</p>}

          <div className="grid grid-cols-2 gap-4 mb-6">
            {age && (
              <div className="bg-manga-card border border-manga-border rounded-lg p-4">
                <p className="text-xs text-gray-500 uppercase mb-1">Age</p>
                <p className="text-white font-semibold">{age}</p>
              </div>
            )}
            {gender && (
              <div className="bg-manga-card border border-manga-border rounded-lg p-4">
                <p className="text-xs text-gray-500 uppercase mb-1">Gender</p>
                <p className="text-white font-semibold">{gender}</p>
              </div>
            )}
          </div>

          {bio && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-2">Biography</h3>
              <div className="text-gray-300 prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: bio }} />
            </div>
          )}

          {abilities && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white mb-2">Abilities</h3>
              <div className="text-gray-300 prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: abilities }} />
            </div>
          )}
        </div>
      </div>

      {gallery.length > 0 && (
        <div className="mb-12">
          <h2 className="text-3xl font-display tracking-wider text-white mb-6">GALLERY</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {gallery.map((img, idx) => (
              <div key={idx} className="aspect-square rounded-lg overflow-hidden bg-manga-card">
                <img
                  src={`${img.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
                  alt={`${name} ${idx + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <Link href="/characters" className="text-manga-accent hover:text-manga-pink transition">← Back to all characters</Link>
    </div>
  );
}