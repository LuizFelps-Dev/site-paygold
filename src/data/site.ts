/**
 * Configuração central do site.
 * Para trocar o WhatsApp, edite apenas `PUBLIC_WHATSAPP` no arquivo .env
 * Para o Instagram, edite `PUBLIC_INSTAGRAM` no .env (somente o @, sem link).
 * Para o YouTube, edite `PUBLIC_YOUTUBE` no .env (URL do canal ou @handle).
 * Deixe vazio para esconder o ícone correspondente no site.
 */
const instagram = String(import.meta.env.PUBLIC_INSTAGRAM ?? '')
  .trim()
  .replace(/^@+/, '');

const youtube = String(import.meta.env.PUBLIC_YOUTUBE ?? '').trim();

export const siteConfig = {
  brand: 'PayGold',
  whatsapp: import.meta.env.PUBLIC_WHATSAPP ?? '5533998036068',
  instagram,
  youtube,
  description:
    'Gold e itens para os MMORPGs que você ama: Priston Tale, Cabal, Tibia, WoW, Lineage 2, Metin 2, Ragnarok, Mu Online, Flyff, Perfect World, Aion, Black Desert, Lost Ark, New World, Albion Online e Path of Exile 2. Compre pelo WhatsApp com atendimento rápido.',
} as const;
