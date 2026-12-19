import { ArrowRight } from 'lucide-react';
import { MarvelMovie, WatchGuide } from '../types/marvel';
import { formatRuntime } from '../utils/timeline';

interface WatchGuidesSectionProps {
  guides: WatchGuide[];
  allMovies: MarvelMovie[];
  activeGuideId: string | null;
  onApplyGuide: (guideId: string) => void;
}

export function WatchGuidesSection({
  guides,
  allMovies,
  activeGuideId,
  onApplyGuide,
}: WatchGuidesSectionProps) {
  const movieMap = new Map(allMovies.map((m) => [m.id, m]));

  return (
    <section
      id="watch-guide"
      className="scroll-mt-16 border-t border-zinc-800/80 bg-[#09090B]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-zinc-800">
          <div>
            <p className="text-xs font-mono text-zinc-400">Curated Paths</p>
            <h2 className="mt-1 font-display text-4xl sm:text-5xl font-bold text-zinc-50 leading-none">
              Watch Guides
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Short on time for all 39 films? Apply a curated sequence to jump straight into the
            storyline you want to revisit.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {guides.map((guide) => {
            const totalMinutes = guide.movieIds.reduce(
              (sum, id) => sum + (movieMap.get(id)?.runtimeMinutes ?? 0),
              0,
            );
            const isActive = activeGuideId === guide.id;

            return (
              <article
                key={guide.id}
                className={`flex flex-col justify-between rounded-lg border p-6 transition-colors ${
                  isActive
                    ? 'border-[#D9232E] bg-[#141012]'
                    : 'border-zinc-800/90 bg-[#111114] hover:border-zinc-600'
                }`}
              >
                <div>
                  <p className="text-xs font-mono text-zinc-400 tabular-nums">
                    {guide.movieIds.length} films
                    <span aria-hidden="true" className="mx-2 text-zinc-600">
                      ·
                    </span>
                    {formatRuntime(totalMinutes)}
                    <span aria-hidden="true" className="mx-2 text-zinc-600">
                      ·
                    </span>
                    {guide.idealFor}
                  </p>

                  <h3 className="mt-2 font-display text-3xl font-bold text-zinc-50">
                    {guide.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {guide.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-4">
                  <span className="text-xs text-zinc-500">{guide.subtitle}</span>
                  <button
                    type="button"
                    onClick={() => onApplyGuide(guide.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-zinc-100 text-zinc-950'
                        : 'bg-[#D9232E] hover:bg-[#EF303C] text-white'
                    }`}
                  >
                    {isActive ? 'Viewing Guide' : 'Apply Guide'}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
