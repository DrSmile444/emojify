import { useMemo, useState } from 'react';
import { EmojiSearchResult, getAllEmojis, searchEmojis } from '../lib/emojiSearch';

export function useEmojiSearch() {
  const [query, setQuery] = useState('');

  const emojis: EmojiSearchResult[] = useMemo(() => {
    if (!query.trim()) {
      return getAllEmojis();
    }
    return searchEmojis(query, 100);
  }, [query]);

  const totalCount = useMemo(() => getAllEmojis().length, []);

  return {
    query,
    setQuery,
    emojis,
    totalCount,
  };
}
