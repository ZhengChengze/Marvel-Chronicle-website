import { useEffect, useRef } from 'react';
import { Eye, EyeOff, RotateCcw, Search, X } from 'lucide-react';
import { FEATURED_HEROES, PHASE_INFO, WATCH_GUIDES } from '../data/movies';
import { FilterState, MarvelMovie, PhaseNumber, TimelineMode } from '../types/marvel';
import { countPhaseMatches } from '../utils/timeline';

interface FilterToolbarProps {
  allMovies: MarvelMovie[];
  filters: FilterState;
  mode: TimelineMode;
  resultCount: number;
  watchedIds: ReadonlySet<string>;
  onModeChange: (mode: TimelineMode) => void;
  onSearchChange: (query: string) => void;
  onPhaseChange: (phase: PhaseNumber | 'all') => void;
  onCharacterChange: (character: string) => void;
  onToggleHideWatched: () => void;
  onClearGuide: () => void;
  onResetAll: () => void;
}

const MODE_OPTIONS: Array<{ value: TimelineMode; label: string }> = [
  { value: 'chronological', label: 'Chronological' },
  { value: 'release', label: 'Release Order' },
  { value: 'phase', label: 'By Phase' },
];

export function FilterToolbar({
  allMovies,
  filters,
  mode,
  resultCount,
  watchedIds,
  onModeChange,
  onSearchChange,
  onPhaseChange,
  onCharacterChange,
  onToggleHideWatched,
  onClearGuide,
  onResetAll,
}: FilterToolbarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const hasActiveFilters =
    filters.searchQuery.trim().length > 0 ||
    filters.phase !== 'all' ||
    filters.character !== 'all' ||
    filters.hideWatched ||
    filters.guideId !== null;

  const activeGuide = filters.guideId
    ? WATCH_GUIDES.find((g) => g.id === filters.guideId) ?? null
    : null;

  return (
    <div
      id="timeline"
      className="scroll-mt-16 border-b border-zinc-800/80 bg-[#0D0D10]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="relative flex-1">
            <label htmlFor="marvel-search" className="sr-only">
              Search movies, characters, actors, or phases
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              id="marvel-search"
              type="search"
              value={filters.searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search movies, characters, actors, or phases..."
              className="w-full h-11 pl-10 pr-16 rounded-md border border-zinc-800 bg-[#141418] text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#D9232E] focus:outline-none focus:ring-1 focus:ring-[#D9232E] transition-colors"
            />
            {filters.searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <span className="pointer-events-none hidden sm:inline-block absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-mono text-zinc-500">
                ⌘K
              </span>
            )}
          </div>

          <div
            role="group"
            aria-label="Timeline ordering mode"
            className="inline-flex items-center p-1 rounded-md border border-zinc-800 bg-[#141418] shrink-0 self-start lg:self-auto"
          >
            {MODE_OPTIONS.map((option) => {
              const isActive = mode === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onModeChange(option.value)}
                  className={`px-3.5 py-2 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter by phase"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
          >
            <button
              type="button"
              aria-pressed={filters.phase === 'all'}
              onClick={() => onPhaseChange('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                filters.phase === 'all'
                  ? 'border-[#D9232E] bg-[#D9232E]/15 text-white'
                  : 'border-zinc-800 bg-transparent text-zinc-400 hover:text-zinc-100 hover:border-zinc-700'
              }`}
            >
              All Phases
            </button>

            {PHASE_INFO.map((p) => {
              const isActive = filters.phase === p.phase;
              const matchCount = countPhaseMatches(
                allMovies,
                p.phase,
                {
                  searchQuery: filters.searchQuery,
                  character: filters.character,
                  hideWatched: filters.hideWatched,
                  guideId: filters.guideId,
                },
                watchedIds,
                WATCH_GUIDES,
              );
              return (
                <button
                  key={p.phase}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onPhaseChange(p.phase)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                    isActive
                      ? 'border-[#D9232E] bg-[#D9232E]/15 text-white'
                      : 'border-zinc-800 bg-transparent text-zinc-400 hover:text-zinc-100 hover:border-zinc-700'
                  }`}
                >
                  Phase {p.phase}
                  <span className="ml-1.5 text-zinc-500">{matchCount}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              aria-pressed={filters.hideWatched}
              onClick={onToggleHideWatched}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                filters.hideWatched
                  ? 'border-zinc-300 bg-zinc-100 text-zinc-950'
                  : 'border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700'
              }`}
            >
              {filters.hideWatched ? (
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {filters.hideWatched ? 'Unwatched Only' : 'Hide Watched'}
            </button>

            <span className="text-xs font-mono text-zinc-400 tabular-nums whitespace-nowrap shrink-0">
              {resultCount} {resultCount === 1 ? 'film' : 'films'}
            </span>
          </div>
        </div>

        <div className="flex items-center md:flex-wrap gap-x-2 gap-y-1.5 overflow-x-auto md:overflow-visible no-scrollbar pt-2 border-t border-zinc-800/60">
          <span className="text-xs text-zinc-500 whitespace-nowrap shrink-0 mr-1">
            Character:
          </span>
          <button
            type="button"
            aria-pressed={filters.character === 'all'}
            onClick={() => onCharacterChange('all')}
            className={`px-2.5 py-1 text-xs rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              filters.character === 'all'
                ? 'text-white font-semibold underline decoration-[#D9232E] decoration-2 underline-offset-4'
                : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            All Heroes
          </button>
          {FEATURED_HEROES.map((hero) => {
            const isActive = filters.character === hero;
            return (
              <button
                key={hero}
                type="button"
                aria-pressed={isActive}
                onClick={() => onCharacterChange(hero)}
                className={`px-2.5 py-1 text-xs rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-white font-semibold underline decoration-[#D9232E] decoration-2 underline-offset-4'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {hero}
              </button>
            );
          })}
        </div>

        {(activeGuide || hasActiveFilters) && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-zinc-800/60 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-zinc-300">
              {activeGuide && (
                <span>
                  Viewing watch guide:{' '}
                  <strong className="font-semibold text-white">{activeGuide.title}</strong>
                  <button
                    type="button"
                    onClick={onClearGuide}
                    className="ml-2 text-zinc-400 hover:text-white underline underline-offset-2 cursor-pointer"
                  >
                    Exit guide
                  </button>
                </span>
              )}
              {!activeGuide && (
                <span className="text-zinc-400">
                  Active filters applied across the Marvel archive
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
