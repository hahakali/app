import { NextResponse } from 'next/server';
import { getVideos } from '@/lib/videos';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const videos = await getVideos();
    return NextResponse.json(videos);
  } catch (error) {
    console.error('Error fetching videos for API:', error);
    return NextResponse.json({ error: 'Failed to fetch videos' }, { status: 500 });
  }
}
