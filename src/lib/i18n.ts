import { translate as tl, type Lang } from './tr';

export type { Lang };
export const translate = tl;
export type TFn = (key: string, lang?: Lang) => string;
