import { FranchiseMotif, MarvelMovie } from '../types/marvel';

interface MoviePosterArtProps {
  movie: MarvelMovie;
  indexLabel?: string;
  compact?: boolean;
}

function MotifGlyph({ motif, color }: { motif: FranchiseMotif; color: string }) {
  const stroke = color;
  switch (motif) {
    case 'arc':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="24" stroke={stroke} strokeWidth="2.5" opacity="0.85" />
          <circle cx="32" cy="32" r="14" stroke={stroke} strokeWidth="1.5" opacity="0.55" />
          <polygon points="32,48 18,22 46,22" stroke={stroke} strokeWidth="2.5" fill="none" />
          <circle cx="32" cy="31" r="4" fill={stroke} opacity="0.9" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="25" stroke={stroke} strokeWidth="3" />
          <circle cx="32" cy="32" r="18" stroke={stroke} strokeWidth="2" opacity="0.7" />
          <circle cx="32" cy="32" r="11" stroke={stroke} strokeWidth="1.5" opacity="0.55" />
          <polygon
            points="32,22 34.8,29.2 42.5,29.2 36.2,33.7 38.6,41 32,36.5 25.4,41 27.8,33.7 21.5,29.2 29.2,29.2"
            stroke={stroke}
            strokeWidth="1.6"
          />
        </svg>
      );
    case 'hammer':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <rect x="15" y="14" width="34" height="19" rx="3" stroke={stroke} strokeWidth="2.5" />
          <line x1="21" y1="14" x2="21" y2="33" stroke={stroke} strokeWidth="1.2" opacity="0.5" />
          <line x1="43" y1="14" x2="43" y2="33" stroke={stroke} strokeWidth="1.2" opacity="0.5" />
          <rect x="29" y="33" width="6" height="22" rx="2" stroke={stroke} strokeWidth="2.2" />
        </svg>
      );
    case 'gamma':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="22" stroke={stroke} strokeWidth="2" opacity="0.65" />
          <path d="M22 20 L32 34 L42 20" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 34 L32 48" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'avengers':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="24" stroke={stroke} strokeWidth="2.2" opacity="0.8" />
          <path d="M22 46 L34 15 L39 46" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 36 L44 36" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M39 32 L45 36 L39 40" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'cosmic':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(-24 32 32)" stroke={stroke} strokeWidth="2" />
          <circle cx="32" cy="32" r="10" stroke={stroke} strokeWidth="2.4" />
          <circle cx="48" cy="18" r="2.5" fill={stroke} />
          <circle cx="16" cy="46" r="2" fill={stroke} opacity="0.8" />
        </svg>
      );
    case 'ants':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="25" stroke={stroke} strokeWidth="1.5" opacity="0.4" />
          <circle cx="32" cy="32" r="17" stroke={stroke} strokeWidth="2" opacity="0.65" />
          <circle cx="32" cy="32" r="9" stroke={stroke} strokeWidth="2.5" opacity="0.9" />
          <circle cx="32" cy="32" r="3" fill={stroke} />
        </svg>
      );
    case 'mystic':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="24" stroke={stroke} strokeWidth="2" opacity="0.8" />
          <rect x="17" y="17" width="30" height="30" stroke={stroke} strokeWidth="1.6" opacity="0.7" />
          <rect x="17" y="17" width="30" height="30" transform="rotate(45 32 32)" stroke={stroke} strokeWidth="1.6" opacity="0.7" />
          <circle cx="32" cy="32" r="6" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'spider':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="24" stroke={stroke} strokeWidth="1.4" opacity="0.45" />
          <circle cx="32" cy="32" r="15" stroke={stroke} strokeWidth="1.6" opacity="0.6" />
          <line x1="32" y1="8" x2="32" y2="56" stroke={stroke} strokeWidth="1.5" opacity="0.7" />
          <line x1="8" y1="32" x2="56" y2="32" stroke={stroke} strokeWidth="1.5" opacity="0.7" />
          <line x1="15" y1="15" x2="49" y2="49" stroke={stroke} strokeWidth="1.4" opacity="0.55" />
          <line x1="49" y1="15" x2="15" y2="49" stroke={stroke} strokeWidth="1.4" opacity="0.55" />
          <ellipse cx="32" cy="33" rx="5" ry="7" fill={stroke} />
        </svg>
      );
    case 'wakanda':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <path d="M12 20 Q32 42 52 20" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M18 30 Q32 48 46 30" stroke={stroke} strokeWidth="2" opacity="0.75" strokeLinecap="round" />
          <path d="M24 39 L32 50 L40 39" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <polygon
            points="32,8 37,25 55,25 41,35 46,53 32,42 18,53 23,35 9,25 27,25"
            stroke={stroke}
            strokeWidth="2.2"
          />
          <circle cx="32" cy="32" r="5" fill={stroke} opacity="0.85" />
        </svg>
      );
    case 'widow':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <polygon points="20,14 44,14 32,32" stroke={stroke} strokeWidth="2.5" />
          <polygon points="20,50 44,50 32,32" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'rings':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="9" stroke={stroke} strokeWidth="2.2" />
          <circle cx="40" cy="24" r="9" stroke={stroke} strokeWidth="2.2" />
          <circle cx="24" cy="40" r="9" stroke={stroke} strokeWidth="2.2" opacity="0.75" />
          <circle cx="40" cy="40" r="9" stroke={stroke} strokeWidth="2.2" opacity="0.75" />
          <circle cx="32" cy="32" r="9" stroke={stroke} strokeWidth="2.4" />
        </svg>
      );
    case 'eternal':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="24" stroke={stroke} strokeWidth="1.5" strokeDasharray="3 4" />
          <polygon points="32,12 50,42 14,42" stroke={stroke} strokeWidth="1.8" />
          <polygon points="32,52 14,22 50,22" stroke={stroke} strokeWidth="1.8" opacity="0.7" />
        </svg>
      );
    case 'mutant':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <line x1="18" y1="14" x2="28" y2="50" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
          <line x1="30" y1="11" x2="36" y2="53" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
          <line x1="42" y1="14" x2="44" y2="50" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );
    case 'four':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="24" stroke={stroke} strokeWidth="2.5" />
          <path d="M36 46 V18 L21 36 H42" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'thunder':
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" aria-hidden="true">
          <polygon points="32,10 38,26 54,32 38,38 32,54 26,38 10,32 26,26" stroke={stroke} strokeWidth="2.2" />
        </svg>
      );
  }
}

export function MoviePosterArt({ movie, indexLabel, compact = false }: MoviePosterArtProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-md border border-white/10 select-none flex flex-col justify-between ${
        compact ? 'aspect-[3/4] w-20 sm:w-24 p-2.5 shrink-0' : 'aspect-[3/4] w-full p-4'
      }`}
      style={{
        background: `radial-gradient(circle at 75% 22%, ${movie.accentHex}44 0%, ${movie.backdropHex} 52%, #0A0A0D 100%)`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '100% 18px',
        }}
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between gap-1 text-[10px] font-mono text-zinc-300/85 tabular-nums">
        <span>{indexLabel ?? `#${String(movie.releaseOrder).padStart(2, '0')}`}</span>
        <span>P{movie.phase}</span>
      </div>

      <div className="relative flex flex-1 items-center justify-center">
        <div className={compact ? 'scale-75' : 'scale-110'}>
          <MotifGlyph motif={movie.motif} color={movie.accentHex} />
        </div>
      </div>

      <div className="relative">
        <p
          className={`font-display font-bold uppercase leading-[0.95] text-zinc-100 tracking-tight ${
            compact ? 'text-[11px] line-clamp-2' : 'text-lg line-clamp-3'
          }`}
        >
          {movie.title}
        </p>
        {!compact && (
          <p className="mt-1 font-mono text-[10px] text-zinc-400 tabular-nums">
            {movie.releaseYear}
          </p>
        )}
      </div>
    </div>
  );
}
