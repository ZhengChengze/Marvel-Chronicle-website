import test from 'node:test';
import assert from 'node:assert/strict';
import { MARVEL_MOVIES, PHASE_INFO, FEATURED_HEROES, WATCH_GUIDES } from '../data/movies';
import {
  buildCharacterIndex,
  computeArchiveStats,
  filterAndSortMovies,
  formatReleaseDate,
  formatRuntime,
  getAdjacentMovies,
  groupMoviesByPhase,
  sortMovies,
} from './timeline';

const defaultFilters = {
  searchQuery: '',
  phase: 'all' as const,
  character: 'all',
  hideWatched: false,
  guideId: null,
};

test('chronological mode starts with WWII Captain America and Captain Marvel before Iron Man', () => {
  const ordered = sortMovies(MARVEL_MOVIES, 'chronological');
  assert.equal(ordered[0].id, 'captain-america-first-avenger');
  assert.equal(ordered[1].id, 'captain-marvel');
  assert.equal(ordered[2].id, 'iron-man');
});

test('release mode starts with Iron Man (2008) and ends with Avengers: Doomsday (2026)', () => {
  const ordered = sortMovies(MARVEL_MOVIES, 'release');
  assert.equal(ordered[0].id, 'iron-man');
  assert.equal(ordered[ordered.length - 1].id, 'avengers-doomsday');
});

test('search query matches movie title, character alias, actor name, and phase label', () => {
  const byTitle = filterAndSortMovies(
    MARVEL_MOVIES,
    { ...defaultFilters, searchQuery: 'ragnarok' },
    'release',
    new Set(),
    WATCH_GUIDES,
  );
  assert.equal(byTitle.length, 1);
  assert.equal(byTitle[0].id, 'thor-ragnarok');

  const byActor = filterAndSortMovies(
    MARVEL_MOVIES,
    { ...defaultFilters, searchQuery: 'Florence Pugh' },
    'release',
    new Set(),
    WATCH_GUIDES,
  );
  assert.equal(byActor.length, 3);
  assert.deepEqual(
    byActor.map((m) => m.id),
    ['black-widow', 'thunderbolts', 'avengers-doomsday'],
  );

  const byPhaseText = filterAndSortMovies(
    MARVEL_MOVIES,
    { ...defaultFilters, searchQuery: 'phase 6' },
    'release',
    new Set(),
    WATCH_GUIDES,
  );
  assert.equal(byPhaseText.length, 3);
});

test('combined phase and character filtering returns exact intersection', () => {
  const phase3Thor = filterAndSortMovies(
    MARVEL_MOVIES,
    { ...defaultFilters, phase: 3, character: 'Thor' },
    'release',
    new Set(),
    WATCH_GUIDES,
  );
  assert.deepEqual(
    phase3Thor.map((m) => m.id),
    ['doctor-strange', 'thor-ragnarok', 'avengers-infinity-war', 'avengers-endgame'],
  );
});

test('watch guide scoping preserves curated guide viewing order', () => {
  const fastTrack = filterAndSortMovies(
    MARVEL_MOVIES,
    { ...defaultFilters, guideId: 'fast-track-endgame' },
    'chronological',
    new Set(),
    WATCH_GUIDES,
  );
  assert.equal(fastTrack.length, 8);
  assert.equal(fastTrack[0].id, 'iron-man');
  assert.equal(fastTrack[fastTrack.length - 1].id, 'avengers-endgame');
});

test('hideWatched filters out completed films accurately', () => {
  const watched = new Set(['iron-man', 'the-avengers']);
  const remaining = filterAndSortMovies(
    MARVEL_MOVIES,
    { ...defaultFilters, hideWatched: true },
    'release',
    watched,
    WATCH_GUIDES,
  );
  assert.equal(remaining.length, MARVEL_MOVIES.length - 2);
  assert.equal(remaining.some((m) => m.id === 'iron-man'), false);
});

test('groupMoviesByPhase returns all 6 non-empty phases for full dataset', () => {
  const groups = groupMoviesByPhase(MARVEL_MOVIES, PHASE_INFO);
  assert.equal(groups.length, 6);
  assert.equal(groups[0].movies.length, 6);
  assert.equal(groups[1].movies.length, 6);
  assert.equal(groups[2].movies.length, 11);
  assert.equal(groups[3].movies.length, 7);
  assert.equal(groups[4].movies.length, 6);
  assert.equal(groups[5].movies.length, 3);
});

test('computeArchiveStats computes runtime totals and completion percentage', () => {
  const stats = computeArchiveStats(MARVEL_MOVIES, new Set(['iron-man', 'avengers-endgame']));
  assert.equal(stats.totalFilms, 39);
  assert.equal(stats.totalPhases, 6);
  assert.equal(stats.totalSagas, 2);
  assert.equal(stats.watchedCount, 2);
  assert.equal(stats.watchedRuntimeMinutes, 126 + 181);
  assert.equal(stats.completionPercent, Math.round((2 / 39) * 100));
});

test('formatRuntime and formatReleaseDate produce clean readable strings', () => {
  assert.equal(formatRuntime(126), '2h 6m');
  assert.equal(formatRuntime(120), '2h');
  assert.equal(formatRuntime(45), '45m');
  assert.equal(formatReleaseDate('2008-05-02'), 'May 2, 2008');
});

test('buildCharacterIndex and getAdjacentMovies return valid records', () => {
  const chars = buildCharacterIndex(MARVEL_MOVIES, FEATURED_HEROES);
  const ironMan = chars.find((c) => c.name === 'Iron Man');
  assert.ok(ironMan);
  assert.equal(ironMan.debutYear, 2008);
  assert.ok(ironMan.filmCount >= 8);

  const ordered = sortMovies(MARVEL_MOVIES, 'release');
  const adj = getAdjacentMovies(ordered, 'iron-man');
  assert.equal(adj.prev, null);
  assert.equal(adj.next?.id, 'incredible-hulk');
});

test('every movie has a valid https trailerUrl and unique id', () => {
  const ids = new Set<string>();
  for (const movie of MARVEL_MOVIES) {
    assert.equal(ids.has(movie.id), false, `Duplicate movie id: ${movie.id}`);
    ids.add(movie.id);
    assert.ok(
      movie.trailerUrl.startsWith('https://www.youtube.com/'),
      `Invalid trailer URL for ${movie.title}`,
    );
  }
});
