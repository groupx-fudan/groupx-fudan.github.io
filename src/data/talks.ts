import rawTalks from './talks.json';

export type TalkCategory = 'conference' | 'other' | 'poster';

export interface Talk {
  category: TalkCategory;
  year: number;
  title: string;
  details: string[];
  detailHtml: string[];
}

export const talks = rawTalks as Talk[];

export const talkCounts = {
  all: talks.length,
  conference: talks.filter((t) => t.category === 'conference').length,
  other: talks.filter((t) => t.category === 'other').length,
  poster: talks.filter((t) => t.category === 'poster').length,
  since: Math.min(...talks.map((t) => t.year)),
};

export function talkYearGroups(items: Talk[] = talks) {
  const map = new Map<number, Talk[]>();
  for (const talk of items) {
    if (!map.has(talk.year)) map.set(talk.year, []);
    map.get(talk.year)!.push(talk);
  }
  return [...map.entries()].sort((a, b) => b[0] - a[0]);
}
