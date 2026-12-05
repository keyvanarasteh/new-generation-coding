import type { Locale } from '..';

type Example = readonly [label: string, outcome: string];
export type GuideText = readonly [
  title: string,
  concept: string,
  scenario: string,
  prompt: string,
  examples: readonly Example[],
  explanation: string,
];

type Classification = readonly ('input' | 'output')[];

type Mode =
  | { mode: 'compare' | 'trace' | 'order' }
  | { mode: 'classify'; answers: Classification };

export interface Snippet {
  label: string | Record<Locale, string>;
  source: string;
}

export type Guide = Mode & {
  text: Record<Locale, GuideText>;
  snippets?: readonly Snippet[];
  visual?: 'room-capacity' | 'state-trace';
  capacityBounds?: readonly [minimum: number, maximum: number];
  classificationLabels?: Record<Locale, readonly [string, string]>;
};

export const guide = (
  activity: Exclude<Guide['mode'], 'classify'> | Classification,
  en: GuideText,
  tr: GuideText,
  fa: GuideText,
  snippets?: readonly Snippet[],
): Guide => {
  const text = { en, tr, fa };
  if (en[4].length < 2 || tr[4].length !== en[4].length || fa[4].length !== en[4].length) {
    throw new Error(`Activity examples must match across languages: ${en[0]}`);
  }
  if (typeof activity === 'string') return { mode: activity, text, snippets };
  if (en[4].length !== activity.length) throw new Error(`Classification needs an answer for each card: ${en[0]}`);
  return { mode: 'classify', text, answers: activity };
};
