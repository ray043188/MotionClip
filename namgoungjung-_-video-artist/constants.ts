import { Project, Service } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: '앗차가와',
    category: '메인 제작 PD',
    image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=2600&auto=format&fit=crop',
    description: 'An exploration of light and cityscapes through the lens of cyberpunk aesthetics.',
    year: '2025.08~',
    videoEmbed: 'https://youtu.be/Oi8dCn_peCk?si=NLCxzjHXOVCdKQ9z'
  },
  {
    id: '2',
    title: 'Ethereal Motion',
    category: 'Music Visualization',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2600&auto=format&fit=crop',
    description: 'Visualizing auditory frequencies through fluid dynamics and high-speed cinematography.',
    year: '2023'
  },
  {
    id: '3',
    title: 'Urban Solitude',
    category: 'Short Film',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2564&auto=format&fit=crop',
    description: 'A cinematic study of silence and isolation within the modern metropolis.',
    year: '2023'
  },
  {
    id: '4',
    title: 'Vogue Tech',
    category: 'Fashion Art',
    image: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=2670&auto=format&fit=crop',
    description: 'A conceptual piece bridging high fashion with abstract digital artifacts.',
    year: '2024'
  }
];

export const SERVICES: Service[] = [
  {
    title: 'Video Direction',
    description: 'Crafting the visual language and directorial vision for music videos, commercials, and art films.',
    tags: ['Direction', 'Storytelling', 'Concept Art']
  },
  {
    title: 'Cinematography',
    description: 'Painting with light to create atmospheric and emotive imagery using high-end cinema gear.',
    tags: ['Camera Operation', 'Lighting', 'Color Grading']
  },
  {
    title: 'Motion Design',
    description: 'Blending 3D elements and motion graphics to enhance narrative depth and visual impact.',
    tags: ['3D Animation', 'VFX', 'Compositing']
  }
];