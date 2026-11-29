import type { ImageMetadata } from 'astro';
import magicPuzzleQuestImage from '../assets/projects/magic-puzzle-quest.webp';
import miniGolfBattleRoyaleImage from '../assets/projects/mini-golf-battle-royale.webp';
import twilightTowersImage from '../assets/projects/twilight-towers.webp';

export interface CommercialProject {
  title: string;
  studio: string;
  contribution: string;
  gameUrl?: string;
  image?: {
    src: ImageMetadata;
    alt: string;
  };
  technicalDetails?: readonly string[];
}

export const commercialProjects: readonly CommercialProject[] = [
  {
    title: 'Twilight Towers',
    studio: 'Fortis Games',
    contribution: 'I led an ECS gameplay refactor, built a visual Unity editor for tutorial authoring, and maintained and extended the game’s tutorial systems.',
    gameUrl: 'https://www.fortisgames.com/en-us/games/twilighttowers',
    image: {
      src: twilightTowersImage,
      alt: 'Dragons battle a stone golem among towers and a castle in Twilight Towers.',
    },
    technicalDetails: [
      'Planned the refactor across gameplay systems and coordinated implementation with another engineer.',
      'Designed a graph-based tutorial editor and took it from proof of concept to integration for designers.',
      'Used Unity Profiler, on-device profiling, and cross-version comparisons to isolate a rendering bottleneck that Tech Art resolved.',
      'Implemented client-server gameplay features and player data persistence across Unity and a C# Microsoft Orleans backend.',
      'Diagnosed and fixed a distributed-state consistency issue affecting player score calculations.',
    ],
  },
  {
    title: 'Mini Golf Battle Royale',
    studio: 'Oktagon Games',
    contribution: 'I developed gameplay systems and worked on the UI for this mobile golf game.',
    image: {
      src: miniGolfBattleRoyaleImage,
      alt: 'Two golf balls race across a blue miniature golf course.',
    },
  },
  {
    title: 'Magic: Puzzle Quest',
    studio: 'Oktagon Games',
    contribution: 'I implemented gameplay mechanics and added new cards for the game’s card sets.',
    gameUrl: 'https://play.google.com/store/apps/details?id=com.d3p.olympic',
    image: {
      src: magicPuzzleQuestImage,
      alt: 'A spell bursts over the match-three gem board between two fantasy characters.',
    },
  },
];
