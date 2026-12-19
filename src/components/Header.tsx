import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigateTimeline: () => void;
  onNavigatePhases: () => void;
  onNavigateCharacters: () => void;
  onNavigateGuides: () => void;
  onOpenAnalyst: () => void;
}

export function Header({
  onNavigateTimeline,
  onNavigatePhases,
  onNavigateCharacters,
  onNavigateGuides,
  onOpenAnalyst,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (fn: () => void) => {
    setMobileMenuOpen(false);
    fn();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/90 bg-[#09090B]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-tight text-zinc-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9232E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
        >
          Marvel Chronicle
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400"
        >
          <button
            type="button"
            onClick={onNavigateTimeline}
            className="hover:text-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-zinc-100"
          >
            Timeline
          </button>
          <button
            type="button"
            onClick={onNavigatePhases}
            className="hover:text-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-zinc-100"
          >
            Phases
          </button>
          <button
            type="button"
            onClick={onNavigateCharacters}
            className="hover:text-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-zinc-100"
          >
            Characters
          </button>
          <button
            type="button"
            onClick={onNavigateGuides}
            className="hover:text-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:text-zinc-100"
          >
            Watch Guide
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAnalyst}
            className="px-4 py-2 text-xs font-semibold tracking-wide text-white bg-[#D9232E] hover:bg-[#EF303C] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9232E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
          >
            Ask Analyst
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-800 text-zinc-200 hover:bg-zinc-900 cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-zinc-800 bg-[#0D0D10] px-4 py-3"
        >
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNav(onNavigateTimeline)}
              className="w-full py-2.5 px-2 text-left text-sm font-medium text-zinc-200 hover:bg-zinc-900 rounded cursor-pointer"
            >
              Timeline
            </button>
            <button
              type="button"
              onClick={() => handleNav(onNavigatePhases)}
              className="w-full py-2.5 px-2 text-left text-sm font-medium text-zinc-200 hover:bg-zinc-900 rounded cursor-pointer"
            >
              Phases
            </button>
            <button
              type="button"
              onClick={() => handleNav(onNavigateCharacters)}
              className="w-full py-2.5 px-2 text-left text-sm font-medium text-zinc-200 hover:bg-zinc-900 rounded cursor-pointer"
            >
              Characters
            </button>
            <button
              type="button"
              onClick={() => handleNav(onNavigateGuides)}
              className="w-full py-2.5 px-2 text-left text-sm font-medium text-zinc-200 hover:bg-zinc-900 rounded cursor-pointer"
            >
              Watch Guide
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
