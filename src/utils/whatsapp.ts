import { siteConfig } from '../data/site';
import type { Game } from '../data/games';

/** Monta um link wa.me com texto pré-preenchido. */
export function waLink(text: string): string {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Link padrão usado pelo botão flutuante. */
export const defaultWaLink = waLink('Olá! Tenho interesse em gold e itens de MMORPG. Pode me ajudar?');

/** Cada jogo ganha uma mensagem própria, já codificada na URL. */
export function gameWaLink(game: Game): string {
  return waLink(
    `Olá, tenho interesse em gold e itens de ${game.name}! Pode me enviar os valores e a disponibilidade?`,
  );
}
