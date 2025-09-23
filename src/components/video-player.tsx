'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useUserSession } from '@/hooks/use-user-session';
import Paywall from './paywall';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { cn } from '@/lib/utils';
import type { Video } from '@/lib/types';
import Image from 'next/image';

interface VideoPlayerProps {
  video: Video & { posterUrl: string };
  isActive: boolean;
  onVideoEnd: () => void;
}

export default function VideoPlayer({ video, isActive, onVideoEnd }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [isHovering, setIsHovering] = useState(false);

  const { isVideoUnlocked, unlockVideo, isLoaded } = useUserSession();
  const isPaidAndLocked = video.type === 'paid' && !isVideoUnlocked(video.id);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (isActive && !isPaidAndLocked) {
      videoElement.play().then(() => setIsPlaying(true)).catch(e => {
        // Autoplay was prevented.
        setIsPlaying(false);
      });
    } else {
      videoElement.pause();
      setIsPlaying(false);
    }
  }, [isActive, isPaidAndLocked]);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const handleTimeUpdate = () => setProgress(videoElement.currentTime);
    const handleLoadedMetadata = () => setDuration(videoElement.duration);
    const handleEnded = () => {
      setIsPlaying(false);
      onVideoEnd();
    };

    videoElement.addEventListener('timeupdate', handleTimeUpdate);
    videoElement.addEventListener('loadedmetadata', handleLoadedMetadata);
    videoElement.addEventListener('ended', handleEnded);

    return () => {
      videoElement.removeEventListener('timeupdate', handleTimeUpdate);
      videoElement.removeEventListener('loadedmetadata', handleLoadedMetadata);
      videoElement.removeEventListener('ended', handleEnded);
    };
  }, [onVideoEnd]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleSeek = (value: number[]) => {
    if (videoRef.current) {
      videoRef.current.currentTime = value[0];
      setProgress(value[0]);
    }
  };

  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds) || timeInSeconds === 0) return '0:00';
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    if (isPlaying && !isHovering) {
      timeoutId = setTimeout(() => setShowControls(false), 3000);
    } else {
      setShowControls(true);
    }
    return () => clearTimeout(timeoutId);
  }, [isPlaying, isHovering]);

  return (
    <div
      className="relative h-full w-full bg-black"
      onClick={togglePlay}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        src={isPaidAndLocked ? undefined : video.videoSrc}
        poster={video.posterUrl}
        playsInline
        loop={false}
        key={video.id + (isPaidAndLocked ? '-locked' : '-unlocked')}
      />

      {isLoaded && isPaidAndLocked ? <Paywall onUnlock={() => unlockVideo(video.id)} /> :
        <div className={cn(
          "absolute inset-0 z-10 transition-opacity duration-300",
          showControls ? 'opacity-100' : 'opacity-0'
        )}>
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Play className="h-24 w-24 text-white/70 drop-shadow-lg" />
            </div>
          )}

          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-white">
            <div className="mb-4">
              <h2 className="text-xl font-bold font-headline">{video.title}</h2>
              <p className="text-sm text-white/80 max-w-prose">{video.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" onClick={togglePlay} className="h-8 w-8 text-white/80 hover:bg-white/10 hover:text-white">
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </Button>
              <span className="text-xs font-mono w-10">{formatTime(progress)}</span>
              <Slider value={[progress]} max={duration || 1} step={1} onValueChange={handleSeek} className="flex-1" />
              <span className="text-xs font-mono w-10">{formatTime(duration)}</span>
              <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); setIsMuted(m => !m); }} className="h-8 w-8 text-white/80 hover:bg-white/10 hover:text-white">
                {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>
      }
    </div>
  );
}
