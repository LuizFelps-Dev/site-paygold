import { siteConfig } from '../data/site';

/** @ do Instagram (sem @), normalizado a partir do .env. */
export const instagramHandle = siteConfig.instagram;

/** Link do perfil — vazio quando não configurado. */
export const instagramUrl = instagramHandle ? `https://instagram.com/${instagramHandle}` : '';

/** O ícone só é renderizado quando existe um perfil configurado. */
export const hasInstagram = instagramHandle.length > 0;
