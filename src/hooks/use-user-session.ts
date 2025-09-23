'use client';

import { useState, useEffect, useCallback } from 'react';

const USER_ID_KEY = 'swipestream_user_id';
const UNLOCKED_VIDEOS_KEY = 'swipestream_unlocked_videos';

const generateId = () => {
  if (typeof window !== 'undefined' && window.crypto && window.crypto.randomUUID) {
    return window.crypto.randomUUID();
  }
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};

export function useUserSession() {
  const [userId, setUserId] = useState<string | null>(null);
  const [unlockedVideos, setUnlockedVideos] = useState<Set<string>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      let id = localStorage.getItem(USER_ID_KEY);
      if (!id) {
        id = generateId();
        localStorage.setItem(USER_ID_KEY, id);
      }
      setUserId(id);

      const unlocked = localStorage.getItem(UNLOCKED_VIDEOS_KEY);
      if (unlocked) {
        setUnlockedVideos(new Set(JSON.parse(unlocked)));
      }
    } catch (error) {
      console.error('Could not access localStorage:', error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const isVideoUnlocked = useCallback(
    (videoId: string) => {
      return unlockedVideos.has(videoId);
    },
    [unlockedVideos]
  );

  const unlockVideo = useCallback((videoId: string) => {
    setUnlockedVideos(prev => {
      const newUnlocked = new Set(prev);
      newUnlocked.add(videoId);
      try {
        localStorage.setItem(UNLOCKED_VIDEOS_KEY, JSON.stringify(Array.from(newUnlocked)));
      } catch (error) {
        console.error('Could not access localStorage:', error);
      }
      return newUnlocked;
    });
  }, []);

  return { userId, isVideoUnlocked, unlockVideo, isLoaded };
}
