import { getStoryArcs } from '@/lib/cosmic';
import ArcCard from '@/components/ArcCard';

export default async function ArcsPage() {
  const arcs = await getStoryArcs();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl lg:text-5xl font-display tracking-wider gradient-text mb-2">STORY ARCS</h1>
      <p className="text-gray-400 mb-10">Explore the narrative arcs that shape this manga universe.</p>
      {arcs.length === 0 ? (
        <p className="text-gray-500">No story arcs available yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {arcs.map((arc) => (
            <ArcCard key={arc.id} arc={arc} />
          ))}
        </div>
      )}
    </div>
  );
}