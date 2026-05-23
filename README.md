# 🌀 Çgn B's Project - Manga Platform

A beautiful Next.js manga reading platform powered by Cosmic CMS, featuring chapters, characters, locations, story arcs, and immersive reading experience.

## Features

- 📖 Full chapter reader with vertical scrolling
- 🌀 Manga series showcase with banner and cover art
- 📚 Story arc organization
- 👥 Character profiles with art galleries
- 🌍 Location guides with regional information
- 🏷️ Genre-based browsing
- 🎨 Dark, manga-inspired UI design
- 📱 Fully responsive across all devices

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a11ee0ef2c683f5f2b2f0db&clone_repository=6a11ef97f2c683f5f2b2f0f3)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Do a very very long manga your own"

### Code Generation Prompt

> Build a Next.js application for a website called "Çgn B's Project". The content is managed in Cosmic CMS with the following object types: manga-series, story-arcs, chapters, characters, locations, genres. Create a beautiful, modern, responsive design with a homepage and pages for each content type. User instructions: Do a very very long manga your own

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic CMS** - Content management
- **@cosmicjs/sdk** - Official Cosmic SDK

## Getting Started

### Prerequisites
- Bun (or Node.js 18+)
- A Cosmic account with bucket configured

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Get all manga series
const { objects } = await cosmic.objects
  .find({ type: 'manga-series' })
  .depth(1)

// Get chapter with story arc
const { object } = await cosmic.objects
  .findOne({ type: 'chapters', slug: 'chapter-1' })
  .depth(2)
```

## Cosmic CMS Integration

This app integrates with [Cosmic](https://www.cosmicjs.com/docs) to manage:
- Manga Series with banners and metadata
- Story Arcs organizing the narrative
- Chapters with multi-page content
- Characters with galleries
- Locations with regional info
- Genres for categorization

## Deployment

Deploy to Vercel, Netlify, or any platform supporting Next.js. Set environment variables:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

<!-- README_END -->