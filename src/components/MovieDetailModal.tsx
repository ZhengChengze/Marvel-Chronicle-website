import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  MessageSquareText,
  X,
} from 'lucide-react';
import { MarvelMovie } from '../types/marvel';
import { formatReleaseDate, formatRuntime } from '../utils/timeline';
import { MoviePosterArt } from './MoviePosterArt';

interface MovieDetailModalProps {
  movie: MarvelMovie | null;
  prevMovie: MarvelMovie | null;
  nextMovie: MarvelMovie | null;
  isWatched: boolean;
  onClose: () => void;
  onToggleWatched: (movieId: string) => void;
  onNavigateMovie: (movie: MarvelMovie) => void;
  onFilterCharacter: (character: string) => void;
  onAskAnalyst: (movie: MarvelMovie) => void;
}

export function MovieDetailModal({
  movie,
  prevMovie,
  nextMovie,
  isWatched,
  onClose,
  onToggleWatched,
  onNavigateMovie,
  onFilterCharacter,
  onAskAnalyst,
}: MovieDetailModalProps) {
  useEffect(() => {
    if (!movie) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [movie, onClose]);

  if (!movie) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="movie-detail-title"
    >
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg border border-zinc-700 bg-[#111114] text-zinc-100 shadow-2xl">
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-zinc-800 bg-[#111114]/95 px-5 py-4 backdrop-blur-sm">
          <p className="text-xs font-mono text-zinc-400 tabular-nums">
            Phase {movie.phase}
            <span aria-hidden="true" className="mx-2 text-zinc-600">
              ·
            </span>
            {movie.saga}
            <span aria-hidden="true" className="mx-2 text-zinc-600">
              ·
            </span>
            Release #{movie.releaseOrder} / Story #{movie.chronologicalOrder}
          </p>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close movie details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-7">
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="w-40 sm:w-44 shrink-0">
              <MoviePosterArt
                movie={movie}
                indexLabel={`#${String(movie.chronologicalOrder).padStart(2, '0')}`}
              />
            </div>

            <div className="flex-1 min-w-0">
              <h2
                id="movie-detail-title"
                className="font-display text-4xl sm:text-5xl font-bold leading-[0.98] text-white"
              >
                {movie.title}
              </h2>

              <p className="mt-2.5 text-sm text-zinc-400">
                Directed by <span className="text-zinc-200">{movie.director}</span>
                <span aria-hidden="true" className="mx-2 text-zinc-600">
                  ·
                </span>
                {formatReleaseDate(movie.releaseDate)}
                <span aria-hidden="true" className="mx-2 text-zinc-600">
                  ·
                </span>
                {formatRuntime(movie.runtimeMinutes)}
              </p>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-200">
                {movie.synopsis}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={movie.trailerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#D9232E] hover:bg-[#EF303C] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  Watch Official Trailer
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onToggleWatched(movie.id)}
                  aria-pressed={isWatched}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isWatched
                      ? 'border-zinc-200 bg-zinc-100 text-zinc-950'
                      : 'border-zinc-700 text-zinc-200 hover:border-zinc-500'
                  }`}
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  {isWatched ? 'Watched' : 'Mark Watched'}
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-800 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xs font-mono text-zinc-400">Why It Sits Here</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {movie.timelineNote}
              </p>
            </div>

            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between gap-4 border-b border-zinc-800/70 pb-2">
                <dt className="text-zinc-400">In-Universe Date</dt>
                <dd className="font-mono text-zinc-100 text-right">{movie.timelineYear}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-zinc-800/70 pb-2">
                <dt className="text-zinc-400">Story Era</dt>
                <dd className="text-zinc-100 text-right">{movie.timelineEra}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-zinc-800/70 pb-2">
                <dt className="text-zinc-400">Key Artifact / Thread</dt>
                <dd className="text-zinc-100 text-right">{movie.keyArtifact ?? '—'}</dd>
              </div>
              <div className="flex justify-between gap-4 pb-1">
                <dt className="text-zinc-400">Post-Credits Scenes</dt>
                <dd className="font-mono text-zinc-100 tabular-nums text-right">
                  {movie.postCreditsScenes}
                </dd>
              </div>
            </dl>
          </div>

          <div className="border-t border-zinc-800 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xs font-mono text-zinc-400">Cast</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {movie.cast.join(', ')}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-mono text-zinc-400">Characters</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {movie.characters.join(', ')}
              </p>
              {movie.featuredHeroes.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {movie.featuredHeroes.map((hero) => (
                    <button
                      key={hero}
                      type="button"
                      onClick={() => {
                        onFilterCharacter(hero);
                        onClose();
                      }}
                      className="text-xs text-zinc-300 hover:text-white underline decoration-zinc-700 underline-offset-4 hover:decoration-[#D9232E] cursor-pointer"
                    >
                      Filter by {hero}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-zinc-800 pt-5 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onAskAnalyst(movie)}
              className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white cursor-pointer"
            >
              <MessageSquareText className="h-4 w-4 text-[#D9232E]" aria-hidden="true" />
              Ask the Timeline Analyst about this film
            </button>

            <div className="flex items-center gap-2">
              {prevMovie && (
                <button
                  type="button"
                  onClick={() => onNavigateMovie(prevMovie)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-600 rounded cursor-pointer max-w-[160px]"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{prevMovie.title}</span>
                </button>
              )}
              {nextMovie && (
                <button
                  type="button"
                  onClick={() => onNavigateMovie(nextMovie)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-600 rounded cursor-pointer max-w-[160px]"
                >
                  <span className="truncate">{nextMovie.title}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
