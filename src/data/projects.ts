import type { ImageMetadata } from 'astro';

export interface CommercialProject {
  title: string;
  studio: string;
  contribution: string;
  image?: {
    src: ImageMetadata;
    alt: string;
  };
  technicalDetails?: readonly string[];
}

export const commercialProjects: readonly CommercialProject[] = [
  {
    title: 'Magic: Puzzle Quest',
    studio: 'Oktagon Games',
    contribution: 'I implemented gameplay mechanics and new cards for Magic: Puzzle Quest sets.',
  },
];
