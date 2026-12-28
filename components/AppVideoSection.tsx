'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { getAppVideo, videoEmbedUrl, videoPosterPath, videoWatchUrl } from '@/lib/appVideos';

/** Local poster first; the YouTube player loads only after a click. Without JavaScript it is a plain link. */
export default function AppVideoSection({ slug }: { slug: string }) {
  const t = useTranslations('common');
  const [playing, setPlaying] = useState(false);
  const video = getAppVideo(slug);
  if (!video) return null;

  return (
    <section className="py-8 px-4 relative z-10" id="video" aria-labelledby="video-heading">
      <div className="max-w-3xl mx-auto">
        <h2 id="video-heading" className="text-3xl font-bold text-center mb-6 text-white">
          {t('watchVideo')}
        </h2>
        <div className="relative aspect-video rounded-xl overflow-hidden bg-black shadow-2xl ring-1 ring-white/15">
          {playing ? (
            <iframe
              src={`${videoEmbedUrl(video.id)}?autoplay=1&rel=0`}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
            />
          ) : (
            <a
              href={videoWatchUrl(video.id)}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                event.preventDefault();
                setPlaying(true);
              }}
              aria-label={`${t('watchVideo')}: ${video.title}`}
              className="group absolute inset-0 block focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white/70"
            >
              <Image
                src={videoPosterPath(slug)}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                loading="lazy"
                className="object-cover"
              />
              <span className="absolute inset-0 flex items-center justify-center" aria-hidden>
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black/70 ring-2 ring-white/80 motion-safe:transition-transform motion-safe:group-hover:scale-110">
                  <Play className="h-8 w-8 translate-x-0.5 fill-white text-white" />
                </span>
              </span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
