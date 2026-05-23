import { getCharacters } from '@/lib/cosmic';
import CharacterCard from '@/components/CharacterCard';

export default async function CharactersPage() {
  const characters = await getCharacters();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl lg:text-5xl font-display tracking-wider gradient-text mb-2">CHARACTERS</h1>
      <p className="text-gray-400 mb-10">Meet the heroes, villains, and everyone in between.</p>
      {characters.length === 0 ? (
        <p className="text-gray-500">No characters available yet.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {characters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      )}
    </div>
  );
}