import MiniSearch from 'minisearch';
import emojilib from 'emojilib';

export type MatchType = 'full' | 'prefix' | 'suffix' | 'partial' | 'none';

export interface EmojiDoc {
  id: string;
  emoji: string;
  name: string;
  keywords: string[];
  searchableText: string;
}

export interface EmojiSearchResult {
  id: string;
  emoji: string;
  name: string;
  keywords: string[];
  matchType: MatchType;
}

const rawDocs: EmojiDoc[] = Object.entries(emojilib).map(([emoji, tags]) => {
  const [firstTag, ...restTags] = tags;
  const name = firstTag ?? emoji;
  const keywords = [name, ...restTags];
  return {
    id: emoji,
    emoji,
    name,
    keywords,
    searchableText: keywords.join(' '),
  };
});

const miniSearch = new MiniSearch<EmojiDoc>({
  fields: ['name', 'keywords', 'searchableText'],
  storeFields: ['emoji', 'name', 'keywords'],
  idField: 'id',
});

miniSearch.addAll(rawDocs);

const docsById = new Map(rawDocs.map((doc) => [doc.id, doc]));

const matchPriority: Record<Exclude<MatchType, 'none'>, number> = {
  full: 4,
  prefix: 3,
  suffix: 2,
  partial: 1,
};

function normalizeQuery(query: string): string {
  return query.trim().toLowerCase().replace(/\s+/g, '_');
}

function detectMatchType(queryNorm: string, doc: EmojiDoc): MatchType {
  if (!queryNorm) return 'none';

  const candidates = [doc.name, ...doc.keywords].map((k) =>
    k.toLowerCase().replace(/\s+/g, '_'),
  );

  let best: MatchType = 'none';

  for (const c of candidates) {
    if (c === queryNorm) return 'full';
    if (c.startsWith(queryNorm)) {
      best = best === 'none' || matchPriority[best] < matchPriority.prefix ? 'prefix' : best;
    } else if (c.endsWith(queryNorm)) {
      best = best === 'none' || matchPriority[best] < matchPriority.suffix ? 'suffix' : best;
    } else if (c.includes(queryNorm)) {
      best =
        best === 'none' || matchPriority[best] < matchPriority.partial ? 'partial' : best;
    }
  }

  return best;
}

/**
 * Get all emoji docs (unsorted).
 */
export function getAllEmojis(): EmojiSearchResult[] {
  return rawDocs.map((doc) => ({
    id: doc.id,
    emoji: doc.emoji,
    name: doc.name,
    keywords: doc.keywords,
    matchType: 'none',
  }));
}

/**
 * Search emojis with Minisearch and custom match priority:
 * full > prefix > suffix > partial
 */
export function searchEmojis(query: string, limit = 100): EmojiSearchResult[] {
  const normalized = normalizeQuery(query);
  if (!normalized) {
    return getAllEmojis();
  }

  const rawResults = miniSearch.search(query, {
    prefix: true,
    fuzzy: 0.2,
    boost: { name: 2, keywords: 1 },
  });

  const enriched: EmojiSearchResult[] = [];

  for (const result of rawResults) {
    const doc = docsById.get(result.id);
    if (!doc) continue;

    const matchType = detectMatchType(normalized, doc);
    if (matchType === 'none') continue;

    enriched.push({
      id: doc.id,
      emoji: doc.emoji,
      name: doc.name,
      keywords: doc.keywords,
      matchType,
    });
  }

  enriched.sort((a, b) => {
    const aScore = matchPriority[a.matchType] ?? 0;
    const bScore = matchPriority[b.matchType] ?? 0;
    if (aScore !== bScore) return bScore - aScore;
    return a.name.localeCompare(b.name);
  });

  return enriched.slice(0, limit);
}
