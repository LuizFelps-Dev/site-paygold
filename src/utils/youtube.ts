import { siteConfig } from '../data/site';

/** Valor configurado no .env (pode ser URL completa ou @handle). */
const raw = siteConfig.youtube;

/** Link do canal — vazio quando não configurado. */
export const youtubeUrl = (() => {
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  const handle = raw.replace(/^@+/, '');
  return `https://www.youtube.com/@${handle}`;
})();

/** Nome exibido (handle) para aria-label/title. */
export const youtubeHandle = (() => {
  if (!raw) return '';
  const match = raw.match(/@([^/?#]+)/);
  if (match) return match[1];
  if (/^https?:\/\//i.test(raw)) return 'YouTube';
  return raw.replace(/^@+/, '');
})();

/** O ícone só é renderizado quando existe um canal configurado. */
export const hasYoutube = youtubeUrl.length > 0;
