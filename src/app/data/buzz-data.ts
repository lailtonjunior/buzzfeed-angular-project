export interface QuizResult {
  title: string;
  description: string;
  imageUrl: string;
}

export interface QuestionOption {
  optionText: string;
  imageUrl: string;
  resultName?: string; // For personality quiz
  isCorrect?: boolean;  // For trivia quiz
}

export interface Question {
  id: string;
  questionText: string;
  options: QuestionOption[];
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: 'trending' | 'quiz' | 'celeb' | 'life';
  type: 'personality' | 'trivia';
  author: string;
  createdAt: string;
  questions: Question[];
  results: QuizResult[];
  isCustom?: boolean;
}

export interface ArticleBlock {
  type: 'text' | 'image' | 'list-item';
  text?: string;
  imageUrl?: string;
  title?: string; // For list-item
}

export interface ArticlePollOption {
  id: string;
  text: string;
  votes: number;
}

export interface ArticlePoll {
  question: string;
  options: ArticlePollOption[];
}

export interface Comment {
  id: string;
  author: string;
  avatarUrl: string;
  content: string;
  createdAt: string;
  likes: number;
}

export interface Article {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: 'trending' | 'pop' | 'life' | 'celeb';
  author: string;
  createdAt: string;
  content: ArticleBlock[];
  reactions: Record<string, number>;
  poll?: ArticlePoll;
  comments: Comment[];
}

export const BUZZ_QUIZZES: Quiz[] = [
  {
    id: 'prog-lang-breakfast',
    title: 'Que linguagem de programação representa sua energia no café da manhã?',
    description: 'Descubra se você acorda com a energia caótica do JavaScript, a simplicidade limpa do Python ou a solidez corporativa do Java!',
    imageUrl: 'https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?w=800&auto=format&fit=crop&q=80',
    category: 'quiz',
    type: 'personality',
    author: 'DevHumorist',
    createdAt: '15 Jun, 2026',
    results: [
      {
        title: 'Você é JavaScript!',
        description: 'Você acorda com mil abas abertas na mente. É flexível, um pouco caótico, quer fazer tudo ao mesmo tempo, mas é a alma da festa. Seu café tem chantilly, açúcar, canela e talvez um shot de Red Bull.',
        imageUrl: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&auto=format&fit=crop&q=80'
      },
      {
        title: 'Você é Python!',
        description: 'Organizado, elegante e direto ao ponto. Você prefere poucas palavras antes das 9h e odeia chaves ou excesso de pontuação. Seu café é coado com perfeição matemática, servido em uma xícara minimalista.',
        imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80'
      },
      {
        title: 'Você é C++!',
        description: 'Você não quer saber de abstração: quer controle total do hardware logo cedo! Acorda antes do alarme, faz exercícios e toma café preto sem açúcar, direto do grão moído na hora com a força das próprias mãos.',
        imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80'
      },
      {
        title: 'Você é Java!',
        description: 'Para você, o café da manhã é um processo corporativo estruturado. Você precisa de um Factory de Torradas e um Singleton de Açucareiro. Demora um pouco para "compilar" de manhã, mas uma vez ativo, é extremamente robusto e confiável.',
        imageUrl: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&auto=format&fit=crop&q=80'
      }
    ],
    questions: [
      {
        id: 'q1',
        questionText: 'Qual é a primeira coisa que você faz ao abrir os olhos de manhã?',
        options: [
          {
            optionText: 'Olho o celular e já abro 5 redes sociais diferentes ao mesmo tempo.',
            imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é JavaScript!'
          },
          {
            optionText: 'Respiro fundo, bebo um copo de água e sigo minha rotina planejada.',
            imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é Python!'
          },
          {
            optionText: 'Salto da cama na força do ódio para fazer flexões.',
            imageUrl: 'https://images.unsplash.com/photo-1486218119243-13883505764c?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é C++!'
          },
          {
            optionText: 'Executo a rotina padrão: Banho() -> Café() -> LigarComputador().',
            imageUrl: 'https://images.unsplash.com/photo-1484417894907-623942c8ea29?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é Java!'
          }
        ]
      },
      {
        id: 'q2',
        questionText: 'Como é a sua mesa de café da manhã ideal?',
        options: [
          {
            optionText: 'Cheia de cores, donuts com granulado, iogurte e panquecas empilhadas.',
            imageUrl: 'https://images.unsplash.com/photo-1530601763996-03a5c5f19014?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é JavaScript!'
          },
          {
            optionText: 'Apenas uma fatia de pão integral com abacate e café de alta qualidade.',
            imageUrl: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é Python!'
          },
          {
            optionText: 'Um pote enorme de ovos mexidos com bacon e café preto extra forte.',
            imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é C++!'
          },
          {
            optionText: 'O mesmo pão com manteiga e café com leite de todo santo dia há 10 anos.',
            imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é Java!'
          }
        ]
      },
      {
        id: 'q3',
        questionText: 'Se alguém te der bom dia com muito entusiasmo logo cedo, o que você pensa?',
        options: [
          {
            optionText: '"EBA! Bom dia! Vamos conquistar o mundo hoje!"',
            imageUrl: 'https://images.unsplash.com/photo-1516624683217-bf02fc6b6b7c?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é JavaScript!'
          },
          {
            optionText: 'Sorrio educadamente, mas internamente quero silêncio.',
            imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é Python!'
          },
          {
            optionText: 'Fuzilo a pessoa com o olhar. Ninguém fala comigo antes do café.',
            imageUrl: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é C++!'
          },
          {
            optionText: 'Analiso se o entusiasmo da pessoa está em conformidade com o protocolo comercial.',
            imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é Java!'
          }
        ]
      }
    ]
  },
  {
    id: 'hogwarts-workplace',
    title: 'Qual Casa de Hogwarts descreve perfeitamente sua postura no trabalho?',
    description: 'Você lidera com coragem, resolve tudo com inteligência, busca harmonia na equipe ou prefere atingir seus objetivos de forma ambiciosa?',
    imageUrl: 'https://images.unsplash.com/photo-1598153346810-860daa814c4b?w=800&auto=format&fit=crop&q=80',
    category: 'quiz',
    type: 'personality',
    author: 'PotterheadHR',
    createdAt: '12 Jun, 2026',
    results: [
      {
        title: 'Você é da Grifinória!',
        description: 'Você é aquele colega corajoso que assume a liderança de projetos arriscados, defende a equipe e não tem medo de falar o que pensa nas reuniões de diretoria. Um líder nato, embora às vezes impulsivo!',
        imageUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&auto=format&fit=crop&q=80'
      },
      {
        title: 'Você é da Corvinal!',
        description: 'Sua mesa é cheia de post-its organizados e relatórios analíticos. Você resolve os bugs mais difíceis por pura lógica e curte debater ideias complexas. Para você, inteligência e competência técnica são tudo.',
        imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80'
      },
      {
        title: 'Você é da Lufa-Lufa!',
        description: 'Você é o coração da equipe! Organiza o bolo de aniversário, ouve os desabafos dos colegas no café e faz de tudo para manter um clima amigável e colaborativo. Super trabalhador, leal e paciente.',
        imageUrl: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&auto=format&fit=crop&q=80'
      },
      {
        title: 'Você é da Sonserina!',
        description: 'Focado, estratégico e ambicioso. Você sabe exatamente onde quer chegar na carreira e usa networking e inteligência tática para alcançar suas metas. Prefere trabalhar em silêncio e entregar resultados impecáveis.',
        imageUrl: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=600&auto=format&fit=crop&q=80'
      }
    ],
    questions: [
      {
        id: 'hq1',
        questionText: 'Um bug crítico aparece na produção 10 minutos antes do fim do expediente de sexta-feira. O que você faz?',
        options: [
          {
            optionText: 'Assumo a bronca na hora, convoco os devs e viro a noite se for preciso para consertar!',
            imageUrl: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é da Grifinória!'
          },
          {
            optionText: 'Abro o log de erros, faço um debug cirúrgico para achar a causa raiz sem pânico.',
            imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é da Corvinal!'
          },
          {
            optionText: 'Mando mensagem de apoio no Slack, ajudo a dividir as tarefas e levo lanches para consolar quem ficou.',
            imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é da Lufa-Lufa!'
          },
          {
            optionText: 'Garanto que minha parte do código estava perfeita e estruturo a melhor estratégia para resolver com o menor impacto para mim.',
            imageUrl: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é da Sonserina!'
          }
        ]
      },
      {
        id: 'hq2',
        questionText: 'Qual é o seu superpoder no ambiente corporativo?',
        options: [
          {
            optionText: 'Motivar a galera em momentos difíceis e assumir grandes riscos com energia.',
            imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é da Grifinória!'
          },
          {
            optionText: 'Encontrar soluções super criativas e complexas que ninguém mais conseguiu ver.',
            imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é da Corvinal!'
          },
          {
            optionText: 'Garantir que todos trabalhem em harmonia e apoiar quem está com dificuldades de aprendizado.',
            imageUrl: 'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é da Lufa-Lufa!'
          },
          {
            optionText: 'Saber negociar com maestria, gerenciar conflitos politicamente e crescer rápido de cargo.',
            imageUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&auto=format&fit=crop&q=80',
            resultName: 'Você é da Sonserina!'
          }
        ]
      }
    ]
  },
  {
    id: 'pop-culture-2000s',
    title: 'Quiz de Trivia: Você realmente entende tudo sobre a cultura pop dos anos 2000?',
    description: 'Teste seus conhecimentos sobre as músicas, tecnologias e filmes icônicos que marcaram o início do milênio!',
    imageUrl: 'https://images.unsplash.com/photo-1487180142328-0c4e37023af5?w=800&auto=format&fit=crop&q=80',
    category: 'trending',
    type: 'trivia',
    author: 'NostalgiaQueen',
    createdAt: '10 Jun, 2026',
    results: [
      {
        title: 'Impressionante! Expert dos Anos 2000 👑',
        description: 'Você acertou todas ou quase todas! Claramente seu despertador tocava Britney Spears, você passava horas escolhendo o subnick do MSN e sabe cantar Rouge de cor e salteado.',
        imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80'
      },
      {
        title: 'Nostálgico Mediano! 📻',
        description: 'Você lembra de algumas coisas, mas provavelmente esqueceu outras. Você viveu os anos 2000 mas talvez estivesse muito ocupado jogando Pinball do Windows XP para prestar atenção na TV.',
        imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=80'
      },
      {
        title: 'Criança Nutella dos Anos 2010... 👶',
        description: 'Você errou quase tudo. Provavelmente acha que a internet sempre funcionou sem fio e nunca precisou esperar dar meia-noite no sábado para conectar a linha telefônica!',
        imageUrl: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?w=600&auto=format&fit=crop&q=80'
      }
    ],
    questions: [
      {
        id: 'tq1',
        questionText: 'Em que ano foi lançado o primeiro iPod da Apple?',
        options: [
          {
            optionText: '2001',
            imageUrl: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&auto=format&fit=crop&q=80',
            isCorrect: true
          },
          {
            optionText: '1999',
            imageUrl: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&auto=format&fit=crop&q=80',
            isCorrect: false
          },
          {
            optionText: '2003',
            imageUrl: 'https://images.unsplash.com/photo-1608248597481-496100c8c836?w=400&auto=format&fit=crop&q=80',
            isCorrect: false
          },
          {
            optionText: '2005',
            imageUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&auto=format&fit=crop&q=80',
            isCorrect: false
          }
        ]
      },
      {
        id: 'tq2',
        questionText: 'Qual dessas músicas NÃO pertence à cantora Britney Spears?',
        options: [
          {
            optionText: 'Genie In A Bottle',
            imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&auto=format&fit=crop&q=80',
            isCorrect: true // It is by Christina Aguilera
          },
          {
            optionText: 'Toxic',
            imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&auto=format&fit=crop&q=80',
            isCorrect: false
          },
          {
            optionText: 'Oops!... I Did It Again',
            imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&auto=format&fit=crop&q=80',
            isCorrect: false
          },
          {
            optionText: 'Womanizer',
            imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop&q=80',
            isCorrect: false
          }
        ]
      },
      {
        id: 'tq3',
        questionText: 'Qual era o nome da lendária rede social do Google muito popular no Brasil nos anos 2000?',
        options: [
          {
            optionText: 'Orkut',
            imageUrl: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=400&auto=format&fit=crop&q=80',
            isCorrect: true
          },
          {
            optionText: 'MySpace',
            imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&auto=format&fit=crop&q=80',
            isCorrect: false
          },
          {
            optionText: 'ICQ',
            imageUrl: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=400&auto=format&fit=crop&q=80',
            isCorrect: false
          },
          {
            optionText: 'Flogão',
            imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&auto=format&fit=crop&q=80',
            isCorrect: false
          }
        ]
      }
    ]
  }
];

export const BUZZ_ARTICLES: Article[] = [
  {
    id: 'angular-dev-truths',
    title: '10 Verdades dolorosas que todo programador Angular aprende mais cedo ou mais tarde',
    description: 'De erros bizarros de injeção de dependência até o pavor de atualizar versões gigantescas de legados: a vida real do desenvolvedor Angular.',
    imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80',
    category: 'trending',
    author: 'SeniorNgDev',
    createdAt: '14 Jun, 2026',
    content: [
      {
        type: 'text',
        text: 'Trabalhar com Angular é maravilhoso: arquitetura opinativa, CLI incrível e todo o ecossistema robusto do Google. Mas, sejamos honestos, nem tudo são flores. Aqui estão as verdades que nós só admitimos em conversas de corredor.'
      },
      {
        type: 'list-item',
        title: '1. O mistério de "NullInjectorError"',
        text: 'Você esqueceu de declarar o Service no Provide da aplicação ou tentou injetar algo que não existe. A mensagem de erro ocupa metade do seu terminal e tem o mesmo tom dramático de uma tragédia grega.'
      },
      {
        type: 'list-item',
        title: '2. Migrar de versão é igual saltar de paraquedas',
        text: 'Usar o `ng update` funciona de primeira em 10% das vezes. Nas outras 90%, você vai passar 3 horas consertando quebras do RxJS ou problemas de dependências legadas que ninguém sabe quem instalou.'
      },
      {
        type: 'image',
        imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80'
      },
      {
        type: 'list-item',
        title: '3. A mudança para Standalone mudou tudo',
        text: 'Não precisar mais de NgModule foi maravilhoso, mas agora você precisa convencer seu chefe de que vale a pena passar 2 semanas refatorando aquele sistema legado gigante que roda em Angular 12.'
      },
      {
        type: 'list-item',
        title: '4. RxJS é lindo até dar erro na Subscription',
        text: 'Memory leaks no Angular são causados por Observables que você esqueceu de desinscrever. Usar `takeUntilDestroyed` salvou vidas, mas ainda esquecemos direto!'
      }
    ],
    reactions: { lol: 120, win: 85, omfg: 43, cute: 2, wtf: 32, fail: 55 },
    poll: {
      question: 'Qual recurso do Angular você mais ama ou odeia?',
      options: [
        { id: 'opt1', text: 'RxJS (Amor e Ódio ao mesmo tempo)', votes: 145 },
        { id: 'opt2', text: 'Os novos Signals (Totalmente apaixonado)', votes: 210 },
        { id: 'opt3', text: 'Arquitetura com NgModules antigos (Nostalgia)', votes: 23 },
        { id: 'opt4', text: 'Angular CLI (A melhor ferramenta que existe)', votes: 98 }
      ]
    },
    comments: [
      {
        id: 'c1',
        author: 'Guilherme_Coder',
        avatarUrl: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Guilherme',
        content: 'Rindo de desespero com a verdade 2. Acabei de quebrar meu build local tentando atualizar para a versão mais recente kkkk rindo de nervoso.',
        createdAt: 'Há 2 horas',
        likes: 18
      },
      {
        id: 'c2',
        author: 'RxJS_Fanboy',
        avatarUrl: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Fanboy',
        content: 'Os Signals chegaram para salvar, mas eu ainda amo criar operadores RxJS gigantescos só para confundir meus colegas de equipe no Code Review.',
        createdAt: 'Há 1 hora',
        likes: 24
      }
    ]
  },
  {
    id: 'internet-2005-nostalgia',
    title: '7 Hábitos de internet em 2005 que fariam os jovens de hoje chorarem de pavor',
    description: 'Chamar atenção piscando a tela no MSN, baixar vírus achando que era música no Ares e conectar só depois da meia-noite. Que tempos!',
    imageUrl: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=800&auto=format&fit=crop&q=80',
    category: 'life',
    author: 'Millennial90',
    createdAt: '11 Jun, 2026',
    content: [
      {
        type: 'text',
        text: 'Navegar na internet em 2005 era um teste contínuo de paciência, resistência e coragem. Se você reclama que uma página demora 2 segundos para carregar no 5G, prepare-se para relembrar como era a vida real 20 anos atrás.'
      },
      {
        type: 'list-item',
        title: '1. Esperar até meia-noite de sábado',
        text: 'Para pagar apenas um pulso na linha telefônica residencial, os internautas esperavam o sábado à meia-noite (ou feriados) para fazer a conexão discada barulhenta e surfar na web.'
      },
      {
        type: 'list-item',
        title: '2. MSN Messenger como palco dramático',
        text: 'Entrar e sair rapidamente para aparecer na notificação de alguém específico, colocar trechos de músicas góticas no subnick e usar "chamar atenção" (que sacudia a tela do colega) eram leis fundamentais.'
      },
      {
        type: 'image',
        imageUrl: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600&auto=format&fit=crop&q=80'
      },
      {
        type: 'list-item',
        title: '3. Baixar música de 3MB que demorava 40 minutos',
        text: 'No Ares Galaxy, Kazaa ou Emule. Metade das vezes que você baixava Linkin_Park_Numb.mp3, na verdade era um discurso político, um gemido irritante ou o vírus Cavalo de Troia que formatava seu PC.'
      }
    ],
    reactions: { lol: 310, win: 62, omfg: 88, cute: 98, wtf: 15, fail: 4 },
    poll: {
      question: 'Qual dessas ferramentas você usou mais nos anos 2000?',
      options: [
        { id: 'ork1', text: 'Orkut (Depoimentos, scraps e comunidades)', votes: 412 },
        { id: 'msn1', text: 'MSN Messenger (Emoticons animados e subnicks)', votes: 389 },
        { id: 'lim1', text: 'LimeWire / Ares / Kazaa (Baixar mp3 suspeito)', votes: 201 },
        { id: 'win1', text: 'Winamp (Com skins personalizadas metalizadas)', votes: 115 }
      ]
    },
    comments: [
      {
        id: 'c3',
        author: 'VelhaGuarda',
        avatarUrl: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Velha',
        content: 'Flogão e Fotolog! Esqueceram de falar dos fotologs que a gente passava horas personalizando o HTML pra colocar música de fundo. Nostalgia pura!',
        createdAt: 'Há 5 horas',
        likes: 42
      }
    ]
  }
];
