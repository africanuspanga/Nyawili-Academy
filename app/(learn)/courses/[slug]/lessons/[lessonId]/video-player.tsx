'use client';

import { useEffect, useState, useCallback } from 'react';
import { upsertProgress } from './actions';

interface VideoPlayerProps {
  lessonId: string;
  courseId: string;
  streamUid?: string | null;
  initialProgress?: number;
  durationSeconds?: number | null;
}

export function VideoPlayer({
  lessonId,
  courseId,
  streamUid,
  initialProgress = 0,
  durationSeconds,
}: VideoPlayerProps) {
  const [watchedSeconds, setWatchedSeconds] = useState(initialProgress);
  const [isCompleted, setIsCompleted] = useState(false);

  // Save progress every 15 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (watchedSeconds > 0) {
        const completed = durationSeconds
          ? watchedSeconds >= durationSeconds * 0.9
          : false;

        upsertProgress({
          lessonId,
          courseId,
          watchedSeconds,
          completed,
        });
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [lessonId, courseId, watchedSeconds, durationSeconds]);

  const handleComplete = useCallback(() => {
    setIsCompleted(true);
    upsertProgress({
      lessonId,
      courseId,
      watchedSeconds: durationSeconds || watchedSeconds,
      completed: true,
    });
  }, [lessonId, courseId, watchedSeconds, durationSeconds]);

  if (streamUid) {
    // Cloudflare Stream player
    return (
      <div className="aspect-video bg-black rounded-2xl overflow-hidden">
        <iframe
          src={`https://iframe.videodelivery.net/${streamUid}?autoplay=false&preload=true`}
          className="w-full h-full"
          allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          onLoad={() => {
            // Cloudflare Stream doesn't have easy JS API for time tracking
            // For MVP, we mark complete when user clicks done
          }}
        />
      </div>
    );
  }

  // Placeholder for no video
  return (
    <div className="aspect-video bg-neutral-900 rounded-2xl flex flex-col items-center justify-center text-white">
      <div className="text-center">
        <div className="h-16 w-16 rounded-full bg-[var(--brand-yellow)] mx-auto mb-4 flex items-center justify-center">
          <svg className="h-8 w-8 text-black" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        <p className="text-lg font-medium">Video coming soon</p>
        <p className="text-sm text-neutral-400 mt-2">
          Duration: {durationSeconds
            ? `${Math.floor(durationSeconds / 60)}:${String(durationSeconds % 60).padStart(2, '0')}`
            : 'TBD'}
        </p>
      </div>

      <button
        onClick={handleComplete}
        disabled={isCompleted}
        className="mt-6 px-4 py-2 bg-[var(--brand-yellow)] text-black rounded-lg font-medium disabled:opacity-50"
      >
        {isCompleted ? 'Completed ✓' : 'Mark as Complete'}
      </button>
    </div>
  );
}
