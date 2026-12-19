import { useEffect, useMemo, useState } from 'react';
import { FEATURED_HEROES, MARVEL_MOVIES, WATCH_GUIDES } from './data/movies';
import { FilterState, MarvelMovie, PhaseNumber, TimelineMode } from './types/marvel';
import {
  buildCharacterIndex,
  computeArchiveStats,
  filterAndSortMovies,
  getAdjacentMovies,
} from './utils/timeline';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FilterToolbar } from './components/FilterToolbar';
import { TimelineView } from './components/TimelineView';
import { CharactersSection } from './components/CharactersSection';
import { WatchGuidesSection } from './components/WatchGuidesSection';
import { MovieDetailModal } from './components/MovieDetailModal';
import { AnalystDrawer } from './components/AnalystDrawer';

const WATCHED_STORAGE_KEY = 'marvel-chronicle-watched-v1';

const INITIAL_FILTERS: FilterState = {
  searchQuery: '',
  phase: 'all',
  character: 'all',
  hideWatched: false,
  guideId: null,
};

function loadWatchedIds(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(WATCHED_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((item): item is string => typeof item === 'string'));
    }
  } catch {
    // Ignore storage read failures
  }
  return new Set();
}

export default function App() {
  const [mode, setMode] = useState<TimelineMode>('chronological');
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [watchedIds, setWatchedIds] = useState<Set<string>>(() => loadWatchedIds());
  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);
  const [analystOpen, setAnalystOpen] = useState(false);
  const [analystPrompt, setAnalystPrompt] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(WATCHED_STORAGE_KEY, JSON.stringify(Array.from(watchedIds)));
    } catch {
      // Ignore storage write failures
    }
  }, [watchedIds]);

  const filteredMovies = useMemo(
    () => filterAndSortMovies(MARVEL_MOVIES, filters, mode, watchedIds, WATCH_GUIDES),
    [filters, mode, watchedIds],
  );

  const archiveStats = useMemo(
    () => computeArchiveStats(MARVEL_MOVIES, watchedIds),
    [watchedIds],
  );

  const characterIndex = useMemo(
    () => buildCharacterIndex(MARVEL_MOVIES, FEATURED_HEROES),
    [],
  );

  const selectedMovie = useMemo(
    () => MARVEL_MOVIES.find((m) => m.id === selectedMovieId) ?? null,
    [selectedMovieId],
  );

  const adjacentMovies = useMemo(() => {
    if (!selectedMovieId) return { prev: null, next: null };
    return getAdjacentMovies(filteredMovies, selectedMovieId);
  }, [filteredMovies, selectedMovieId]);

  const activeGuideTitle = useMemo(() => {
    if (!filters.guideId) return null;
    return WATCH_GUIDES.find((g) => g.id === filters.guideId)?.title ?? null;
  }, [filters.guideId]);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleWatched = (movieId: string) => {
    setWatchedIds((prev) => {
      const next = new Set(prev);
      if (next.has(movieId)) {
        next.delete(movieId);
      } else {
        next.add(movieId);
      }
      return next;
    });
  };

  const handlePhaseChange = (phase: PhaseNumber | 'all') => {
    setFilters((prev) => ({ ...prev, phase, guideId: null }));
  };

  const handleCharacterFilter = (character: string) => {
    setFilters((prev) => ({ ...prev, character, guideId: null }));
    scrollToElement('timeline');
  };

  const handleApplyGuide = (guideId: string) => {
    setFilters({
      searchQuery: '',
      phase: 'all',
      character: 'all',
      hideWatched: false,
      guideId,
    });
    if (mode === 'phase') {
      setMode('chronological');
    }
    scrollToElement('timeline');
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const handleJumpPhaseSix = () => {
    setMode('phase');
    setFilters(INITIAL_FILTERS);
    window.setTimeout(() => {
      scrollToElement('phase-6');
    }, 60);
  };

  const handleAskAnalystForMovie = (movie: MarvelMovie) => {
    setSelectedMovieId(null);
    setAnalystPrompt(
      `Explain why ${movie.title} (${movie.releaseYear}) sits at #${movie.chronologicalOrder} chronologically (${movie.timelineYear}) and which movies connect directly to it.`,
    );
    setAnalystOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-[#F4F4F5]">
      <Header
        onNavigateTimeline={() => {
          if (mode === 'phase') setMode('chronological');
          scrollToElement('timeline');
        }}
        onNavigatePhases={() => {
          setMode('phase');
          scrollToElement('timeline');
        }}
        onNavigateCharacters={() => scrollToElement('characters')}
        onNavigateGuides={() => scrollToElement('watch-guide')}
        onOpenAnalyst={() => {
          setAnalystPrompt('');
          setAnalystOpen(true);
        }}
      />

      <main className="flex-1">
        <Hero
          stats={archiveStats}
          onExploreTimeline={() => scrollToElement('timeline')}
          onJumpPhaseSix={handleJumpPhaseSix}
        />

        <FilterToolbar
          allMovies={MARVEL_MOVIES}
          filters={filters}
          mode={mode}
          resultCount={filteredMovies.length}
          watchedIds={watchedIds}
          onModeChange={setMode}
          onSearchChange={(searchQuery) =>
            setFilters((prev) => ({ ...prev, searchQuery }))
          }
          onPhaseChange={handlePhaseChange}
          onCharacterChange={(character) =>
            setFilters((prev) => ({ ...prev, character, guideId: null }))
          }
          onToggleHideWatched={() =>
            setFilters((prev) => ({ ...prev, hideWatched: !prev.hideWatched }))
          }
          onClearGuide={() =>
            setFilters((prev) => ({ ...prev, guideId: null }))
          }
          onResetAll={handleResetFilters}
        />

        <TimelineView
          movies={filteredMovies}
          mode={mode}
          watchedIds={watchedIds}
          activeGuideTitle={activeGuideTitle}
          onToggleWatched={handleToggleWatched}
          onSelectMovie={(movie) => setSelectedMovieId(movie.id)}
          onFilterCharacter={handleCharacterFilter}
          onResetFilters={handleResetFilters}
        />

        <CharactersSection
          characters={characterIndex}
          onSelectCharacter={handleCharacterFilter}
        />

        <WatchGuidesSection
          guides={WATCH_GUIDES}
          allMovies={MARVEL_MOVIES}
          activeGuideId={filters.guideId}
          onApplyGuide={handleApplyGuide}
        />
      </main>

      <footer className="border-t border-zinc-800/80 bg-[#09090B]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>Marvel Chronicle — Independent fan timeline &amp; trailer archive.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => scrollToElement('top')}
              className="hover:text-zinc-200 transition-colors cursor-pointer"
            >
              Back to top
            </button>
            <button
              type="button"
              onClick={() => {
                setWatchedIds(new Set());
              }}
              className="hover:text-zinc-200 transition-colors cursor-pointer"
            >
              Reset watch progress
            </button>
          </div>
        </div>
      </footer>

      <MovieDetailModal
        movie={selectedMovie}
        prevMovie={adjacentMovies.prev}
        nextMovie={adjacentMovies.next}
        isWatched={selectedMovie ? watchedIds.has(selectedMovie.id) : false}
        onClose={() => setSelectedMovieId(null)}
        onToggleWatched={handleToggleWatched}
        onNavigateMovie={(movie) => setSelectedMovieId(movie.id)}
        onFilterCharacter={handleCharacterFilter}
        onAskAnalyst={handleAskAnalystForMovie}
      />

      <AnalystDrawer
        open={analystOpen}
        initialPrompt={analystPrompt}
        onClose={() => setAnalystOpen(false)}
      />
    </div>
  );
}
