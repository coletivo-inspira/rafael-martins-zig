// Textos do site em português (idioma base).
// Os arquivos en.ts, es.ts e fr.ts seguem exatamente a mesma estrutura.

const pt = {
  meta: {
    title: 'Sistema de Ingressos e Cashless para Eventos | Zig com Rafael Dias',
    description: 'Venda ingressos e receba no bar com maquininha, totem ou app, tudo integrado e funcionando offline. Solução Zig para produtores de eventos.',
  },
  nav: { tagline: 'Especialista Zig', solucoes: 'Soluções', pagamento: 'Pagamento', porque: 'Por que a Zig', caso: 'Case', duvidas: 'Dúvidas', cta: 'Quero uma proposta', idioma: 'Idioma' },
  hero: {
    badge: 'Para produtores de eventos',
    title: 'Garanta o sucesso do seu evento, ',
    titleHighlight: 'do ingresso ao último drink.',
    text: 'Venda ingressos online e na portaria, receba no bar com maquininha, totem ou app e acompanhe tudo em tempo real. A tecnologia da Zig, usada pelos maiores festivais do país, agora no seu evento.',
    cta: 'Falar com um especialista',
    cta2: 'Conhecer as soluções',
    imgAlt: 'Soluções Zig: site de ingressos, painel de dados, maquininhas, totem, cartão e pulseira cashless',
  },
  stats: {
    items: [
      { valor: '+13 mil', label: 'eventos realizados' },
      { valor: '+3 mi', label: 'ingressos vendidos' },
      { valor: '+271 mi', label: 'transações processadas' },
      { valor: '+600 mil', label: 'usuários do app Zig' },
    ],
    note: '+10 anos de mercado · +600 funcionários · 4 países',
  },
  clients: { label: 'A tecnologia preferida dos maiores eventos' },
  solutions: {
    eyebrow: 'Soluções',
    title: 'Tudo o que o seu evento precisa, em quatro frentes',
    text: 'Contrate só o que fizer sentido. Ingressos e consumo funcionam separados ou juntos, no mesmo painel.',
    optional: 'Módulo opcional',
    features: 'recursos',
    cta: 'Quero isso no meu evento',
    tabs: [
      {
        id: 'ingressos', tab: 'Ingressos',
        title: 'Esgote seus ingressos e facilite o acesso',
        text: 'Venda online e na portaria, com controle total de quem entra.',
        items: [
          { n: 'Venda em grupo' }, { n: 'Passaporte de ingressos' }, { n: 'Gestão de desconto' },
          { n: 'Controle de check-in' }, { n: 'Conta digital' }, { n: 'Analítico de clientes' },
          { n: 'Ferramenta de dados' }, { n: 'Integração de marketing' }, { n: 'Gestão de promoter' },
          { n: 'Lugares marcados' }, { n: 'Marketplace zig.tickets' }, { n: 'Gestão de cortesias' },
        ],
      },
      {
        id: 'consumo', tab: 'Consumo',
        title: 'Experiência de consumo',
        text: 'Bar rápido e sem erro, com o pagamento que o seu público preferir.',
        items: [
          { n: 'PDV móvel' }, { n: 'Comanda individual' }, { n: 'Impressão remota' },
          { n: 'Adquirência integrada' }, { n: 'Gestão de pacotes' }, { n: 'Gestão de promoção' },
          { n: 'Autoatendimento mobile', o: true }, { n: 'Antecipação de consumo', o: true },
          { n: 'Beerwall', o: true }, { n: 'Plataforma de reembolso', o: true }, { n: 'Autoatendimento em totem', o: true },
        ],
      },
      {
        id: 'gestao', tab: 'Gestão',
        title: 'Descomplique a gestão',
        text: 'Estoque, equipe, financeiro e fiscal acompanhados em tempo real.',
        items: [
          { n: 'Gestão de estoque' }, { n: 'Produto variável' }, { n: 'Dashboard da operação' },
          { n: 'Analítico de staff' }, { n: 'Módulo financeiro', o: true }, { n: 'Módulo fiscal', o: true },
          { n: 'Gestão de vendors', o: true }, { n: 'Gestão de ambulantes', o: true }, { n: 'Integração com ERP', o: true },
        ],
      },
      {
        id: 'publico', tab: 'Público',
        title: 'Conecte-se com o seu público',
        text: 'Conheça quem vai aos seus eventos e traga essa pessoa de volta.',
        items: [{ n: 'Aplicativo Zig' }, { n: 'Perfil de clientes' }, { n: 'Ativação por SMS', o: true }],
      },
    ],
  },
  payment: {
    eyebrow: 'Consumo e pagamento',
    title: 'Seu público paga do jeito que preferir',
    text: 'Crédito, débito e Pix com adquirência integrada. Combine os formatos de acordo com o tamanho do evento.',
    swipe: 'Arraste para o lado para ver mais →',
    items: [
      { title: 'Maquininha tradicional', tag: 'Ficha impressa', text: 'O PDV móvel vende e já imprime a ficha na hora. Rápido para o caixa e simples para o público.' },
      { title: 'Totem de autoatendimento', tag: 'No balcão, na parede ou móvel', text: 'O público compra sozinho e tira a pressão das filas nos horários de pico.' },
      { title: 'Aplicativo Zig', tag: 'QR Code, Apple Pay e Google Pay', text: 'O cliente paga direto pelo app e acompanha o extrato em tempo real, sem passar no caixa.' },
    ],
  },
  why: {
    eyebrow: 'Por que a Zig',
    title: 'Por que a Zig é a melhor solução para o seu evento',
    items: [
      { title: 'Entrada fácil', text: 'Da bilheteria ao controle de acesso integrado, o público entra rápido e sem filas.' },
      { title: 'Antecipe vendas', text: 'Com recarga antecipada e cashless, sua receita começa antes mesmo de abrir os portões.' },
      { title: 'Gestão inteligente', text: 'Ingressos, público, consumo e relatórios em tempo real, num único painel.' },
      { title: 'Opera sem internet', text: 'A solução pós-paga funciona 100% offline. Caiu o sinal? A venda continua.' },
      { title: 'Suporte de perto', text: 'Acompanhamento da implantação ao dia do evento, com treinamento da sua equipe.' },
    ],
  },
  caseStudy: {
    eyebrow: 'Case de sucesso',
    title: 'João Rock: o maior festival de música brasileira do país',
    text: 'Parceiro da Zig desde 2016, o João Rock trocou as fichas físicas pela pulseira cashless, que virou ingresso, acesso e moeda oficial do festival.',
    stats: [
      { valor: '+41%', label: 'de ticket médio entre 2019 e 2023' },
      { valor: '1.200', label: 'terminais de pagamento' },
      { valor: '400', label: 'vendedores ambulantes' },
      { valor: '25', label: 'parceiros de alimentação' },
    ],
    source: 'Dados do case João Rock 2023, divulgado pela Zig.',
  },
  how: {
    eyebrow: 'Como funciona',
    title: 'Do primeiro contato ao evento funcionando',
    steps: [
      { title: 'Conte sobre seu evento', text: 'Preencha o formulário. Leva menos de 1 minuto.' },
      { title: 'Conversa com o Rafael', text: 'Entendemos seu público, formato e estrutura.' },
      { title: 'Proposta sob medida', text: 'A combinação ideal de ingressos e consumo.' },
      { title: 'Evento rodando', text: 'Implantação, treinamento e suporte no dia.' },
    ],
  },
  form: {
    eyebrow: 'Fale comigo',
    title: 'Vamos montar a operação do seu próximo evento?',
    text: 'Deixe seus dados e eu entro em contato para entender o seu evento e mostrar como a Zig se encaixa nele. Sem compromisso.',
    bullets: ['Retorno rápido pelo WhatsApp ou e-mail', 'Proposta feita para o tamanho do seu evento', 'Atendimento direto, sem robô'],
    role: 'Especialista Zig para produtores de eventos',
    name: 'Nome completo', namePh: 'Seu nome',
    email: 'E-mail', emailPh: 'voce@email.com',
    phone: 'Telefone / WhatsApp', phonePh: '(00) 00000-0000',
    interest: 'Qual sistema te interessa?',
    interests: ['Venda de ingressos', 'Consumo / pagamento', 'Os dois'],
    city: 'Cidade', cityPh: 'Sua cidade',
    region: 'UF', regionPh: '--',
    consent: 'Autorizo o contato por WhatsApp, telefone ou e-mail sobre as soluções da Zig. Meus dados não serão compartilhados com terceiros.',
    submit: 'Quero ser contatado', sending: 'Enviando...',
    errInterest: 'Escolha qual sistema te interessa.',
    errPhone: 'Confira o telefone com DDD.',
    errSend: 'Não consegui enviar agora. Tente de novo ou me chame no WhatsApp.',
    okTitle: 'Recebi seus dados!',
    okText: 'Vou entrar em contato em breve. Se preferir adiantar a conversa, me chama no WhatsApp:',
    okWa: 'Chamar no WhatsApp',
    again: 'Enviar outro contato',
  },
  faq: {
    eyebrow: 'Dúvidas frequentes',
    title: 'Perguntas de quem produz evento',
    items: [
      { q: 'Para que tipo de evento a Zig serve?', a: 'Festas, shows, festivais, rodeios, formaturas, eventos corporativos e esportivos, do pequeno ao gigante. A operação é montada de acordo com o público e a estrutura do seu evento.' },
      { q: 'Posso contratar só a venda de ingressos ou só o consumo?', a: 'Pode. Os sistemas funcionam separados, mas a maior vantagem aparece quando você usa os dois juntos e acompanha tudo em um só painel.' },
      { q: 'E se a internet cair no dia do evento?', a: 'A solução de consumo pós-paga funciona 100% offline, então o bar continua vendendo normalmente mesmo sem sinal.' },
      { q: 'Quais formas de pagamento o público pode usar?', a: 'Crédito, débito e Pix, com adquirência integrada. O público compra na maquininha com ficha impressa, no totem de autoatendimento ou direto pelo aplicativo Zig.' },
      { q: 'Quantas maquininhas vou precisar?', a: 'Depende do público, da duração e do tipo de evento. Me conta como é o seu evento pelo formulário que eu dimensiono a operação com você.' },
      { q: 'Quanto custa?', a: 'Depende do formato e do tamanho do evento. Preencha o formulário que eu monto uma proposta para a sua realidade.' },
    ],
  },
  final: {
    title: 'Ainda com dúvida? Fala direto comigo.',
    text: 'Me conta como é o seu evento e eu te mostro como a Zig resolve ingresso e consumo de ponta a ponta.',
    cta: 'Quero uma proposta',
    wa: 'Chamar no WhatsApp',
  },
  footer: {
    role: 'Especialista Zig para produtores de eventos',
    disclaimer: 'Zig, Zig Tickets e ZigPay são marcas da Zig. Marcas de clientes exibidas como referência de uso da tecnologia Zig.',
  },
  whatsapp: 'Olá Rafael! Vim pelo site e quero saber mais sobre o sistema da Zig para o meu evento.',
};

export default pt;

// Estrutura que todos os idiomas precisam seguir
type DeepString<T> = T extends string ? string
  : T extends readonly (infer U)[] ? DeepString<U>[]
  : T extends boolean ? boolean
  : { [K in keyof T]: DeepString<T[K]> };
export type Dict = DeepString<typeof pt>;
