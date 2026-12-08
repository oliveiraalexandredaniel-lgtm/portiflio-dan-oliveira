/* =====================================================================
   data.js | DADOS DOS PROJETOS
   Para adicionar um projeto, basta incluir um novo objeto no array.
   O carrossel 3D ajusta sozinho o raio e o ângulo conforme a quantidade.

   Campos:
     id          identificador único (string)
     icon        monograma exibido no card (1 a 2 letras)
     status      selo do card (ex.: "API", "Em grupo", "Em breve")
     title       nome do projeto
     subtitle    linha curta abaixo do título
     summary     resumo exibido no card
     description texto longo exibido no painel de detalhes
     highlights  lista de destaques (painel de detalhes)
     tags        tecnologias
     links       [{ label, url }]  (deixe [] se ainda não houver links)
   ===================================================================== */
(function (global) {
  'use strict';

  const projects = [
    {
      id: 'task-diet',
      icon: 'TD',
      status: 'API (Solo)',
      title: 'Task Diet',
      subtitle: 'API de receitas com filtros alimentares',
      summary:
        'API de receitas que permite filtrar pratos por restrição alimentar, ajudando quem precisa seguir uma dieta específica a encontrar opções adequadas.',
      description:
        'O Task Diet é uma API de receitas com filtros por restrição alimentar. O objetivo é facilitar a busca por pratos compatíveis com a necessidade de cada pessoa, expondo endpoints REST simples de consumir por qualquer interface.',
      highlights: [
        'Filtros por restrição alimentar (ex.: vegetariano, sem glúten, sem lactose)',
        'API REST construída com FastAPI e documentação automática (OpenAPI/Swagger)',
        'Persistência de dados em SQLite',
        'Front-end em JavaScript consumindo a API',
      ],
      tags: ['FastAPI', 'SQLite', 'JavaScript', 'REST'],
      links: [
        { label: 'Código no GitHub', url: 'https://github.com/oliveiraalexandredaniel-lgtm/task-diet' },
      ],
    },
    {
      id: 'bot-vacinacao',
      icon: 'BV',
      status: 'API (Em grupo)',
      title: 'Bot de Vacinação',
      subtitle: 'Bot/API de agendamento e notificações',
      summary:
        'Bot/API desenvolvido em grupo na FATEC, com lógica de agendamento de vacinação e envio de notificações aos usuários.',
      description:
        'Projeto desenvolvido em equipe durante o curso na FATEC. Desenvolvi dados via Json (fazendo scrapping de páginas autorizadas), estes que continham as informações de vacinas por idade, afim do bot poder apresentar informações especificas sobre qual vacina o usuário deve tomar conforme sua idade, de crianças até idosos.',
      highlights: [
        'Lógica de agendamento de vacinação',
        'Notificações para os usuários',
        'Desenvolvimento colaborativo em grupo (Git/GitHub)',
        'Projeto acadêmico aplicado a um problema real',
      ],
      tags: ['Python', 'Bot', 'API', 'Agendamento', 'Trabalho em equipe'],
      links: [
        { label: 'Código no GitHub', url: 'https://github.com/PI-Nexus/Projeto-Integrador-I' },
      ],
    },
    {
      id: 'landing-dm',
      icon: 'DM',
      status: 'Web (Em grupo)',
      title: 'Landing Page DM',
      subtitle: 'Captação e pré-qualificação de clientes',
      summary:
        'Aplicação web de captação de clientes para cartões, com formulário em etapas e aprovação ou reprovação automática conforme as regras da empresa parceira.',
      description:
        'Projeto Integrador II da FATEC, feito em equipe com metodologia Scrum (3 sprints, Jira e GitHub). Fui encarregado de criar uma conexão do backend em python, com framework flask, com o java script usado no site, logo após fiz as condições referente a renda do cliente, fiz e conectei as paginas de validação/negação/analise, tudo conectado ao framework em python como java script.',
      highlights: [
        'Formulário em 4 etapas, com busca de endereço por CEP e máscaras de campos',
        'Aprovação e reprovação automáticas por tipo de cartão, renda e localização (UF da loja)',
        'Painel administrativo com dashboard, cadastro de parceiros e de vendedores',
        'Back-end Flask em camadas (rotas, services, repository) com MySQL, em Docker',
      ],
      tags: ['Python', 'Flask', 'MySQL', 'Docker', 'JavaScript', 'Scrum'],
      links: [
        { label: 'Código no GitHub', url: 'https://github.com/PI-Nexus/Projeto-Integrador-II' }
      ],
    },
    {
      id: 'sjcampos-marcenaria',
      icon: 'SJ',
      status: 'LadingPage (solo)',
      title: 'SJCampos Marcenaria | Landing Page & Captação',
      subtitle: 'Vitrine artesanal e sistema de orçamentos sob medida',
      summary:
        'Plataforma web full-stack desenvolvida para a SJCampos Marcenaria, combinando estética dark luxury, animações de scroll e fluxo automatizado de pedidos.',
      description:
        'Projeto completo (Front-end e Back-end) focado em conversão de clientes e apresentação de projetos de alto padrão. Construído com interface responsiva em paleta grafite/dourado, API REST em Node.js com banco PostgreSQL em nuvem, disparo automático de notificações e camada de segurança (AppSec) contra injeções e spam.',
      highlights: [
        'Interface de alto padrão com efeito Parallax, Scroll Reveal e carrossel interativo de ambientes',
        'Formulário de orçamento com validação em tempo real e integração direta com WhatsApp e Instagram',
        'API REST em Node.js/Express conectada ao PostgreSQL (Neon) com disparo automático de e-mails',
        'Hardening de segurança com Helmet, CORS restrito, Rate Limit, Honeypot e queries parametrizadas',
      ],
      tags: ['JavaScript', 'HTML5/CSS3', 'Node.js', 'Express', 'PostgreSQL', 'AppSec'],
      links: [
        { label: 'Código no GitHub', url: 'https://github.com/oliveiraalexandredaniel-lgtm/SJCampos-beta' },
        { label: 'Acessar site', url: 'https://sjcampos.pages.dev' }
      ],
    },
    {
      id: 'PWA offline',
      icon: 'MCAA',
      status: 'Em desenvolvimento',
      title: 'Marcenaria | Orçamento Rápido (PWA offline)',
      subtitle: 'Planejamento paramétrico de móveis e lista de corte',
      summary:
        'Aplicação web local (PWA offline-first) desenvolvida para agilizar o orçamento de móveis planejados, cálculo de chapas de MDF, ferragens e exportação direta para plano de corte e WhatsApp.',
      description:
        'Projeto criado para resolver a rotina real de uma marcenaria, permitindo que o marceneiro calcule peças e custos direto pelo celular sem depender de servidor ou internet. Conta com motor paramétrico isolado que desconta automaticamente espessuras de chapas (18mm, 15mm, 6mm), calcula metragem de fitas de borda (22mm, 35mm, 64mm) e ferragens, além de integrar com o SketchCut e WhatsApp.',
      highlights: [
        'Fluxo Mobile-First em 4 etapas com visualização esquemática 2D em SVG',
        'Motor de cálculo paramétrico isolado com múltiplos tipos/espessuras de MDF, fitas e ferragens',
        'Persistência 100% local e offline utilizando IndexedDB para tabela de preços',
        'Exportação para SketchCut (cartões de cópia rápida e .txt) e compartilhamento direto via WhatsApp',
      ],
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'IndexedDB', 'PWA'],
      links: [
        { label: 'Acessar App', url: 'https://marcenaria-app-ashen.vercel.app' },
        { label: 'Código no GitHub', url: 'https://github.com/oliveiraalexandredaniel-lgtm/marcenaria-app' },
      ],
    },
    {
      id: 'middleware-go',
      icon: 'MW',
      status: 'Em desenvolvimento',
      title: 'Ingest-IoT-Go',
      subtitle: 'Arquitetura orientada a eventos com Broker e Daemons',
      summary:
        'Middleware em desenvolvimento para integração e processamento assíncrono de mensagens, estruturado com broker, serviços daemon em Go e orquestração via Docker Compose.',
      description:
        'Projeto em andamento focado na construção de um middleware robusto para comunicação desacoplada entre sistemas. A fundação da infraestrutura já está estruturada com message broker, processos daemons escritos em Go para consumo e roteamento contínuo em segundo plano, e ambiente padronizado com Docker Compose.',
      highlights: [
        'Ambiente containerizado e orquestrado com Docker Compose',
        'Configuração do Message Broker para comunicação assíncrona entre serviços',
        'Implementação inicial dos daemons em Go para escuta e processamento em background',
        'Próximas etapas: regras de roteamento, tratamento de falhas (retries/DLQ) e observabilidade',
      ],
      tags: ['Go', 'Docker', 'Message Broker', 'Daemons', 'Arquitetura'],
      links: [
          { label: 'Código no GitHub', url: 'https://github.com/oliveiraalexandredaniel-lgtm/Ingest-IoT-Go' }
      ],
    },
  ];

  global.PortfolioData = { projects };
})(window);
