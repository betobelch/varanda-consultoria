// Fonte única dos dados institucionais.
// Rodapé, página Sobre, contato e JSON-LD leem daqui: a data de fundação, o telefone
// e o endereço nunca ficam diferentes entre uma página e outra.
// EMPRESA FICTÍCIA: site demonstrativo de portfólio.

export const SITE = {
  url: 'https://varanda-consultoria.bittracos.workers.dev',
  nome: 'Varanda Consultoria Hoteleira',
  nomeCurto: 'Varanda',
  slogan: 'Consultoria para hotéis e pousadas independentes',
  resumo:
    'A Varanda Consultoria Hoteleira é uma consultoria de Florianópolis (SC) que ajuda hotéis e pousadas independentes de até 80 quartos a aumentar as reservas diretas, organizar a distribuição nas agências online e treinar equipes.',
  fundacao: '2014',
  fundadora: 'Helena Duarte',
  email: 'contato@varanda.example',
  telefone: '+55 48 90000-0000',
  telefoneExibicao: '(48) 90000-0000',
  whatsapp: '5548900000000',
  endereco: {
    rua: 'Rua das Gaivotas, 120, sala 4',
    bairro: 'Centro',
    cidade: 'Florianópolis',
    uf: 'SC',
    cep: '88010-000',
    pais: 'BR',
  },
  geo: { lat: -27.5954, lng: -48.548 },
  horario: { dias: 'segunda a sexta', abre: '09:00', fecha: '18:00' },
  areaAtendida: 'Brasil',
  hoteisAtendidos: 80,
  idioma: 'pt-BR',
  corTema: '#1e3a33',
  // Medição: troque pelos IDs reais e mude modo para 'producao'.
  medicao: { modo: 'demonstracao', ga4: 'G-XXXXXXXXXX', pixel: '000000000000000' },
  prefixoArmazenamento: 'varanda',
};

export const anosDeMercado = (hoje = new Date()) => hoje.getFullYear() - Number(SITE.fundacao);

export const enderecoEmLinha = () => {
  const e = SITE.endereco;
  return `${e.rua} — ${e.bairro}, ${e.cidade}/${e.uf}, CEP ${e.cep}`;
};

export const SERVICOS = [
  {
    id: 'gestao-de-receita',
    titulo: 'Gestão de receita',
    resumo: 'Tarifas que acompanham a demanda, sem guerra de preço.',
    texto:
      'Montamos o calendário de tarifas do seu hotel a partir da ocupação histórica, dos eventos da cidade e dos preços da concorrência. Você passa a saber quando subir, quando segurar e quando abrir promoções, com regras simples que a recepção consegue aplicar.',
    entregas: ['Calendário anual de tarifas', 'Regras de estadia mínima por temporada', 'Relatório mensal de diária média e RevPAR'],
    icone: 'grafico',
  },
  {
    id: 'distribuicao-online',
    titulo: 'Distribuição online',
    resumo: 'Booking, Expedia e Airbnb no lugar certo, sem overbooking.',
    texto:
      'Revisamos o cadastro nas agências online, as fotos, as políticas de cancelamento e a integração com o channel manager. O objetivo é aparecer melhor nas buscas das agências e, ao mesmo tempo, pagar menos comissão.',
    entregas: ['Auditoria dos anúncios nas agências', 'Configuração do channel manager', 'Paridade de tarifas monitorada'],
    icone: 'rede',
  },
  {
    id: 'reservas-diretas',
    titulo: 'Reservas diretas',
    resumo: 'Site, motor de reservas e WhatsApp trabalhando juntos.',
    texto:
      'Ajustamos o site e o motor de reservas para que o hóspede encontre o preço e reserve em poucos cliques. Organizamos o atendimento por WhatsApp com respostas prontas e medimos de onde vem cada reserva.',
    entregas: ['Diagnóstico do funil de reservas', 'Roteiro de atendimento por WhatsApp', 'Medição de origem das reservas'],
    icone: 'chave',
  },
  {
    id: 'marketing-digital',
    titulo: 'Marketing digital',
    resumo: 'Google, Instagram e e-mail com foco em ocupação.',
    texto:
      'Planejamos campanhas para as datas de baixa ocupação, cuidamos do perfil no Google e criamos um calendário de conteúdo que a própria equipe do hotel consegue manter.',
    entregas: ['Perfil da Empresa no Google otimizado', 'Calendário de campanhas por temporada', 'Painel com resultados por canal'],
    icone: 'megafone',
  },
  {
    id: 'treinamento-de-equipe',
    titulo: 'Treinamento de equipe',
    resumo: 'Recepção que responde rápido e sabe vender.',
    texto:
      'Treinamentos curtos e práticos para recepção e reservas: como responder pedidos de orçamento, como oferecer upgrades e como lidar com avaliações negativas nas plataformas.',
    entregas: ['Oficinas presenciais ou online', 'Manual de atendimento do hotel', 'Acompanhamento por 60 dias'],
    icone: 'pessoas',
  },
  {
    id: 'novos-empreendimentos',
    titulo: 'Novos empreendimentos',
    resumo: 'Do estudo de viabilidade à primeira reserva.',
    texto:
      'Para quem vai abrir ou reposicionar um hotel ou pousada: estudo de mercado, definição de público, faixa de preço, padrão dos quartos e plano de lançamento.',
    entregas: ['Estudo de mercado e concorrência', 'Posicionamento e faixa de preço', 'Plano de abertura de vendas'],
    icone: 'planta',
  },
];

export const EQUIPE = [
  { nome: 'Helena Duarte', cargo: 'Fundadora', area: 'Receita e distribuição', iniciais: 'HD' },
  { nome: 'Rafael Moura', cargo: 'Sócio', area: 'Marketing digital e reservas diretas', iniciais: 'RM' },
  { nome: 'Clara Nunes', cargo: 'Consultora', area: 'Operações e treinamento', iniciais: 'CN' },
];

// Evento: página com formulário de inscrição e marcação Event.
export const EVENTO = {
  caminho: '/eventos/futuro-da-hotelaria-independente',
  nome: 'Encontro Varanda 2027: a hotelaria independente tem futuro?',
  nomeCurto: 'Encontro Varanda 2027',
  descricao:
    'Encontro gratuito para donos e gestores de hotéis e pousadas independentes: tendências de reservas para 2027, como reduzir a dependência das agências online e como usar dados simples para decidir preços. Presencial em Florianópolis, com transmissão ao vivo.',
  inicio: '2027-03-18T14:00:00-03:00',
  fim: '2027-03-18T18:00:00-03:00',
  dataExibicao: '18 de março de 2027 (quinta-feira)',
  horarioExibicao: '14h às 18h (horário de Brasília)',
  inscricoesDesde: '2026-12-01T00:00:00-03:00',
  local: {
    nome: 'Auditório Mirante',
    rua: 'Avenida Beira-Mar Norte, 500',
    bairro: 'Centro',
    cidade: 'Florianópolis',
    uf: 'SC',
    cep: '88015-000',
  },
  vagasPresenciais: 120,
  programacao: [
    { hora: '14h00', titulo: 'Abertura: o que os números de 2026 mostram', quem: 'Helena Duarte' },
    { hora: '14h40', titulo: 'Reservas diretas: o caminho de quem paga menos comissão', quem: 'Rafael Moura' },
    { hora: '15h30', titulo: 'Intervalo e networking', quem: '' },
    { hora: '16h00', titulo: 'Equipe pequena, atendimento grande', quem: 'Clara Nunes' },
    { hora: '16h50', titulo: 'Mesa-redonda: o hotel independente em 2030', quem: 'Convidados' },
    { hora: '17h40', titulo: 'Perguntas do público e encerramento', quem: '' },
  ],
};
