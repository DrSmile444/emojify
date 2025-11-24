import type { FC, MouseEvent } from 'react';
import type { EmojiSearchResult } from '../lib/emojiSearch';
import { formatEmojiName, getEmojiImageUrl } from '../lib/emojiImage';

interface EmojiCardProps {
  emoji: EmojiSearchResult;
  onCopySuccess?: (message: string) => void;
  onCopyError?: (message: string) => void;
  onCopyEmojiChar: (emoji: string) => Promise<void>;
  onCopyEmojiImage: (emoji: EmojiSearchResult) => Promise<void>;
}

const EmojiCard: FC<EmojiCardProps> = ({
  emoji,
  onCopyError,
  onCopySuccess,
  onCopyEmojiChar,
  onCopyEmojiImage,
}) => {
  const baseName = emoji.name;
  const imageUrl = getEmojiImageUrl(emoji.emoji, baseName);
  const label = formatEmojiName(baseName);

  const handleCardClick = async () => {
    try {
      await onCopyEmojiImage(emoji);
      onCopySuccess?.(`Image copied: ${label}`);
    } catch (error) {
      console.error(error);
      onCopyError?.('Unable to copy emoji image');
    }
  };

  const handleCopyCharClick = async (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    try {
      await onCopyEmojiChar(emoji.emoji);
      onCopySuccess?.(`Emoji copied: ${emoji.emoji}`);
    } catch (error) {
      console.error(error);
      onCopyError?.('Unable to copy emoji to clipboard');
    }
  };

  const handleCopyImageClick = async (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    try {
      await onCopyEmojiImage(emoji);
      onCopySuccess?.(`Image copied: ${label}`);
    } catch (error) {
      console.error(error);
      onCopyError?.('Unable to copy emoji image');
    }
  };

  const handleOpenEmojipedia = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    const searchQuery = label.toLowerCase();
    const url = `https://emojipedia.org/en/search?q=${encodeURIComponent(searchQuery)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      type="button"
      onClick={handleCardClick}
      className="group relative flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2 hover:border-cyan-400/70 hover:bg-slate-900/90 transition-colors text-left w-full"
    >
      <div className="relative h-10 w-10 flex-shrink-0 rounded-lg bg-slate-950/70 flex items-center justify-center overflow-hidden border border-slate-800 group-hover:border-cyan-400/60">
        <img
          src={imageUrl}
          alt={label}
          loading="lazy"
          className="h-7 w-7 select-none"
          draggable={false}
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-lg" aria-hidden="true">
            {emoji.emoji}
          </span>
          <span className="truncate text-sm font-medium text-slate-50">{label}</span>
        </div>
        <div className="mt-0.5 flex flex-wrap gap-1">
          {emoji.keywords.slice(0, 4).map((kw) => (
            <span
              key={kw}
              className="text-[10px] uppercase tracking-wide rounded-full bg-slate-800/80 px-2 py-0.5 text-cyan-200/80"
            >
              {kw.replace(/_/g, ' ')}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute inset-y-1 right-2 hidden items-center gap-1.5 group-hover:flex">
        <button
          type="button"
          title="Copy emoji"
          onClick={handleCopyCharClick}
          className="rounded-full bg-slate-900/80 px-2 py-1 text-xs text-cyan-200 border border-cyan-500/60 hover:bg-cyan-500 hover:text-slate-950 transition"
        >
          😀
        </button>
        <button
          type="button"
          title="Copy image"
          onClick={handleCopyImageClick}
          className="rounded-full bg-slate-900/80 px-2 py-1 text-xs text-cyan-200 border border-cyan-500/60 hover:bg-cyan-500 hover:text-slate-950 transition"
        >
          🖼
        </button>
        <button
          type="button"
          title="Open in Emojipedia"
          onClick={handleOpenEmojipedia}
          className="rounded-full bg-slate-900/80 px-2 py-1 text-xs text-cyan-200 border border-cyan-500/60 hover:bg-cyan-500 hover:text-slate-950 transition"
        >
          🔗
        </button>
      </div>
    </button>
  );
};

export default EmojiCard;
