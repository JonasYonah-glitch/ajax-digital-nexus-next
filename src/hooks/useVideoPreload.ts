'use client';

import { useEffect, useRef } from 'react';

// Team video URLs to preload (with Cloudinary optimizations)
const TEAM_VIDEOS = [
  'https://res.cloudinary.com/dtef7wzbg/video/upload/q_auto,f_auto/v1770992203/0131-1_mynlpk.mp4',
  'https://res.cloudinary.com/dtef7wzbg/video/upload/q_auto,f_auto/v1770992204/0131-2_c3fgnl.mp4',
];

// Video cache to store preloaded videos
const videoCache = new Map<string, HTMLVideoElement>();

/**
 * Preloads videos into memory for instant playback
 * Uses hidden video elements to fully buffer the videos
 */
export function preloadVideos(): void {
  // Only run on client
  if (typeof window === 'undefined') return;

  // Use requestIdleCallback for non-blocking preload, fallback to setTimeout
  const schedulePreload = window.requestIdleCallback || ((cb: () => void) => setTimeout(cb, 1));

  schedulePreload(() => {
    TEAM_VIDEOS.forEach((url, index) => {
      // Stagger video loading to avoid bandwidth congestion
      setTimeout(() => {
        if (videoCache.has(url)) return;

        const video = document.createElement('video');
        video.preload = 'auto';
        video.muted = true;
        video.playsInline = true;

        // Set crossOrigin for CORS
        video.crossOrigin = 'anonymous';

        // Start loading
        video.src = url;

        // Store in cache once loaded
        video.onloadeddata = () => {
          videoCache.set(url, video);
        };

        // Force load
        video.load();
      }, index * 500); // 500ms delay between each video
    });
  });
}

/**
 * Hook to get preloaded video element
 */
export function useVideoPreload() {
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      preloadVideos();
    }
  }, []);

  return {
    getVideo: (url: string) => videoCache.get(url),
    isPreloaded: (url: string) => videoCache.has(url),
  };
}

/**
 * Get video from cache
 */
export function getCachedVideo(url: string): HTMLVideoElement | undefined {
  return videoCache.get(url);
}

// Export video URLs for use in components
export { TEAM_VIDEOS };
