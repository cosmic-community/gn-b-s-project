export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface MangaSeries extends CosmicObject {
  type: 'manga-series';
  metadata: {
    series_title?: string;
    subtitle?: string;
    synopsis?: string;
    cover_art?: { url: string; imgix_url: string };
    banner_image?: { url: string; imgix_url: string };
    status?: string;
    author?: string;
    illustrator?: string;
    start_date?: string;
    total_chapters?: number;
    author_notes?: string;
    genres?: Genre[];
  };
}

export interface StoryArc extends CosmicObject {
  type: 'story-arcs';
  metadata: {
    arc_title?: string;
    arc_number?: number;
    summary?: string;
    cover_image?: { url: string; imgix_url: string };
    manga_series?: MangaSeries;
    status?: string;
    chapter_range?: string;
  };
}

export interface Chapter extends CosmicObject {
  type: 'chapters';
  metadata: {
    chapter_title?: string;
    chapter_number?: number;
    release_date?: string;
    synopsis?: string;
    cover_page?: { url: string; imgix_url: string };
    pages?: Array<{ url: string; imgix_url: string }>;
    page_count?: number;
    story_arc?: StoryArc;
    featured_characters?: Character[];
    locations?: Location[];
    author_commentary?: string;
  };
}

export interface Character extends CosmicObject {
  type: 'characters';
  metadata: {
    name?: string;
    alias?: string;
    role?: string;
    age?: string;
    gender?: string;
    bio?: string;
    abilities?: string;
    character_art?: { url: string; imgix_url: string };
    gallery?: Array<{ url: string; imgix_url: string }>;
    first_appearance?: Chapter;
    theme_color?: string;
  };
}

export interface Location extends CosmicObject {
  type: 'locations';
  metadata: {
    location_name?: string;
    description?: string;
    significance?: string;
    image?: { url: string; imgix_url: string };
    region?: string;
  };
}

export interface Genre extends CosmicObject {
  type: 'genres';
  metadata: {
    genre_name?: string;
    description?: string;
  };
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}