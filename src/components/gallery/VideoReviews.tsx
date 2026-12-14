'use client';

import { type TouchEvent, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { SectionLabel } from '@/components/ui/SectionLabel';

const videoIds = ['dRPdXjklE1I', 'IWjag7eir20', 'd5FTRW2ifVI', '5oxIu-mi-M4', 'cKoEXILTQg4'];

export function VideoReviews({ featuredFirst = false }: { featuredFirst?: boolean }) {
  const [activeVideo, setActiveVideo] = useState<string | null>(featuredFirst ? videoIds[0] : null);

  const [reviewIndex, setReviewIndex] = useState(0);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  function moveReview(direction: number) {
    setReviewIndex((index) => (index + direction + videoIds.length) % videoIds.length);
    setActiveVideo(null);
  }

  function startSwipe(event: TouchEvent) {
    const touch = event.touches[0];
    swipeStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  }

  function endSwipe(event: TouchEvent) {
    const start = swipeStart.current;
    const touch = event.changedTouches[0];
    swipeStart.current = null;
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      moveReview(dx < 0 ? 1 : -1);
    }
  }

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

        <div
          role={featuredFirst ? 'group' : undefined}
          aria-roledescription={featuredFirst ? 'carousel' : undefined}
          aria-label={featuredFirst ? 'Video reviews' : undefined}
          onTouchStart={featuredFirst ? startSwipe : undefined}
          onTouchEnd={featuredFirst ? endSwipe : undefined}
          onTouchCancel={featuredFirst ? () => { swipeStart.current = null; } : undefined}
          className={featuredFirst ? 'mx-auto max-w-xs touch-pan-y' : undefined}
        >
          <ul id={featuredFirst ? 'review-carousel-slide' : undefined} className={featuredFirst ? '' : 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'}>
            {videoIds.map((id, index) => {
              if (featuredFirst && index !== reviewIndex) return null;
              const title = `Video Review ${index + 1}`;
              const isFeatured = featuredFirst && index === 0;
              return (
                <li key={id} className="mx-auto w-full max-w-xs overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
                  <div className="relative aspect-[9/16] bg-[#1A1A2E]">
                    {activeVideo === id ? (
                      <>
                        <iframe
                          className="absolute inset-0 h-full w-full"
                          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0${isFeatured ? '&mute=1' : ''}`}
                          title={title}
                          loading={isFeatured ? 'lazy' : 'eager'}
                          allow="autoplay; encrypted-media; picture-in-picture"
                          allowFullScreen
                          referrerPolicy="strict-origin-when-cross-origin"
                        />
                        {featuredFirst && (
                          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[17%] h-[24%] touch-pan-y pointer-coarse:pointer-events-auto" />
                        )}
                      </>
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
          {featuredFirst && (
            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                aria-label="Previous review"
                aria-controls="review-carousel-slide"
                onClick={() => moveReview(-1)}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-[#7626A9] bg-white text-[#7626A9] hover:bg-purple-50 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <div className="text-center">
                <p aria-live="polite" aria-atomic="true" className="text-sm font-semibold text-[#1A1A2E]">
                  Review {reviewIndex + 1} of {videoIds.length}
                </p>
                <p className="text-xs text-gray-600">Swipe or use the arrows</p>
              </div>
              <button
                type="button"
                aria-label="Next review"
                aria-controls="review-carousel-slide"
                onClick={() => moveReview(1)}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-[#7626A9] bg-white text-[#7626A9] hover:bg-purple-50 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
