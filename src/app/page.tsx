'use client';

import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import type { EmblaCarouselType } from 'embla-carousel-react';
import { getVideosWithPosters as getVideos } from '@/lib/videos-client';
import VideoPlayer from '@/components/video-player';
import { Video } from '@/lib/types';

type VideoWithPoster = Video & { posterUrl: string };

export default function Home() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    axis: 'y',
    loop: false,
    align: 'start',
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const [videos, setVideos] = useState<VideoWithPoster[]>([]);

  useEffect(() => {
    async function fetchVideos() {
      const fetchedVideos = await getVideos();
      setVideos(fetchedVideos);
    }
    fetchVideos();
  }, []);

  const onSelect = useCallback((emblaApi: EmblaCarouselType) => {
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, []);

  const scrollToNext = useCallback(() => {
    if (emblaApi) {
      if (emblaApi.canScrollNext()) {
        emblaApi.scrollNext();
      } else {
        // Optional: scroll to start if at the end
        // emblaApi.scrollTo(0);
      }
    }
  }, [emblaApi]);

  useEffect(() => {
    if (emblaApi) {
      emblaApi.on('select', onSelect);
      onSelect(emblaApi);
    }
  }, [emblaApi, onSelect]);

  if (videos.length === 0) {
    return (
      <main className="relative h-screen w-screen overflow-hidden bg-black flex items-center justify-center">
        <p className="text-white">加载中...</p>
      </main>
    );
  }

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-black">
      <div className="h-full w-full" ref={emblaRef}>
        <div className="flex h-full flex-col">
          {videos.map((video, index) => (
            <div className="relative min-h-0 flex-[0_0_100%]" key={video.id}>
              <VideoPlayer
                video={video}
                isActive={index === activeIndex}
                onVideoEnd={scrollToNext}
              />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
