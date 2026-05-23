import { createBucketClient } from '@cosmicjs/sdk';
import { MangaSeries, StoryArc, Chapter, Character, Location, Genre, hasStatus } from '@/types';

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
});

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'number' || typeof field === 'boolean') return String(field);
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value);
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key);
  }
  return '';
}

export async function getMangaSeries(): Promise<MangaSeries[]> {
  try {
    const response = await cosmic.objects.find({ type: 'manga-series' }).depth(1);
    return response.objects as MangaSeries[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw error;
  }
}

export async function getMangaSeriesBySlug(slug: string): Promise<MangaSeries | null> {
  try {
    const response = await cosmic.objects.findOne({ type: 'manga-series', slug }).depth(1);
    return response.object as MangaSeries;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw error;
  }
}

export async function getStoryArcs(): Promise<StoryArc[]> {
  try {
    const response = await cosmic.objects.find({ type: 'story-arcs' }).depth(1);
    const arcs = response.objects as StoryArc[];
    return arcs.sort((a, b) => (a.metadata?.arc_number || 0) - (b.metadata?.arc_number || 0));
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw error;
  }
}

export async function getStoryArcBySlug(slug: string): Promise<StoryArc | null> {
  try {
    const response = await cosmic.objects.findOne({ type: 'story-arcs', slug }).depth(1);
    return response.object as StoryArc;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw error;
  }
}

export async function getChapters(): Promise<Chapter[]> {
  try {
    const response = await cosmic.objects.find({ type: 'chapters' }).depth(1);
    const chapters = response.objects as Chapter[];
    return chapters.sort((a, b) => (a.metadata?.chapter_number || 0) - (b.metadata?.chapter_number || 0));
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw error;
  }
}

export async function getChapterBySlug(slug: string): Promise<Chapter | null> {
  try {
    const response = await cosmic.objects.findOne({ type: 'chapters', slug }).depth(2);
    return response.object as Chapter;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw error;
  }
}

export async function getCharacters(): Promise<Character[]> {
  try {
    const response = await cosmic.objects.find({ type: 'characters' }).depth(1);
    return response.objects as Character[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw error;
  }
}

export async function getCharacterBySlug(slug: string): Promise<Character | null> {
  try {
    const response = await cosmic.objects.findOne({ type: 'characters', slug }).depth(1);
    return response.object as Character;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw error;
  }
}

export async function getLocations(): Promise<Location[]> {
  try {
    const response = await cosmic.objects.find({ type: 'locations' }).depth(1);
    return response.objects as Location[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw error;
  }
}

export async function getLocationBySlug(slug: string): Promise<Location | null> {
  try {
    const response = await cosmic.objects.findOne({ type: 'locations', slug }).depth(1);
    return response.object as Location;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw error;
  }
}

export async function getGenres(): Promise<Genre[]> {
  try {
    const response = await cosmic.objects.find({ type: 'genres' }).depth(1);
    return response.objects as Genre[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw error;
  }
}