import { RESULTS, type ResultId } from '@/data/results';

export type CatGifSource = number;

export const CAT_GIFS: readonly CatGifSource[] = [
  require('../../assets/gifs/cat-1.gif'),
  require('../../assets/gifs/cat-2.gif'),
  require('../../assets/gifs/cat-3.gif'),
  require('../../assets/gifs/cat-4.gif'),
  require('../../assets/gifs/cat-5.gif'),
  require('../../assets/gifs/cat-6.gif'),
  require('../../assets/gifs/cat-7.gif'),
  require('../../assets/gifs/cat-8.gif'),
  require('../../assets/gifs/cat-9.gif'),
  require('../../assets/gifs/cat-10.gif'),
];

const GIF_BY_RESULT = Object.fromEntries(
  RESULTS.map((result, index) => [result.id, CAT_GIFS[index % CAT_GIFS.length]]),
) as Record<ResultId, CatGifSource>;

export function getGifForResult(id: ResultId): CatGifSource {
  return GIF_BY_RESULT[id];
}
