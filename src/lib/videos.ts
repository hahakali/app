import type { Video } from '@/lib/types';
import imageData from './placeholder-images.json';

const posterMap = new Map(imageData.placeholderImages.map(p => [p.id, p.imageUrl]));

export const videos: Video[] = [
  {
    id: 'vid1',
    title: 'Big Buck Bunny',
    description: 'A classic open-source animation about a giant rabbit.',
    videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    posterId: 'poster1',
    type: 'free',
  },
  {
    id: 'vid2',
    title: 'Advanced VFX Course: Tears of Steel',
    description: 'Unlock the secrets of professional visual effects in this epic sci-fi.',
    videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    posterId: 'poster2',
    type: 'paid',
  },
  {
    id: 'vid3',
    title: 'Elephants Dream',
    description: 'Explore a surreal, mechanical world in this beautiful open-source film.',
    videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    posterId: 'poster3',
    type: 'free',
  },
  {
    id: 'vid4',
    title: 'Mastering Sintel: A Hero\'s Journey',
    description: 'A deep dive into the making of Sintel, a lonely girl on a quest.',
    videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    posterId: 'poster4',
    type: 'paid',
  },
];

export const videosWithPosters = videos.map(video => ({
  ...video,
  posterUrl: posterMap.get(video.posterId) || '',
}));
