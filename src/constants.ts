/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Track } from './types';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Cyber Pulse',
    artist: 'AI Gen - SynthWave',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverUrl: 'https://picsum.photos/seed/cyberpulse/400/400',
    color: '#ff00ff', // Magenta
  },
  {
    id: '2',
    title: 'Neon Drift',
    artist: 'AI Gen - RetroFuturism',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    coverUrl: 'https://picsum.photos/seed/neondrift/400/400',
    color: '#00ffff', // Cyan
  },
  {
    id: '3',
    title: 'Digital Ghost',
    artist: 'AI Gen - Hackcore',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverUrl: 'https://picsum.photos/seed/digitalghost/400/400',
    color: '#39ff14', // Neon Green
  },
];

export const GRID_SIZE = 20;
export const INITIAL_SNAKE_SPEED = 150;
export const CANVAS_SIZE = 400;
