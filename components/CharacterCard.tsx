import Link from 'next/link';
import { Character } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function CharacterCard({ character }: { character: Character }) {
  const art = character.metadata?.character_art;
  const name = getMetafieldValue(character.metadata?.name) || character.title;
  const alias = getMetafieldValue(character.metadata?.alias);
  const role = getMetafieldValue(character.metadata?.role);
  const themeColor = getMetafieldValue(character.metadata?.theme_color) || '#7c3aed';

  return (
    <Link href={`/characters/${character.slug}`} className="manga-card rounded-lg overflow-hidden block group">
      {art && (
        <div className="aspect-square overflow-hidden bg-manga-bg relative">
          <img
            src={`${art.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div
            className="absolute bottom-0 left-0 right-0 h-1"
            style={{ backgroundColor: themeColor }}
          />
        </div>
      )}
      <div className="p-4">
        <h3 className="text-lg font-bold text-white mb-1">{name}</h3>
        {alias && <p className="text-sm italic text-gray-400 mb-2">"{alias}"</p>}
        {role && (
          <span
            className="inline-block px-2 py-1 text-xs font-semibold rounded"
            style={{ backgroundColor: `${themeColor}33`, color: themeColor }}
          >
            {role}
          </span>
        )}
      </div>
    </Link>
  );
}