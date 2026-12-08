'use client';

import { useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { MEDIA_REGISTRY } from '@/config/media';

interface ReelClipItem {
  id: 'living' | 'terrace';
  title: string;
  caption: string;
  src: string;
  poster: string;
}

interface ReelShowcaseProps {
  clips: ReadonlyArray<{ id: string; title: string; caption: string }>;
}

function ReelVideoCard({ clip }: { clip: ReelClipItem }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <article className="group overflow-hidden rounded-2xl border border-navy/20 bg-white shadow-sm transition-colors hover:border-navy/45">
      <div className="relative aspect-video w-full overflow-hidden bg-surface-light">
        <video
          ref={videoRef}
          src={clip.src}
          poster={clip.poster}
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />

        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? `Pause ${clip.title}` : `Play ${clip.title}`}
          className="absolute inset-0 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
        >
          <span
            className={`flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-white/95 text-navy shadow-lg backdrop-blur-sm transition-all duration-300 ${
              isPlaying
                ? 'opacity-0 group-hover:opacity-100 scale-95'
                : 'opacity-100 group-hover:scale-110'
            }`}
          >
            {isPlaying ? (
              <Pause className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Play className="h-5 w-5 ms-0.5" aria-hidden="true" />
            )}
          </span>
        </button>
      </div>

      <div className="border-t border-navy/10 p-5 sm:p-6">
        <h3 className="font-display text-lg font-bold text-navy">
          {clip.title}
        </h3>
        <p className="mt-1.5 text-sm text-ink/75">{clip.caption}</p>
      </div>
    </article>
  );
}

export function ReelShowcase({ clips }: ReelShowcaseProps) {
  const mappedClips: ReelClipItem[] = [
    {
      id: 'living',
      title: clips[0]?.title ?? '',
      caption: clips[0]?.caption ?? '',
      src: MEDIA_REGISTRY.videos.livingReel.src,
      poster: MEDIA_REGISTRY.videos.livingReel.poster,
    },
    {
      id: 'terrace',
      title: clips[1]?.title ?? '',
      caption: clips[1]?.caption ?? '',
      src: MEDIA_REGISTRY.videos.terraceSlabReel.src,
      poster: MEDIA_REGISTRY.videos.terraceSlabReel.poster,
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {mappedClips.map((clip) => (
        <ReelVideoCard key={clip.id} clip={clip} />
      ))}
    </div>
  );
}
