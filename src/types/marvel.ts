export type SagaName = 'Infinity Saga' | 'Multiverse Saga';

export type PhaseNumber = 1 | 2 | 3 | 4 | 5 | 6;

export type TimelineMode = 'chronological' | 'release' | 'phase';

export type FranchiseMotif =
  | 'arc'
  | 'shield'
  | 'hammer'
  | 'gamma'
  | 'avengers'
  | 'cosmic'
  | 'ants'
  | 'mystic'
  | 'spider'
  | 'wakanda'
  | 'star'
  | 'widow'
  | 'rings'
  | 'eternal'
  | 'mutant'
  | 'four'
  | 'thunder';

export interface MarvelMovie {
  id: string;
  title: string;
  releaseOrder: number;
  chronologicalOrder: number;
  timelineYear: string;
  timelineEra: string;
  releaseDate: string;
  releaseYear: number;
  phase: PhaseNumber;
  saga: SagaName;
  runtimeMinutes: number;
  director: string;
  cast: string[];
  characters: string[];
  featuredHeroes: string[];
  synopsis: string;
  timelineNote: string;
  keyArtifact?: string;
  postCreditsScenes: number;
  trailerUrl: string;
  trailerIsDirect: boolean;
  motif: FranchiseMotif;
  accentHex: string;
  backdropHex: string;
  releaseStatus?: 'Released' | 'Theatrical 2026';
}

export interface PhaseInfo {
  phase: PhaseNumber;
  title: string;
  subtitle: string;
  saga: SagaName;
  span: string;
  summary: string;
  bannerImage?: string;
  bannerAlt?: string;
  accentHex: string;
}

export interface CharacterSpotlight {
  name: string;
  alias: string;
  actor: string;
  debutYear: number;
  filmCount: number;
  phases: PhaseNumber[];
  tagline: string;
  accentHex: string;
}

export interface WatchGuide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  movieIds: string[];
  idealFor: string;
  accentHex: string;
}

export interface FilterState {
  searchQuery: string;
  phase: PhaseNumber | 'all';
  character: string;
  hideWatched: boolean;
  guideId: string | null;
}

export interface ArchiveStats {
  totalFilms: number;
  totalPhases: number;
  totalSagas: number;
  totalRuntimeMinutes: number;
  watchedCount: number;
  watchedRuntimeMinutes: number;
  completionPercent: number;
}

export interface AnalystThoughtStep {
  text: string;
}

export interface AnalystResponse {
  answer: string;
  model: string;
  thoughts: string[];
}
