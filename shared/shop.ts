import type { LineSource } from './types';

/**
 * The two halves of a shop, done by two people and sent to Nemlig apart:
 * what the dinners need, and everything else (the set lists, and whatever
 * was typed in by hand).
 */
export type ShopPart = 'dinners' | 'other';

export const SHOP_PARTS: ShopPart[] = ['dinners', 'other'];

/**
 * A line belongs with the dinners if any dinner or recipe asked for it. An
 * item that is also on a list stays one line, whole: Nemlig's basket takes a
 * quantity rather than adding to it, so two halves of one product sent apart
 * would not add up.
 */
export function partOf(line: { sources: Pick<LineSource, 'kind'>[] }): ShopPart {
  return line.sources.some((s) => s.kind === 'dinner' || s.kind === 'recipe') ? 'dinners' : 'other';
}
