import type { FC, ChangeEvent } from 'react';

interface SearchBarProps {
  query: string;
  onChange: (value: string) => void;
}

const SearchBar: FC<SearchBarProps> = ({ query, onChange }) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <div className="w-full max-w-3xl mx-auto mb-4">
      <label className="block text-sm font-medium text-cyan-200 mb-1" htmlFor="emoji-search">
        Search emojis by name or tag
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-cyan-400/80">
          🔍
        </span>
        <input
          id="emoji-search"
          value={query}
          onChange={handleChange}
          placeholder="Try “blue circle”, “party”, “heart”, “:D”..."
          className="w-full rounded-xl bg-slate-900/80 border border-cyan-500/50 py-2.5 pl-10 pr-3 text-sm text-slate-50 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-shadow"
        />
      </div>
    </div>
  );
};

export default SearchBar;
