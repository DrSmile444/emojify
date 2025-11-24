import { useEffect, useRef, useState } from 'react';
import SearchBar from './components/SearchBar';
import EmojiList from './components/EmojiList';
import Toast from './components/Toast';
import { useEmojiSearch } from './hooks/useEmojiSearch';

function App() {
  const { query, setQuery, emojis, totalCount } = useEmojiSearch();
  const scrollParentRef = useRef<HTMLDivElement | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;

    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleCopySuccess = (message: string) => {
    setToastMessage(message);
  };

  const handleCopyError = (message: string) => {
    setToastMessage(message);
  };

  const showingCount = emojis.length;
  const hasQuery = query.trim().length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 text-slate-50">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-6">
        <header className="mb-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-cyan-300">
                Emojify
              </h1>
              <p className="mt-1 text-sm text-slate-300">
                Search, preview, and copy Apple-style emojis by name or tags. Hover for actions,
                click to copy image.
              </p>
            </div>
            <span className="rounded-full border border-cyan-500/40 bg-slate-900/70 px-3 py-1 text-xs font-medium text-cyan-100">
              Dark · Aqua theme
            </span>
          </div>
        </header>

        <SearchBar query={query} onChange={setQuery} />

        <div className="mb-2 flex items-center justify-between text-xs text-slate-300">
          <span>
            Showing{' '}
            <span className="font-semibold text-cyan-300">{showingCount}</span>{' '}
            {hasQuery ? 'matches' : 'emojis'} of{' '}
            <span className="font-semibold text-cyan-300">{totalCount}</span>
          </span>
          <span className="hidden sm:inline">
            Tip: hover an emoji for quick actions · click card to copy image.
          </span>
        </div>

        <main className="flex-1">
          <EmojiList
            emojis={emojis}
            parentRef={scrollParentRef}
            onCopySuccess={handleCopySuccess}
            onCopyError={handleCopyError}
          />
        </main>
      </div>

      {toastMessage && <Toast message={toastMessage} />}
    </div>
  );
}

export default App;
