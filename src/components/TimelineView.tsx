import { useState } from 'react';
import { Check, ExternalLink, Info, RotateCcw } from 'lucide-react';
import { COSMIC_FRONTIER_IMAGE, PHASE_INFO } from '../data/movies';
import { MarvelMovie, PhaseInfo, TimelineMode } from '../types/marvel';
import { formatReleaseDate, formatRuntime, groupMoviesByPhase } from '../utils/timeline';
import { MoviePosterArt } from './MoviePosterArt';

interface TimelineViewProps {
  movies: MarvelMovie[];
  mode: TimelineMode;
  watchedIds: ReadonlySet<string>;
  activeGuideTitle: string | null;
  onToggleWatched: (movieId: string) => void;
  onSelectMovie: (movie: MarvelMovie) => void;
  onFilterCharacter: (character: string) => void;
  onResetFilters: () => void;
}

function PhaseBannerHeader({
  info,
  moviesInPhase,
  watchedIds,
}: {
  info: PhaseInfo;
  moviesInPhase: MarvelMovie[];
  watchedIds: ReadonlySet<string>;
}) {
  const [imgError, setImgError] = useState(false);
  const watchedInPhase = moviesInPhase.filter((m) => watchedIds.has(m.id)).length;
  const totalMinutes = moviesInPhase.reduce((acc, m) => acc + m.runtimeMinutes, 0);
  const isCosmic = info.bannerImage === COSMIC_FRONTIER_IMAGE;

  return (
    <div
      id={`phase-${info.phase}`}
      className="scroll-mt-24 mb-6 overflow-hidden rounded-lg border border-zinc-800/90 bg-[#111114]"
    >
      {info.bannerImage && !imgError ? (
        <div className="relative h-44 sm:h-52 w-full overflow-hidden">
          <img
            src={info.bannerImage}
            alt={info.bannerAlt ?? info.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`h-full w-full object-cover object-center ${isCosmic ? 'scale-[1.28]' : ''}`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono text-zinc-300">
                {info.saga}
                <span aria-hidden="true" className="mx-2 text-zinc-500">
                  ·
                </span>
                {info.span}
              </p>
              <h3 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white leading-none">
                0{info.phase}. {info.title} — {info.subtitle}
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-zinc-300/90">{info.summary}</p>
            </div>
            <div className="text-left sm:text-right font-mono text-xs text-zinc-300 tabular-nums shrink-0">
              <p>
                {watchedInPhase} / {moviesInPhase.length} watched
              </p>
              <p className="text-zinc-400 mt-0.5">{formatRuntime(totalMinutes)}</p>
            </div>
          </div>
        </div>
      ) : (
        <div
          className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
          style={{
            background: `linear-gradient(120deg, ${info.accentHex}20 0%, #111114 55%, #0D0D10 100%)`,
          }}
        >
          <div>
            <p className="text-xs font-mono text-zinc-400">
              {info.saga}
              <span aria-hidden="true" className="mx-2 text-zinc-600">
                ·
              </span>
              {info.span}
            </p>
            <h3 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-zinc-50 leading-none">
              0{info.phase}. {info.title} — {info.subtitle}
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">{info.summary}</p>
          </div>
          <div className="text-left sm:text-right font-mono text-xs text-zinc-300 tabular-nums shrink-0">
            <p>
              {watchedInPhase} / {moviesInPhase.length} watched
            </p>
            <p className="text-zinc-500 mt-0.5">{formatRuntime(totalMinutes)}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export function TimelineView({
  movies,
  mode,
  watchedIds,
  activeGuideTitle,
  onToggleWatched,
  onSelectMovie,
  onFilterCharacter,
  onResetFilters,
}: TimelineViewProps) {
  if (movies.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="font-display text-3xl font-bold text-zinc-100">
          No movies match your filters
        </h2>
        <p className="mt-2 text-sm text-zinc-400 max-w-md mx-auto">
          Try clearing the search query, switching to All Phases, or selecting All Heroes to view
          the full Marvel timeline.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#D9232E] hover:bg-[#EF303C] rounded-md transition-colors cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset All Filters
        </button>
      </section>
    );
  }

  if (mode === 'phase') {
    const groups = groupMoviesByPhase(movies, PHASE_INFO);
    return (
      <section
        id="phases"
        aria-label="Marvel movies grouped by phase"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-16"
      >
        {groups.map(({ info, movies: phaseMovies }) => (
          <div key={info.phase}>
            <PhaseBannerHeader
              info={info}
              moviesInPhase={phaseMovies}
              watchedIds={watchedIds}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {phaseMovies.map((movie) => {
                const isWatched = watchedIds.has(movie.id);
                return (
                  <article
                    key={movie.id}
                    className={`flex flex-col rounded-lg border transition-colors bg-[#111114] p-4 ${
                      isWatched
                        ? 'border-zinc-800/60 opacity-85'
                        : 'border-zinc-800/90 hover:border-zinc-600'
                    }`}
                  >
                    <div className="flex flex-1 gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectMovie(movie)}
                        aria-label={`View details for ${movie.title}`}
                        className="cursor-pointer self-start shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9232E]"
                      >
                        <MoviePosterArt movie={movie} compact />
                      </button>

                      <div className="min-w-0 flex-1 flex flex-col">
                        <div>
                          <p className="text-xs font-mono text-zinc-400 tabular-nums">
                            {formatReleaseDate(movie.releaseDate)}
                            <span aria-hidden="true" className="mx-1.5 text-zinc-600">
                              ·
                            </span>
                            {formatRuntime(movie.runtimeMinutes)}
                          </p>
                          <h4 className="mt-1 font-display text-2xl font-bold leading-tight text-zinc-50">
                            <button
                              type="button"
                              onClick={() => onSelectMovie(movie)}
                              className="text-left hover:text-white hover:underline decoration-zinc-600 underline-offset-4 cursor-pointer"
                            >
                              {movie.title}
                            </button>
                          </h4>
                          <p className="mt-1 text-xs text-zinc-400">
                            Set in <span className="text-zinc-200">{movie.timelineYear}</span>
                            {movie.releaseStatus === 'Theatrical 2026' && (
                              <>
                                <span aria-hidden="true" className="mx-1.5 text-zinc-600">
                                  ·
                                </span>
                                <span className="text-zinc-300">2026 Slate</span>
                              </>
                            )}
                          </p>
                        </div>

                        <p className="mt-2.5 text-xs text-zinc-400 line-clamp-2">
                          {movie.synopsis}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <a
                          href={movie.trailerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Watch official trailer for ${movie.title}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F05A63] hover:text-[#FF7A82] transition-colors whitespace-nowrap shrink-0"
                        >
                          Trailer
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>

                        <button
                          type="button"
                          onClick={() => onSelectMovie(movie)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          Details
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleWatched(movie.id)}
                        aria-label={
                          isWatched
                            ? `Mark ${movie.title} as unwatched`
                            : `Mark ${movie.title} as watched`
                        }
                        aria-pressed={isWatched}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isWatched
                            ? 'border-zinc-400 bg-zinc-100 text-zinc-950'
                            : 'border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white'
                        }`}
                      >
                        <Check className="h-3 w-3" aria-hidden="true" />
                        {isWatched ? 'Watched' : 'Mark'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    );
  }

  return (
    <section
      id="phases"
      aria-label={
        mode === 'chronological'
          ? 'Chronological Marvel movie timeline'
          : 'Release order Marvel movie timeline'
      }
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12"
    >
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-zinc-800/80">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-50">
            {activeGuideTitle
              ? activeGuideTitle
              : mode === 'chronological'
                ? 'In-Universe Chronological Timeline'
                : 'Theatrical Release Order'}
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            {activeGuideTitle
              ? 'Ordered specifically for this curated watch guide.'
              : mode === 'chronological'
                ? 'Follows events from 1942 WWII through the Multiverse Saga in story sequence.'
                : 'Every feature film in the order audiences experienced them in theaters.'}
          </p>
        </div>
        <p className="text-xs font-mono text-zinc-500 tabular-nums">
          Showing {movies.length} {movies.length === 1 ? 'entry' : 'entries'}
        </p>
      </div>

      <ol className="relative space-y-0">
        {movies.map((movie, idx) => {
          const isWatched = watchedIds.has(movie.id);
          const displayNum = String(idx + 1).padStart(2, '0');
          const primaryDate =
            mode === 'chronological' ? movie.timelineYear : String(movie.releaseYear);
          const secondaryDate =
            mode === 'chronological'
              ? `Released ${formatReleaseDate(movie.releaseDate)}`
              : `Story: ${movie.timelineYear}`;

          return (
            <li
              key={movie.id}
              data-testid="timeline-item"
              className="group relative grid grid-cols-1 md:grid-cols-[156px_minmax(0,1fr)] gap-4 md:gap-8 py-7 border-b border-zinc-800/80 last:border-b-0"
            >
              <div className="md:text-right flex md:flex-col items-baseline md:items-end justify-between md:justify-start gap-2 pt-0.5 shrink-0">
                <p className="font-mono text-xl sm:text-2xl font-medium text-zinc-100 tabular-nums leading-none">
                  {primaryDate}
                </p>
                <p className="font-mono text-xs text-zinc-400 tabular-nums">
                  #{displayNum}
                  <span aria-hidden="true" className="mx-1.5 text-zinc-600">
                    ·
                  </span>
                  Phase {movie.phase}
                </p>
                <p className="hidden md:block text-xs text-zinc-500 mt-1">{movie.timelineEra}</p>
              </div>

              <article
                className={`relative flex flex-col sm:flex-row gap-5 rounded-lg p-4 sm:p-5 border transition-colors ${
                  isWatched
                    ? 'bg-[#0E0E11] border-zinc-800/60'
                    : 'bg-[#111114] border-zinc-800/90 hover:border-zinc-600'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectMovie(movie)}
                  aria-label={`Open full details for ${movie.title}`}
                  className="cursor-pointer self-start rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9232E]"
                >
                  <MoviePosterArt movie={movie} indexLabel={`#${displayNum}`} compact />
                </button>

                <div className="min-w-0 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-zinc-400 tabular-nums">
                      <span>{movie.saga}</span>
                      <span aria-hidden="true" className="text-zinc-600">
                        ·
                      </span>
                      <span>{secondaryDate}</span>
                      <span aria-hidden="true" className="text-zinc-600">
                        ·
                      </span>
                      <span>{formatRuntime(movie.runtimeMinutes)}</span>
                      {movie.releaseStatus === 'Theatrical 2026' && (
                        <>
                          <span aria-hidden="true" className="text-zinc-600">
                            ·
                          </span>
                          <span className="text-zinc-200">2026 Release</span>
                        </>
                      )}
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-zinc-50 leading-tight">
                        <button
                          type="button"
                          onClick={() => onSelectMovie(movie)}
                          className="text-left hover:text-white hover:underline decoration-zinc-600 underline-offset-4 cursor-pointer"
                        >
                          {movie.title}
                        </button>
                      </h3>
                      <span className="text-xs text-zinc-400 shrink-0">
                        Dir. {movie.director}
                      </span>
                    </div>

                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-300/90">
                      {movie.synopsis}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400">
                      <span className="text-zinc-500">Key characters:</span>
                      {movie.featuredHeroes.slice(0, 5).map((hero, heroIndex) => (
                        <span key={hero} className="inline-flex items-center">
                          <button
                            type="button"
                            onClick={() => onFilterCharacter(hero)}
                            className="text-zinc-300 hover:text-white underline decoration-zinc-700 underline-offset-2 hover:decoration-zinc-300 cursor-pointer"
                          >
                            {hero}
                          </button>
                          {heroIndex < Math.min(movie.featuredHeroes.length, 5) - 1 && (
                            <span aria-hidden="true" className="ml-2 text-zinc-600">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={movie.trailerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Watch official trailer for ${movie.title}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#D9232E] hover:bg-[#EF303C] rounded-md transition-colors whitespace-nowrap shrink-0"
                      >
                        Watch Trailer
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() => onSelectMovie(movie)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-300 hover:text-white border border-zinc-700 hover:border-zinc-500 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Info className="h-3.5 w-3.5" aria-hidden="true" />
                        Timeline Details
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleWatched(movie.id)}
                      aria-label={
                        isWatched
                          ? `Mark ${movie.title} as unwatched`
                          : `Mark ${movie.title} as watched`
                      }
                      aria-pressed={isWatched}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isWatched
                          ? 'border-zinc-200 bg-zinc-100 text-zinc-950'
                          : 'border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-100'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      {isWatched ? 'Watched' : 'Mark Watched'}
                    </button>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
