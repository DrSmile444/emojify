/**
 * Apple emoji CDN utilities.
 *
 * Apple emoji images for Emojipedia are hosted at:
 *   https://em-content.zobj.net/source/apple/{version}/{filename}.png
 *
 * Where:
 *   - `version` is the current Apple set version (e.g. "419" for iOS 18.4)
 *   - `filename` is `{name}_{codepoints}.png`
 *   - `name` is the emoji base name where spaces/underscores become dashes
 *   - `codepoints` is a dash-joined list of hexadecimal Unicode codepoints
 *
 * If the mapping fails for any reason, a fallback `unknown.png` is returned.
 *
 * NOTE: When Apple updates their emoji set, the `APPLE_VERSION` constant
 * may need to be updated to point at the correct CDN folder.
 */

const APPLE_VERSION = '419';
const CDN_BASE = 'https://em-content.zobj.net/source/apple';

/**
 * Convert an emoji string to an array of lowercase hexadecimal codepoints.
 *
 * Handles single and multi-codepoint emojis using codepoint iteration.
 */
export function emojiToCodepoints(emoji: string): string[] {
  const codepoints: string[] = [];

  for (const char of emoji) {
    const cp = char.codePointAt(0);
    if (cp == null) continue;
    codepoints.push(cp.toString(16));
  }

  return codepoints;
}

/**
 * Given an emoji and its base name (snake_case or words), build an Apple
 * emoji image URL compatible with Emojipedia's CDN.
 *
 * @param emoji - The raw emoji character(s), e.g. "😀"
 * @param baseName - Canonical name, e.g. "grinning_face"
 */
export function getEmojiImageUrl(emoji: string, baseName: string): string {
  try {
    const cps = emojiToCodepoints(emoji);
    if (!cps.length) {
      throw new Error('No codepoints');
    }

    const normalizedName = baseName
      .trim()
      .toLowerCase()
      .replace(/[_\s]+/g, '-');

    const filename = `${normalizedName}_${cps.join('-')}.png`;
    return `${CDN_BASE}/${APPLE_VERSION}/${filename}`;
  } catch {
    return `${CDN_BASE}/${APPLE_VERSION}/unknown.png`;
  }
}

/**
 * Format a snake_case emoji name into a human-friendly label.
 *
 * Example:
 *  "grinning_face_with_big_eyes" -> "Grinning face with big eyes"
 */
export function formatEmojiName(baseName: string): string {
  const cleaned = baseName.replace(/_/g, ' ');
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}
