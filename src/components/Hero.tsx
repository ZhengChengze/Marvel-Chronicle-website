import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { HERO_BANNER_IMAGE } from '../data/movies';
import { ArchiveStats } from '../types/marvel';
import { formatRuntime } from '../utils/timeline';

interface HeroProps {
  stats: ArchiveStats;
  onExploreTimeline: () => void;
  onJumpPhaseSix: () => void;
}

export function Hero({ stats, onExploreTimeline, onJumpPhaseSix }: HeroProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section id="top" className="border-b border-zinc-800/80 bg-[#09090B]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-10 lg:pt-14 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono tracking-wider text-zinc-400">
                2008 – 2026
                <span aria-hidden="true" className="mx-2 text-zinc-600">
                  ·
                </span>
                Infinity &amp; Multiverse Sagas
              </p>

              <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight text-zinc-50">
                Every Marvel film, ordered by time and release.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400">
                Switch effortlessly between in-universe chronology, theatrical release order,
                and Phase One through Six chapters. Filter by hero, launch official trailers,
                and track every movie you have watched.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreTimeline}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#D9232E] hover:bg-[#EF303C] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9232E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
              >
                Explore Timeline
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onJumpPhaseSix}
                className="py-2.5 px-2 text-sm font-medium text-zinc-300 hover:text-white underline decoration-zinc-700 underline-offset-4 hover:decoration-zinc-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Jump to Phase 6
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative overflow-hidden rounded-lg border border-zinc-800 bg-[#111114] min-h-[260px] lg:min-h-[380px]">
            {!heroImgError ? (
              <img
                src={HERO_BANNER_IMAGE}
                alt="Archival obsidian cinema hall with warm light shafts and celestial astrolabe ring"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-[#281012] via-[#111114] to-[#0B0B0D] flex items-center justify-center p-8">
                <p className="font-display text-3xl text-zinc-400">Theatrical Archive</p>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
              <p className="text-xs font-mono text-zinc-300">
                Archive Edition
                <span aria-hidden="true" className="mx-2 text-zinc-500">
                  ·
                </span>
                Earth-616 &amp; Beyond
              </p>
              <p className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-white text-balance">
                {stats.totalFilms} Films from 1942 WWII to Doomsday
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-zinc-800/80 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-zinc-800/80">
          <div className="lg:pr-8">
            <p className="text-xs text-zinc-400">Theatrical Films</p>
            <p className="mt-1 font-mono text-2xl sm:text-3xl font-medium text-zinc-100 tabular-nums">
              {stats.totalFilms}
            </p>
          </div>
          <div className="lg:px-8">
            <p className="text-xs text-zinc-400">Story Phases</p>
            <p className="mt-1 font-mono text-2xl sm:text-3xl font-medium text-zinc-100 tabular-nums">
              {stats.totalPhases}
              <span className="ml-2 text-sm font-sans text-zinc-500">
                across {stats.totalSagas} Sagas
              </span>
            </p>
          </div>
          <div className="lg:px-8">
            <p className="text-xs text-zinc-400">Total Runtime</p>
            <p className="mt-1 font-mono text-2xl sm:text-3xl font-medium text-zinc-100 tabular-nums">
              {formatRuntime(stats.totalRuntimeMinutes)}
            </p>
          </div>
          <div className="lg:pl-8">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-xs text-zinc-400">Your Progress</p>
              <span className="font-mono text-xs text-zinc-400 tabular-nums">
                {stats.completionPercent}%
              </span>
            </div>
            <p className="mt-1 font-mono text-2xl sm:text-3xl font-medium text-zinc-100 tabular-nums">
              {stats.watchedCount}
              <span className="text-zinc-500"> / {stats.totalFilms}</span>
            </p>
            <div className="mt-2 h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#D9232E] transition-all duration-300"
                style={{ width: `${stats.completionPercent}%` }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
