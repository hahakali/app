// This file is a client-side utility to fetch video data.
// We are separating this from lib/videos.ts because the main one now uses Node.js 'fs' module
// which cannot be bundled in client-side code.

import type { Video } from '@/lib/types';
import imageData from './placeholder-images.json';

const posterMap = new Map(imageData.placeholderImages.map(p => [p.id, p.imageUrl]));

// In a real application, this would fetch from an API endpoint.
// For this simulation, we are fetching a JSON file that is now the "database".
export async function getVideosWithPosters() {
    // We use a dynamic import for videos.json.
    // In Next.js, public files can be fetched like this.
    // We must ensure videos.json is created and kept up to date.
    // Let's assume the server action keeps a videos.json in the public folder or we have an api route
    try {
        const res = await fetch('/api/videos');
        if (!res.ok) {
            console.error("Failed to fetch videos");
            return [];
        }
        const videos: Video[] = await res.json();
        return videos.map(video => ({
            ...video,
            posterUrl: posterMap.get(video.posterId) || '',
        }));
    } catch (e) {
        console.error("Error fetching videos on client", e);
        return [];
    }
}
