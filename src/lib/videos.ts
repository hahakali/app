import type { Video } from '@/lib/types';
import imageData from './placeholder-images.json';
import fs from 'fs/promises';
import path from 'path';

const posterMap = new Map(imageData.placeholderImages.map(p => [p.id, p.imageUrl]));

// IMPORTANT: This implementation uses a local JSON file as a database.
// For production, you should replace this with a real database like MongoDB.
const VIDEOS_DB_PATH = path.join(process.cwd(), 'src', 'lib', 'videos.json');

async function readVideosDB(): Promise<Video[]> {
  try {
    const data = await fs.readFile(VIDEOS_DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // If the file doesn't exist, start with an empty array
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return [];
    }
    console.error("Error reading videos.json:", error);
    return [];
  }
}

async function writeVideosDB(videos: Video[]): Promise<void> {
  // IMPORTANT: This is not safe for concurrent requests in a production environment.
  // Replace with a proper database implementation.
  await fs.writeFile(VIDEOS_DB_PATH, JSON.stringify(videos, null, 2), 'utf-8');
}

export async function getVideos(): Promise<Video[]> {
  return await readVideosDB();
}

export async function getVideosWithPosters() {
  const videos = await getVideos();
  return videos.map(video => ({
    ...video,
    posterUrl: posterMap.get(video.posterId) || '',
  }));
}

export async function getVideoById(id: string): Promise<Video | undefined> {
    const videos = await getVideos();
    return videos.find(v => v.id === id);
}

export async function addVideo(videoData: Omit<Video, 'id' | 'videoSrc'>): Promise<Video> {
    const videos = await getVideos();
    const newVideo: Video = {
        id: `vid${Date.now()}`,
        ...videoData,
        // IMPORTANT: The video source is currently a placeholder.
        // You need to implement file upload logic and save the actual video path here.
        videoSrc: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', 
    };
    videos.push(newVideo);
    await writeVideosDB(videos);
    return newVideo;
}

export async function updateVideo(id: string, updatedData: Partial<Omit<Video, 'id'>>): Promise<Video | null> {
    const videos = await getVideos();
    const videoIndex = videos.findIndex(v => v.id === id);
    if (videoIndex === -1) {
        return null;
    }
    videos[videoIndex] = { ...videos[videoIndex], ...updatedData };
    await writeVideosDB(videos);
    return videos[videoIndex];
}

export async function deleteVideo(id: string): Promise<boolean> {
    let videos = await getVideos();
    const initialLength = videos.length;
    videos = videos.filter(v => v.id !== id);
    if (videos.length < initialLength) {
        await writeVideosDB(videos);
        return true;
    }
    return false;
}
