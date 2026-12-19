import { ArrowUpRight } from 'lucide-react';
import { CharacterSpotlight } from '../types/marvel';

interface CharactersSectionProps {
  characters: CharacterSpotlight[];
  onSelectCharacter: (character: string) => void;
}

export function CharactersSection({
  characters,
  onSelectCharacter,
}: CharactersSectionProps) {
  return (
    <section
      id="characters"
      className="scroll-mt-16 border-t border-zinc-800/80 bg-[#0D0D10]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-zinc-800">
          <div>
            <p className="text-xs font-mono text-zinc-400">Character Arcs</p>
            <h2 className="mt-1 font-display text-4xl sm:text-5xl font-bold text-zinc-50 leading-none">
              Browse by Hero
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Select any character to isolate their theatrical journey across Phases One through Six.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {characters.map((char) => (
            <button
              key={char.name}
              type="button"
              onClick={() => onSelectCharacter(char.name)}
              className="group text-left flex flex-col justify-between rounded-lg border border-zinc-800/90 bg-[#111114] p-5 hover:border-zinc-500 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9232E]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-mono text-zinc-400 tabular-nums">
                    Since {char.debutYear}
                    <span aria-hidden="true" className="mx-1.5 text-zinc-600">
                      ·
                    </span>
                    {char.filmCount} {char.filmCount === 1 ? 'film' : 'films'}
                  </p>
                  <ArrowUpRight
                    className="h-4 w-4 text-zinc-500 group-hover:text-white transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold text-zinc-50 group-hover:text-white">
                  {char.name}
                </h3>
                <p className="mt-0.5 text-xs text-zinc-400">
                  {char.alias}
                  <span aria-hidden="true" className="mx-1.5 text-zinc-600">
                    ·
                  </span>
                  {char.actor}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-zinc-400">{char.tagline}</p>
              </div>

              <p className="mt-4 pt-3 border-t border-zinc-800/70 text-[11px] font-mono text-zinc-500 tabular-nums">
                Phases {char.phases.join(', ')}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
