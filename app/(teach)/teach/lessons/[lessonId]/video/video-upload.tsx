'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserSupabaseClient } from '@/lib/supabase';

interface VideoUploadProps {
  lessonId: string;
  initialStreamUid?: string | null;
}

export function VideoUpload({ lessonId, initialStreamUid }: VideoUploadProps) {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [streamUid, setStreamUid] = useState<string | null>(initialStreamUid || null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setProgress(0);
    setError(null);

    try {
      // Step 1: Get upload URL from our API
      const createResponse = await fetch(`/api/stream/create-upload?lessonId=${lessonId}`, {
        method: 'POST',
      });

      if (!createResponse.ok) {
        const errorData = await createResponse.json();
        throw new Error(errorData.error || 'Failed to create upload');
      }

      const { uploadURL, uid } = await createResponse.json();

      // Step 2: Upload file directly to Cloudflare
      const formData = new FormData();
      formData.append('file', file);

      const uploadResponse = await fetch(uploadURL, {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        throw new Error('Failed to upload video');
      }

      // Step 3: Update lesson with stream_uid
      const supabase = createBrowserSupabaseClient();
      const { error: updateError } = await supabase
        .from('lessons')
        .update({
          stream_uid: uid,
          upload_status: 'ready',
        })
        .eq('id', lessonId);

      if (updateError) {
        throw new Error('Failed to update lesson');
      }

      setStreamUid(uid);
      setProgress(100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  if (streamUid) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
              <svg className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="font-medium text-green-900">Video uploaded successfully!</p>
              <p className="text-sm text-green-700">Stream UID: {streamUid}</p>
            </div>
          </div>
        </div>

        <div className="aspect-video bg-black rounded-2xl overflow-hidden">
          <iframe
            src={`https://iframe.videodelivery.net/${streamUid}`}
            className="w-full h-full"
            allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>

        <button
          onClick={() => router.refresh()}
          className="w-full rounded-xl bg-neutral-900 px-4 py-3 text-sm font-medium text-white hover:opacity-95"
        >
          Done
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="rounded-2xl border-2 border-dashed border-neutral-300 p-12 text-center hover:border-neutral-400 transition">
        <input
          type="file"
          accept="video/*"
          onChange={handleFileChange}
          className="hidden"
          id="video-upload"
        />
        <label
          htmlFor="video-upload"
          className="cursor-pointer flex flex-col items-center"
        >
          <div className="h-16 w-16 rounded-full bg-neutral-100 flex items-center justify-center mb-4">
            <svg className="h-8 w-8 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          <p className="text-lg font-medium text-neutral-900">
            {file ? file.name : 'Click to select video'}
          </p>
          <p className="text-sm text-neutral-500 mt-1">
            MP4, MOV, or WebM up to 1GB
          </p>
        </label>
      </div>

      {file && (
        <div className="space-y-4">
          {uploading && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Uploading...</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-neutral-100 overflow-hidden">
                <div
                  className="h-full bg-[var(--brand-yellow)] transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <button
            onClick={handleUpload}
            disabled={uploading}
            className="w-full rounded-xl bg-[var(--brand-yellow)] px-4 py-3 text-sm font-semibold text-black ring-1 ring-black/10 hover:brightness-95 disabled:opacity-50"
          >
            {uploading ? 'Uploading...' : 'Upload Video'}
          </button>
        </div>
      )}
    </div>
  );
}
