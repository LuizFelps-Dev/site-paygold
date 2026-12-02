import { games } from './games';

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: 'Como funciona a compra de gold e itens?',
    answer:
      'É simples: escolha o jogo, envie uma mensagem pelo WhatsApp dizendo se quer gold, itens ou ambos, combine o pagamento e receba tudo no seu personagem. Todo o atendimento é feito diretamente pelo WhatsApp.',
  },
  {
    question: 'Quais jogos vocês atendem?',
    answer: `Trabalhamos com ${games.map((game) => game.name).join(', ')}. Não encontrou o seu? Chame no WhatsApp que verificamos para você.`,
  },
  {
    question: 'Quanto tempo leva a entrega?',
    answer:
      'Depende do jogo e da quantidade, mas na maioria dos casos a entrega é feita no mesmo dia. O prazo exato é confirmado no atendimento antes de você pagar.',
  },
  {
    question: 'É seguro comprar gold e itens aqui?',
    answer:
      'Sim. Você conversa com uma pessoa real pelo WhatsApp, recebe as instruções antes de qualquer pagamento e só paga após combinar todos os detalhes da entrega.',
  },
  {
    question: 'Tem quantidade mínima ou máxima?',
    answer:
      'Não trabalhamos com um mínimo fixo: meça a quantidade que precisa no formulário ou direto no WhatsApp e receba uma proposta personalizada.',
  },
  {
    question: 'Posso comprar para mais de um personagem ou conta?',
    answer:
      'Pode! Informe os dados dos personagens no atendimento e organizamos a entrega de cada um deles.',
  },
];
