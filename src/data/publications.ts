import rawPublications from './publications.json';
import { researchAreas } from './research';

export type PublicationType = 'article' | 'preprint' | 'chapter';
export type PublicationField =
  | 'spin-computing'
  | 'antiferromagnetic-spintronics'
  | 'magnonics'
  | 'spin-caloritronics'
  | 'spin-cavitronics'
  | 'spin-dynamics'
  | 'spin-mechanics'
  | 'spin-transport';

export interface Publication {
  type: PublicationType;
  field: PublicationField;
  year: number;
  authors: string;
  title: string;
  venue: string;
  details: string;
  url: string;
}

export const publications = rawPublications as Publication[];

export const publicationCounts = {
  all: publications.length,
  article: publications.filter((p) => p.type === 'article').length,
  preprint: publications.filter((p) => p.type === 'preprint').length,
  chapter: publications.filter((p) => p.type === 'chapter').length,
  years: new Set(publications.map((p) => p.year)).size,
  since: Math.min(...publications.map((p) => p.year)),
};

const selectedTitles = [
  'Alternating spintronics: Capacitive behavior of spin valves and resonator applications',
  'Wave computing based on dynamical networks: Applications in optimization problems',
  'A self-learning magnetic Hopfield neural network with intrinsic gradient descent adaption',
  'Mechanism for broadened linewidth in antiferromagnetic resonance',
];

export const selectedPublications = selectedTitles
  .map((title) => publications.find((p) => p.title === title))
  .filter((p): p is Publication => Boolean(p));

export function findPapers(titles: string[]): Publication[] {
  return titles
    .map((title) => publications.find((p) => p.title === title))
    .filter((p): p is Publication => Boolean(p));
}

export function publicationYearGroups(items: Publication[] = publications) {
  const map = new Map<number, Publication[]>();
  for (const p of items) {
    if (!map.has(p.year)) map.set(p.year, []);
    map.get(p.year)!.push(p);
  }
  return [...map.entries()].sort((a, b) => b[0] - a[0]);
}

export function publicationFieldGroups(items: Publication[] = publications) {
  return researchAreas
    .map((area) => ({
      id: area.id,
      title: area.title,
      items: items.filter((p) => p.field === area.id),
    }))
    .filter((group) => group.items.length > 0);
}
