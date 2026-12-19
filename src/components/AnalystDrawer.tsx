import { FormEvent, useEffect, useState } from 'react';
import { ChevronDown, ChevronRight, Loader2, Send, X } from 'lucide-react';
import { AnalystResponse } from '../types/marvel';

interface AnalystDrawerProps {
  open: boolean;
  initialPrompt: string;
  onClose: () => void;
}

const STARTER_PROMPTS = [
  'Why is Captain Marvel placed before Iron Man chronologically but released right before Endgame?',
  'Explain how Endgame time travel rules fit with Doctor Strange and Loki.',
  'Build a tight 6-movie weekend rewatch focused on Spider-Man and Doctor Strange.',
  'Which post-credits scenes are essential to understand before Avengers: Doomsday?',
];

function renderFormattedText(text: string) {
  const lines = text.split('\n');
  const blocks: Array<{ type: 'p' | 'li' | 'h'; content: string }> = [];

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('### ') || line.startsWith('## ')) {
      blocks.push({ type: 'h', content: line.replace(/^#{2,3}\s+/, '') });
    } else if (/^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
      blocks.push({
        type: 'li',
        content: line.replace(/^([-*]|\d+\.)\s+/, '').replace(/\*\*(.*?)\*\*/g, '$1'),
      });
    } else {
      blocks.push({ type: 'p', content: line.replace(/\*\*(.*?)\*\*/g, '$1') });
    }
  }

  return (
    <div className="space-y-3 text-sm leading-relaxed text-zinc-200">
      {blocks.map((block, idx) => {
        if (block.type === 'h') {
          return (
            <h4 key={idx} className="pt-2 font-display text-xl font-bold text-white">
              {block.content}
            </h4>
          );
        }
        if (block.type === 'li') {
          return (
            <p key={idx} className="pl-4 relative text-zinc-300">
              <span aria-hidden="true" className="absolute left-0 top-0 text-zinc-500">
                –
              </span>
              {block.content}
            </p>
          );
        }
        return (
          <p key={idx} className="text-zinc-300">
            {block.content}
          </p>
        );
      })}
    </div>
  );
}

export function AnalystDrawer({ open, initialPrompt, onClose }: AnalystDrawerProps) {
  const [question, setQuestion] = useState(initialPrompt);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalystResponse | null>(null);
  const [showThoughts, setShowThoughts] = useState(false);

  useEffect(() => {
    if (initialPrompt) {
      setQuestion(initialPrompt);
    }
  }, [initialPrompt]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const submitQuestion = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed) {
      setError('Enter a timeline question before asking.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed }),
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          typeof payload.error === 'string' && payload.error.length > 0
            ? payload.error
            : `Request failed with status ${response.status}.`,
        );
      }

      setResult({
        answer: typeof payload.answer === 'string' ? payload.answer : '',
        model: typeof payload.model === 'string' ? payload.model : 'gemini-helium',
        thoughts: Array.isArray(payload.thoughts)
          ? payload.thoughts.filter((t: unknown): t is string => typeof t === 'string')
          : [],
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to reach the Timeline Analyst right now.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void submitQuestion(question);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="analyst-drawer-title"
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-zinc-800 bg-[#0E0E11] text-zinc-100 shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-zinc-800 px-5 py-4">
          <div>
            <h2
              id="analyst-drawer-title"
              className="font-display text-2xl font-bold text-white leading-none"
            >
              Timeline Analyst
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              Deep reasoning across continuity, watch orders, and post-credits links
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close timeline analyst"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-3">
            <label htmlFor="analyst-input" className="block text-xs font-mono text-zinc-400">
              Ask a continuity or watch-order question
            </label>
            <textarea
              id="analyst-input"
              rows={3}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g., How do Black Widow and Captain Marvel fit into a first-time watch?"
              className="w-full rounded-md border border-zinc-800 bg-[#141418] p-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#D9232E] focus:outline-none focus:ring-1 focus:ring-[#D9232E] resize-none"
            />
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-mono text-zinc-500">
                High-thinking reasoning mode
              </span>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#D9232E] hover:bg-[#EF303C] disabled:opacity-60 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    Analyzing…
                  </>
                ) : (
                  <>
                    Analyze Timeline
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>

          {!result && !loading && (
            <div className="space-y-2 pt-2 border-t border-zinc-800/80">
              <p className="text-xs font-mono text-zinc-500">Suggested questions</p>
              <div className="flex flex-col gap-2">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => {
                      setQuestion(prompt);
                      void submitQuestion(prompt);
                    }}
                    className="text-left rounded-md border border-zinc-800/90 bg-[#141418] px-3.5 py-2.5 text-xs text-zinc-300 hover:border-zinc-600 hover:text-white transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {loading && (
            <div className="rounded-md border border-zinc-800 bg-[#141418] p-4 flex items-center gap-3 text-sm text-zinc-300">
              <Loader2 className="h-4 w-4 animate-spin text-[#D9232E] shrink-0" />
              <span>Working through timeline continuity and cross-film connections…</span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-md border border-red-900/80 bg-red-950/30 p-4 text-sm text-red-200"
            >
              <p className="font-semibold text-red-100">Could not complete analysis</p>
              <p className="mt-1 text-xs leading-relaxed text-red-200/90">{error}</p>
            </div>
          )}

          {result && (
            <div className="space-y-4 pt-4 border-t border-zinc-800">
              {result.thoughts.length > 0 && (
                <div className="rounded-md border border-zinc-800 bg-[#141418]">
                  <button
                    type="button"
                    aria-expanded={showThoughts}
                    onClick={() => setShowThoughts((prev) => !prev)}
                    className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-medium text-zinc-300 hover:text-white cursor-pointer"
                  >
                    <span>Reasoning notes ({result.thoughts.length})</span>
                    {showThoughts ? (
                      <ChevronDown className="h-4 w-4 text-zinc-500" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-zinc-500" />
                    )}
                  </button>
                  {showThoughts && (
                    <div className="border-t border-zinc-800 px-3.5 py-3 space-y-2 text-xs text-zinc-400 leading-relaxed">
                      {result.thoughts.map((thought, idx) => (
                        <p key={idx}>{thought}</p>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div>
                <p className="text-[11px] font-mono text-zinc-500 mb-3">
                  Analyst response
                </p>
                {renderFormattedText(result.answer)}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
