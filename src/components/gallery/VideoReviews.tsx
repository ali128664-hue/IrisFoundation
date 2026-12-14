'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Play } from 'lucide-react';
import { SectionLabel } from '@/components/ui/SectionLabel';

const videoIds = ['dRPdXjklE1I', 'IWjag7eir20', 'd5FTRW2ifVI', '5oxIu-mi-M4', 'cKoEXILTQg4'];

export function VideoReviews({ featuredFirst = false }: { featuredFirst?: boolean }) {
  const [activeVideo, setActiveVideo] = useState<string | null>(featuredFirst ? videoIds[0] : null);

  return (
    <section id="video-reviews" aria-labelledby="video-reviews-heading" className="scroll-mt-28 bg-[#F8F7FF] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 text-center">
          <SectionLabel>From the Field</SectionLabel>
          <h2 id="video-reviews-heading" className="mt-3 text-3xl font-bold text-[#1A1A2E] sm:text-4xl">
            Video Reviews
          </h2>
          <p className="mt-3 text-sm text-gray-600 sm:text-base">Watch short video reviews of Iris Foundation’s work.</p>
        </div>

        <ul className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${featuredFirst ? 'lg:grid-cols-4' : 'lg:grid-cols-3 xl:grid-cols-5'}`}>
          {videoIds.map((id, index) => {
            const title = `Video Review ${index + 1}`;
            const isFeatured = featuredFirst && index === 0;
            return (
              <li key={id} className={`mx-auto w-full max-w-xs overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm ${isFeatured ? 'sm:col-span-full' : ''}`}>
                <div className="relative aspect-[9/16] bg-[#1A1A2E]">
                  {activeVideo === id ? (
                    <iframe
                      className="absolute inset-0 h-full w-full"
                      src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0${isFeatured ? '&mute=1' : ''}`}
                      title={title}
                      loading={isFeatured ? 'lazy' : 'eager'}
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  ) : (
                    <button
                      type="button"
                      aria-label={`Play ${title}`}
                      onClick={() => setActiveVideo(id)}
                      className="group absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                    >
                      <Image
                        src={`/review-posters/${id}.jpg`}
                        alt=""
                        fill
                        unoptimized
                        sizes="(min-width: 1280px) 220px, (min-width: 640px) 300px, 320px"
                        className="object-cover opacity-90 group-hover:opacity-100"
                      />
                      <span className="relative grid size-14 place-items-center rounded-full bg-white text-[#7626A9] shadow-lg">
                        <Play aria-hidden="true" className="ml-0.5 size-6" fill="currentColor" />
                      </span>
                    </button>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-[#1A1A2E]">{title}</h3>
                  <a
                    href={`https://www.youtube.com/shorts/${id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Watch ${title} on YouTube (opens in a new tab)`}
                    className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[#7626A9] underline underline-offset-2"
                  >
                    Watch on YouTube <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
