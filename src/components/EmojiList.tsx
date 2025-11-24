import type { FC, RefObject } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import type { EmojiSearchResult } from '../lib/emojiSearch';
import EmojiCard from './EmojiCard';
import { copyImageUrlToClipboard, copyTextToClipboard } from '../lib/clipboard';
import { getEmojiImageUrl } from '../lib/emojiImage';

interface EmojiListProps {
  emojis: EmojiSearchResult[];
  parentRef: RefObject<HTMLDivElement>;
  onCopySuccess?: (message: string) => void;
  onCopyError?: (message: string) => void;
}

const ROW_HEIGHT_PX = 72;

const EmojiList: FC<EmojiListProps> = ({
  emojis,
  parentRef,
  onCopyError,
  onCopySuccess,
}) => {
  const rowVirtualizer = useVirtualizer({
    count: emojis.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_HEIGHT_PX,
    overscan: 10,
  });

  const handleCopyEmojiChar = async (emojiChar: string) => {
    await copyTextToClipboard(emojiChar);
  };

  const handleCopyEmojiImage = async (emoji: EmojiSearchResult) => {
    const url = getEmojiImageUrl(emoji.emoji, emoji.name);
    await copyImageUrlToClipboard(url);
  };

  return (
    <div
      className="emoji-scrollbar h-full overflow-auto rounded-2xl border border-slate-800 bg-slate-950/60"
      ref={parentRef}
    >
      <div
        style={{
          height: `${rowVirtualizer.getTotalSize()}px`,
          position: 'relative',
        }}
      >
        {rowVirtualizer.getVirtualItems().map((virtualRow) => {
          const emoji = emojis[virtualRow.index];
          return (
            <div
              key={virtualRow.key}
              className="absolute left-0 right-0 px-3 py-1.5"
              style={{
                transform: `translateY(${virtualRow.start}px)`,
              }}
            >
              <EmojiCard
                emoji={emoji}
                onCopyError={onCopyError}
                onCopySuccess={onCopySuccess}
                onCopyEmojiChar={handleCopyEmojiChar}
                onCopyEmojiImage={handleCopyEmojiImage}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EmojiList;
