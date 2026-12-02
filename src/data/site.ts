/**
 * Configuração central do site.
 * Para trocar o WhatsApp, edite apenas `PUBLIC_WHATSAPP` no arquivo .env
 * Para o Instagram, edite `PUBLIC_INSTAGRAM` no .env (somente o @, sem link).
 * Deixe `PUBLIC_INSTAGRAM` vazio para esconder o ícone do site.
 */
const instagram = String(import.meta.env.PUBLIC_INSTAGRAM ?? '')
  .trim()
  .replace(/^@+/, '');

export const siteConfig = {
  brand: 'PayGold',
  whatsapp: import.meta.env.PUBLIC_WHATSAPP ?? '5533998036068',
  instagram,
  description:
    'Gold e itens para os MMORPGs que você ama: Priston Tale, Cabal, Tibia, WoW, Lineage 2, Metin 2, Ragnarok, Mu Online, Flyff, Perfect World, Aion, Black Desert, Lost Ark, New World e Albion Online. Compre pelo WhatsApp com atendimento rápido.',
} as const;
