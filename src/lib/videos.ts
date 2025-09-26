import type { Video, VideoDocument } from '@/lib/types';
import imageData from './placeholder-images.json';
import { connectToDatabase } from './mongodb';
import { Collection, ObjectId } from 'mongodb';
import fs from 'fs/promises';
import path from 'path';

const posterMap = new Map(imageData.placeholderImages.map(p => [p.id, p.imageUrl]));

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads', 'videos');

async function getVideosCollection(): Promise<Collection<VideoDocument>> {
    const { db } = await connectToDatabase();
    return db.collection<VideoDocument>('videos');
}

// Helper to map MongoDB document to application's Video type
function mapDocumentToVideo(doc: VideoDocument): Video {
  return {
    id: doc._id.toHexString(),
    title: doc.title,
    description: doc.description,
    videoSrc: doc.videoSrc,
    posterId: doc.posterId,
    type: doc.type,
  };
}

export async function getVideos(): Promise<Video[]> {
    const collection = await getVideosCollection();
    const documents = await collection.find({}).sort({ createdAt: -1 }).toArray();
    return documents.map(mapDocumentToVideo);
}

export async function getVideosWithPosters(): Promise<(Video & { posterUrl: string })[]> {
    const videos = await getVideos();
    return videos.map(video => ({
        ...video,
        posterUrl: posterMap.get(video.posterId) || '',
    }));
}

export async function getVideoById(id: string): Promise<Video | undefined> {
    if (!ObjectId.isValid(id)) {
        return undefined;
    }
    const collection = await getVideosCollection();
    const document = await collection.findOne({ _id: new ObjectId(id) });
    return document ? mapDocumentToVideo(document) : undefined;
}

export async function addVideo(videoData: Omit<Video, 'id' | 'videoSrc'> & { videoFile: File }): Promise<Video> {
    const collection = await getVideosCollection();
    
    // 1. Save file to VPS
    const { videoFile } = videoData;
    const bytes = await videoFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const filename = `${Date.now()}-${videoFile.name}`;
    const filepath = path.join(UPLOAD_DIR, filename);
    await fs.writeFile(filepath, buffer);

    // 2. Create database entry
    const videoSrc = `/uploads/videos/${filename}`;
    const newDocument: Omit<VideoDocument, '_id'> = {
        title: videoData.title,
        description: videoData.description,
        type: videoData.type,
        posterId: videoData.posterId,
        videoSrc: videoSrc,
        createdAt: new Date(),
    };
    
    const result = await collection.insertOne(newDocument);
    
    return {
        id: result.insertedId.toHexString(),
        ...videoData,
        videoSrc: videoSrc
    };
}

export async function updateVideo(id: string, updatedData: Partial<Omit<Video, 'id' | 'videoSrc'>>): Promise<Video | null> {
    if (!ObjectId.isValid(id)) {
        return null;
    }
    const collection = await getVideosCollection();
    const { modifiedCount } = await collection.updateOne(
        { _id: new ObjectId(id) },
        { $set: updatedData }
    );
    
    if (modifiedCount === 0) {
        return null;
    }

    const updatedDocument = await collection.findOne({ _id: new ObjectId(id) });
    return updatedDocument ? mapDocumentToVideo(updatedDocument) : null;
}

export async function deleteVideo(id: string): Promise<boolean> {
    if (!ObjectId.isValid(id)) {
        return false;
    }
    const collection = await getVideosCollection();

    // 1. Find video to get its file path
    const videoToDelete = await collection.findOne({ _id: new ObjectId(id) });
    if (!videoToDelete) {
        return false;
    }

    // 2. Delete database entry
    const { deletedCount } = await collection.deleteOne({ _id: new ObjectId(id) });
    
    if (deletedCount > 0) {
        // 3. Delete video file from server
        try {
            const filepath = path.join(process.cwd(), 'public', videoToDelete.videoSrc);
            await fs.unlink(filepath);
        } catch (error) {
            console.error(`Failed to delete video file for ID ${id}:`, error);
            // We still return true because the database entry was deleted.
        }
        return true;
    }

    return false;
}
