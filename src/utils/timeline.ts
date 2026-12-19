import {
  ArchiveStats,
  CharacterSpotlight,
  FilterState,
  MarvelMovie,
  PhaseInfo,
  PhaseNumber,
  TimelineMode,
  WatchGuide,
} from '../types/marvel';
import { CHARACTER_PROFILES } from '../data/movies';

export function formatRuntime(minutes: number): string {
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hrs === 0) return `${mins}m`;
  if (mins === 0) return `${hrs}h`;
  return `${hrs}h ${mins}m`;
}

export function formatReleaseDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function sortMovies(movies: MarvelMovie[], mode: TimelineMode): MarvelMovie[] {
  const copy = [...movies];
  if (mode === 'chronological') {
    return copy.sort((a, b) => a.chronologicalOrder - b.chronologicalOrder);
  }
  return copy.sort((a, b) => a.releaseOrder - b.releaseOrder);
}

export function matchesSearchQuery(movie: MarvelMovie, rawQuery: string): boolean {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return true;

  let remaining = query;
  const phaseMatch = remaining.match(/\bphase\s*([1-6])\b/i);
  if (phaseMatch) {
    const requestedPhase = Number(phaseMatch[1]);
    if (movie.phase !== requestedPhase) {
      return false;
    }
    remaining = remaining.replace(phaseMatch[0], ' ').trim();
    if (!remaining) return true;
  }

  const haystack = [
    movie.title,
    `phase ${movie.phase}`,
    `p${movie.phase}`,
    movie.saga,
    movie.director,
    movie.timelineYear,
    movie.timelineEra,
    String(movie.releaseYear),
    movie.synopsis,
    movie.keyArtifact ?? '',
    ...movie.cast,
    ...movie.characters,
    ...movie.featuredHeroes,
  ]
    .join(' ')
    .toLowerCase();

  const terms = remaining.split(/\s+/).filter(Boolean);
  return terms.every((term) => haystack.includes(term));
}

export function filterAndSortMovies(
  movies: MarvelMovie[],
  filters: FilterState,
  mode: TimelineMode,
  watchedIds: ReadonlySet<string>,
  watchGuides: WatchGuide[],
): MarvelMovie[] {
  const activeGuide = filters.guideId
    ? watchGuides.find((g) => g.id === filters.guideId) ?? null
    : null;
  const guideSet = activeGuide ? new Set(activeGuide.movieIds) : null;

  const filtered = movies.filter((movie) => {
    if (guideSet && !guideSet.has(movie.id)) {
      return false;
    }
    if (filters.phase !== 'all' && movie.phase !== filters.phase) {
      return false;
    }
    if (filters.character !== 'all' && !movie.featuredHeroes.includes(filters.character)) {
      return false;
    }
    if (filters.hideWatched && watchedIds.has(movie.id)) {
      return false;
    }
    if (!matchesSearchQuery(movie, filters.searchQuery)) {
      return false;
    }
    return true;
  });

  if (activeGuide) {
    const orderMap = new Map(activeGuide.movieIds.map((id, index) => [id, index]));
    return filtered.sort((a, b) => (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999));
  }

  return sortMovies(filtered, mode);
}

export function groupMoviesByPhase(
  movies: MarvelMovie[],
  phaseInfos: PhaseInfo[],
): Array<{ info: PhaseInfo; movies: MarvelMovie[] }> {
  return phaseInfos
    .map((info) => ({
      info,
      movies: movies
        .filter((movie) => movie.phase === info.phase)
        .sort((a, b) => a.releaseOrder - b.releaseOrder),
    }))
    .filter((group) => group.movies.length > 0);
}

export function computeArchiveStats(
  movies: MarvelMovie[],
  watchedIds: ReadonlySet<string>,
): ArchiveStats {
  const phases = new Set<PhaseNumber>();
  const sagas = new Set<string>();
  let totalRuntimeMinutes = 0;
  let watchedCount = 0;
  let watchedRuntimeMinutes = 0;

  for (const movie of movies) {
    phases.add(movie.phase);
    sagas.add(movie.saga);
    totalRuntimeMinutes += movie.runtimeMinutes;
    if (watchedIds.has(movie.id)) {
      watchedCount += 1;
      watchedRuntimeMinutes += movie.runtimeMinutes;
    }
  }

  const completionPercent =
    movies.length > 0 ? Math.round((watchedCount / movies.length) * 100) : 0;

  return {
    totalFilms: movies.length,
    totalPhases: phases.size,
    totalSagas: sagas.size,
    totalRuntimeMinutes,
    watchedCount,
    watchedRuntimeMinutes,
    completionPercent,
  };
}

export function buildCharacterIndex(movies: MarvelMovie[], heroNames: string[]): CharacterSpotlight[] {
  return heroNames
    .filter((name) => name !== 'Avengers')
    .map((name) => {
      const appearances = movies
        .filter((movie) => movie.featuredHeroes.includes(name))
        .sort((a, b) => a.releaseOrder - b.releaseOrder);
      const phases = Array.from(new Set(appearances.map((m) => m.phase))).sort((a, b) => a - b);
      const profile = CHARACTER_PROFILES[name] ?? {
        alias: name,
        actor: 'Ensemble',
        tagline: 'Key figure across the Marvel Cinematic Universe timeline.',
        accentHex: '#D9232E',
      };

      return {
        name,
        alias: profile.alias,
        actor: profile.actor,
        debutYear: appearances[0]?.releaseYear ?? 2008,
        filmCount: appearances.length,
        phases,
        tagline: profile.tagline,
        accentHex: profile.accentHex,
      };
    })
    .filter((item) => item.filmCount > 0);
}

export function getAdjacentMovies(
  orderedMovies: MarvelMovie[],
  currentId: string,
): { prev: MarvelMovie | null; next: MarvelMovie | null } {
  const index = orderedMovies.findIndex((m) => m.id === currentId);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? orderedMovies[index - 1] : null,
    next: index < orderedMovies.length - 1 ? orderedMovies[index + 1] : null,
  };
}

export function countPhaseMatches(
  movies: MarvelMovie[],
  phase: PhaseNumber | 'all',
  filters: Omit<FilterState, 'phase'>,
  watchedIds: ReadonlySet<string>,
  watchGuides: WatchGuide[],
): number {
  return filterAndSortMovies(
    movies,
    { ...filters, phase },
    'release',
    watchedIds,
    watchGuides,
  ).length;
}
