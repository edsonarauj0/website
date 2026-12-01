import type { BrowserBookmark, DesktopShortcut, RecycleBinItem } from "@/types/window";

export interface ProjectItem {
  id: string;
  name: string;
  category: "Full Stack" | "Front-end" | "Back-end";
  year: string;
  summary: string;
  stack: string[];
  image: string;
  repoUrl: string;
  liveUrl?: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: {
    name: string;
    level: number;
    note: string;
  }[];
}

export interface CertificationItem {
  year: string;
  name: string;
}

export interface PhotoItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  date: string;
}

export const PROFILE = {
  name: "Edson Araújo",
  role: "Desenvolvedor Full Stack",
  location: "Santos, São Paulo - Brasil",
  company: "AGE Technology",
  education: "Engenharia de Software",
  avatar: "/photos/euDeToca.jpg",
  resumePdf: "/docs/Curriculo-Edson-Araujo.pdf",
  osEdition: "Portfólio OS",
  processor: "Java / Spring, React, Next.js e TypeScript",
  memory: "4+ anos de experiência | 1000+ commits",
  systemType: "Desenvolvimento Full Stack (64 bits)",
  bio: [
    "Eu sou desenvolvedor Web em Santos, São Paulo - Brasil. Meu foco durante anos foi desenvolvimento Full Stack Java com Spring e React. Atualmente também atuo em projetos com Next.js, TypeScript e TailwindCSS para criar boas experiências de usuário.",
    "Passei a maior parte da minha vida interessado em tecnologia, sempre construindo coisas. Na adolescência eu era o típico nerd de computador: mexia com hardware, montava PCs, modificava jogos, fazia sites em WordPress e jogava bastante. A maior parte disso ainda é verdade hoje em dia.",
  ],
  email: "edsonaraujo.dev@gmail.com",
  github: "https://github.com/edsonarauj0",
  linkedin: "https://www.linkedin.com/in/edson-alves-araujo/",
  instagram: "https://www.instagram.com/eds0naraujo/",
  twitter: "https://twitter.com/eu_edsonaraujo",
};

export const DESKTOP_SHORTCUTS: DesktopShortcut[] = [
  {
    id: "recycleBin",
    label: "Lixeira",
    description: "Arquivos excluídos da área de trabalho",
  },
  {
    id: "computer",
    label: "Computador",
    description: "Explorador de pastas e repositórios Git",
  },
  {
    id: "about",
    label: "Sobre Mim",
    description: "Perfil profissional, experiência e currículo",
  },
  {
    id: "projects",
    label: "Meus Projetos",
    description: "Projetos desenvolvidos",
  },
  {
    id: "photos",
    label: "Minhas Fotos",
    description: "Galeria de fotos",
  },
  {
    id: "skills",
    label: "Habilidades",
    description: "Tecnologias, ferramentas e certificações",
  },
  {
    id: "contact",
    label: "Contato (MSN)",
    description: "Converse no MSN Messenger e envie um e-mail",
  },
  {
    id: "readme",
    label: "Leia-me.txt",
    description: "Notas de boas-vindas",
  },
  {
    id: "minesweeper",
    label: "Campo Minado",
    description: "Joguinho clássico dos anos 2000",
  },
  {
    id: "memoryGame",
    label: "Purble Pairs",
    description: "Jogo da Memória inspirado no Purble Place",
  },
  {
    id: "browser",
    label: "Internet Explorer",
    description: "Demos ao vivo dos projetos na Vercel",
  },
  {
    id: "calculator",
    label: "Calculadora",
    description: "Calculadora clássica do Windows 7",
  },
];

export const BROWSER_BOOKMARKS: BrowserBookmark[] = [
  {
    id: "bordolive-demo",
    projectId: "bordolive",
    title: "BordoLive — Demo ao Vivo",
    shortTitle: "BordoLive",
    url: "https://bordo-live.vercel.app/",
    hostLabel: "Vercel",
    summary:
      "Plataforma multiusuário para tripulantes importarem escalas mensais em PDF e compartilharem um radar ao vivo com mapa MapLibre GL e telemetria ADS-B.",
    stack: ["Next.js", "React", "TypeScript", "Firebase", "MapLibre GL", "Claude AI", "Vercel"],
    image: "/projects/bordolive.png",
    repoUrl: "https://github.com/edsonarauj0/bordo-Live",
  },
  {
    id: "edgym-demo",
    projectId: "edgym",
    title: "EdGym — Demo ao Vivo",
    shortTitle: "EdGym",
    url: "https://ed-gym.vercel.app/",
    hostLabel: "Vercel",
    summary:
      "Aplicação de acompanhamento de treinos e evolução na academia com Firebase, gráficos de progresso, gestão administrativa e assistente com Gemini AI.",
    stack: ["React", "TypeScript", "Vite", "Firebase", "Gemini AI", "TailwindCSS", "Vercel"],
    image: "/projects/edgym.png",
    repoUrl: "https://github.com/edsonarauj0/EdGym",
  },
  {
    id: "kofre-demo",
    projectId: "kofre",
    title: "Kofre — Demo ao Vivo",
    shortTitle: "Kofre",
    url: "https://kofre-frontend.vercel.app/",
    hostLabel: "Vercel",
    summary:
      "Plataforma Full Stack de gestão financeira pessoal com Spring Boot, React, TypeScript, MySQL, Redis e importação inteligente de faturas em PDF com IA.",
    stack: ["Java", "Spring Boot", "React", "TypeScript", "MySQL", "Redis", "Vercel"],
    image: "/projects/kofre.png",
    repoUrl: "https://github.com/edsonarauj0/kofre",
  },
  {
    id: "helpdesk-demo",
    projectId: "helpdesk",
    title: "HelpDesk — Demo ao Vivo",
    shortTitle: "HelpDesk",
    url: "https://help-desk-front-end.vercel.app/login",
    hostLabel: "Vercel",
    summary:
      "Sistema de atendimento e administração de chamados desenvolvido com Java, Spring Boot, TypeScript e MySQL.",
    stack: ["Java", "Spring", "TypeScript", "MySQL", "Vercel"],
    image: "/projects/helpdesk.png",
    repoUrl: "https://github.com/edson-araujo/HelpDesk-backend",
  },
  {
    id: "secret-number-demo",
    projectId: "secret-number",
    title: "Jogo Número Secreto — Demo ao Vivo",
    shortTitle: "Número Secreto",
    url: "https://jogo-numero-secreto-blue-nine.vercel.app/",
    hostLabel: "Vercel",
    summary:
      "Jogo interativo em que você adivinha um número sorteado entre 0 e 1000 com dicas em tempo real.",
    stack: ["JavaScript", "CSS3", "HTML5", "Vercel"],
    image: "/projects/jogo-numero-secreto.png",
    repoUrl: "https://github.com/edson-araujo/jogo-numero-secreto",
  },
];

export function isEmbeddableProjectUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    return host.endsWith(".vercel.app") || host.endsWith(".up.railway.app");
  } catch {
    return false;
  }
}

export const INITIAL_RECYCLE_BIN_ITEMS: RecycleBinItem[] = [
  {
    id: "index-final",
    name: "index_v2_final_AGORA_VAI.html",
    originalPath: "C:\\Users\\Edson\\Projetos\\Site",
    deletedAt: "12/04/2023 23:41",
    sizeLabel: "14 KB",
    sizeKb: 14,
    type: "Documento HTML",
    kind: "html",
    note: "Backup da quinta tentativa de centralizar uma div antes de aceitar o Flexbox.",
  },
  {
    id: "tcc-definitivo",
    name: "projeto_tcc_definitivo_FINAL2.zip",
    originalPath: "C:\\Users\\Edson\\Documentos\\Faculdade",
    deletedAt: "28/11/2023 03:18",
    sizeLabel: "48,2 MB",
    sizeKb: 49357,
    type: "Pasta Compactada (ZIP)",
    kind: "zip",
    note: "Contém 14 versões quase idênticas e uma apresentação revisada às 3h da manhã.",
  },
  {
    id: "msn-setup",
    name: "WindowsLiveMessenger_2009_Plus.exe",
    originalPath: "C:\\Users\\Edson\\Downloads",
    deletedAt: "19/07/2011 19:05",
    sizeLabel: "18,6 MB",
    sizeKb: 19046,
    type: "Aplicativo",
    kind: "exe",
    note: "Instalador clássico com suporte a chamar atenção, subnick de música e winks.",
  },
  {
    id: "java-backup",
    name: "codigo_sem_git_nao_apagar.java",
    originalPath: "C:\\Users\\Edson\\Workspace\\Backup",
    deletedAt: "03/08/2022 16:52",
    sizeLabel: "8 KB",
    sizeKb: 8,
    type: "Arquivo Fonte Java",
    kind: "code",
    note: "Aquele arquivo com 800 linhas comentadas 'caso precise um dia'.",
  },
  {
    id: "curriculo-antigo",
    name: "curriculo_2019_comic_sans.docx",
    originalPath: "C:\\Users\\Edson\\Documentos",
    deletedAt: "15/02/2021 11:20",
    sizeLabel: "112 KB",
    sizeKb: 112,
    type: "Documento do Word",
    kind: "doc",
    note: "Ainda bem que evoluímos o layout e a tipografia desde então.",
  },
  {
    id: "linkin-park-ares",
    name: "Linkin_Park_Numb_128kbps_Ares.mp3",
    originalPath: "C:\\Users\\Edson\\Músicas",
    deletedAt: "09/03/2010 21:47",
    sizeLabel: "3,8 MB",
    sizeKb: 3891,
    type: "Áudio MP3",
    kind: "audio",
    note: "Baixado em 2010 a 45 KB/s (e por incrível que pareça não era vírus).",
  },
  {
    id: "gta-cheats",
    name: "codigos_gta_san_andreas.txt",
    originalPath: "C:\\Users\\Edson\\Área de Trabalho",
    deletedAt: "22/06/2012 15:10",
    sizeLabel: "2 KB",
    sizeKb: 2,
    type: "Documento de Texto",
    kind: "text",
    note: "HESOYAM, AEZAKMI, BAGUVIX, RIPAZHA — memória muscular eterna.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "kofre",
    name: "kofre - Gerenciador Financeiro Pessoal",
    category: "Full Stack",
    year: "2026",
    summary:
      "Plataforma completa de gestão financeira pessoal com dashboard interativo, controle de transações, contas, cartões, orçamentos, metas, agenda financeira e importação inteligente de faturas em PDF com IA.",
    stack: [
      "Java",
      "Spring Boot",
      "React",
      "TypeScript",
      "MySQL",
      "Redis",
      "TailwindCSS",
      "shadcn/ui",
      "Vercel",
    ],
    image: "/projects/kofre.png",
    repoUrl: "https://github.com/edsonarauj0/kofre",
    liveUrl: "https://kofre-frontend.vercel.app/",
  },
  {
    id: "edgym",
    name: "EdGym - Plataforma de Treinos com IA",
    category: "Full Stack",
    year: "2026",
    summary:
      "Aplicação web para acompanhamento de treinos e evolução na academia, com painéis para alunos e administradores, registro de sessões, calendário, gráficos de progresso, biblioteca de exercícios e assistente de treinos com Gemini AI.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "TailwindCSS",
      "shadcn/ui",
      "Firebase",
      "Gemini AI",
      "Zustand",
      "Vercel",
    ],
    image: "/projects/edgym.png",
    repoUrl: "https://github.com/edsonarauj0/EdGym",
    liveUrl: "https://ed-gym.vercel.app/",
  },
  {
    id: "bordolive",
    name: "BordoLive - Radar de Escala de Voo ao Vivo de Tripulantes",
    category: "Full Stack",
    year: "2026",
    summary:
      "Plataforma multiusuário para comissários de bordo, chefes de cabine e pilotos importarem sua escala mensal em PDF (com parser nativo e fallback Claude AI) e compartilharem um radar interativo ao vivo com mapa MapLibre GL e telemetria ADS-B.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Firebase",
      "MapLibre GL",
      "Claude AI",
      "TailwindCSS",
      "Vercel",
    ],
    image: "/projects/bordolive.png",
    repoUrl: "https://github.com/edsonarauj0/bordo-Live",
    liveUrl: "https://bordo-live.vercel.app/",
  },
  {
    id: "site-portfolio",
    name: "Site Portfólio (Windows 7)",
    category: "Front-end",
    year: "2026",
    summary:
      "Portfólio interativo em estilo Windows 7 Aero com janelas arrastáveis, MSN Messenger, Internet Explorer com demos ao vivo, Meu Computador com árvore Git, Campo Minado, Purble Pairs, Lixeira, Calculadora e Gadgets.",
    stack: ["Next.js", "TypeScript", "React", "Zustand", "Framer Motion", "7.css", "Vercel"],
    image: "/projects/siteportfolio.png",
    repoUrl: "https://github.com/edsonarauj0/website",
    liveUrl: "https://website-edson-araujo.vercel.app/",
  },
  {
    id: "management-system",
    name: "Sistema de Gerenciamento",
    category: "Full Stack",
    year: "2024",
    summary:
      "Sistema de gerenciamento de projetos hospedado na AWS e desenvolvido com Spring, Java, SQL, TailwindCSS, shadcn/ui e React.",
    stack: ["AWS", "Spring", "Java", "MySQL", "React", "TailwindCSS", "shadcn/ui"],
    image: "/projects/managementSystem.png",
    repoUrl: "https://github.com/edson-araujo/systemManagement-frontend",
  },
  {
    id: "helpdesk",
    name: "HelpDesk",
    category: "Full Stack",
    year: "2022",
    summary:
      "Sistema de atendimento e administração de chamados desenvolvido com Java, Spring Boot, TypeScript e MySQL.",
    stack: ["Java", "Spring", "TypeScript", "MySQL", "Vercel"],
    image: "/projects/helpdesk.png",
    repoUrl: "https://github.com/edson-araujo/HelpDesk-backend",
    liveUrl: "https://help-desk-front-end.vercel.app/login",
  },
  {
    id: "rh-system",
    name: "Sistema de RH",
    category: "Full Stack",
    year: "2022",
    summary:
      "Sistema para o setor de Recursos Humanos com cadastro e listagem de funcionários, setores e cargos.",
    stack: ["Java", "Spring", "JavaScript", "Bootstrap", "MySQL"],
    image: "/projects/RHSystem.png",
    repoUrl: "https://github.com/edson-araujo/sistemaRH",
  },
  {
    id: "crud-java",
    name: "CRUD em Java",
    category: "Back-end",
    year: "2022",
    summary:
      "Projeto de cadastro e gerenciamento de exames feito com Java, Struts, JavaScript e SQL com relacionamentos.",
    stack: ["Java", "Struts", "JavaScript", "MySQL"],
    image: "/projects/crudJava.png",
    repoUrl: "https://github.com/edson-araujo/CRUD-Exames",
  },
  {
    id: "secret-number",
    name: "Jogo Número Secreto",
    category: "Front-end",
    year: "2021",
    summary:
      "Jogo em que você fala um número entre 0 e 1000 para adivinhar o número sorteado, recebendo dicas se é maior ou menor.",
    stack: ["JavaScript", "CSS3", "HTML5"],
    image: "/projects/jogo-numero-secreto.png",
    repoUrl: "https://github.com/edson-araujo/jogo-numero-secreto",
    liveUrl: "https://jogo-numero-secreto-blue-nine.vercel.app/",
  },
  {
    id: "bikcraft",
    name: "Site Vendas de Bicicletas",
    category: "Front-end",
    year: "2020",
    summary:
      "Site para uma empresa fictícia de vendas de bicicletas, aplicando conceitos de UI/UX e layout responsivo.",
    stack: ["JavaScript", "CSS3", "HTML5"],
    image: "/projects/bikecraft.png",
    repoUrl: "https://github.com/edson-araujo/projeto-bikcraft-master",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    label: "Linguagens",
    items: [
      { name: "Java", level: 90, note: "Spring, Struts, APIs e testes" },
      { name: "TypeScript e JavaScript (ES6+)", level: 80, note: "Front-end, tipagem e integrações" },
      { name: "SQL / MySQL", level: 70, note: "Modelagem relacional e consultas" },
      { name: "HTML5, CSS3 e Sass", level: 95, note: "Layouts responsivos e UI/UX" },
      { name: "PHP e Markdown", level: 20, note: "Projetos Laravel e documentação" },
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks & Libs",
    items: [
      { name: "React.js e Next.js", level: 92, note: "SPAs, App Router e SSR" },
      { name: "Spring Boot", level: 90, note: "APIs REST e back-end corporativo" },
      { name: "TailwindCSS e Bootstrap", level: 90, note: "Estilização e shadcn/ui" },
      { name: "Node.js e Laravel", level: 78, note: "Serviços web e sistemas de gestão" },
      { name: "JUnit, Mockito e Jest", level: 82, note: "Testes unitários no back e front" },
    ],
  },
  {
    id: "tools",
    label: "Cloud & Ferramentas",
    items: [
      {
        name: "AWS e Vercel",
        level: 82,
        note: "AWS Lambda (integrações SOAP/REST, XML e JSON), S3 e hospedagem; deploy contínuo, variáveis de ambiente, API Routes e hospedagem Next.js/React/Vite na Vercel",
      },
      { name: "Git e GitHub", level: 90, note: "Versionamento, code review e Scrum" },
      { name: "Figma, Photoshop e Illustrator", level: 78, note: "Protótipos e edição visual" },
      { name: "Postman, NPM, WordPress e FTP", level: 60, note: "Testes de API e publicação" },
    ],
  },
  {
    id: "extras",
    label: "Idiomas",
    items: [
      { name: "Português", level: 100, note: "Nativo" },
      { name: "Inglês", level: 68, note: "Intermediário" },
      { name: "Francês", level: 5, note: "Básico" },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { year: "2024", name: "DIO - Aceleração Avanade Spring Boot" },
  { year: "2024", name: "DIO - Formação TypeScript Full Stack Developer" },
  { year: "2024", name: "DIO - Java AI Powered" },
  { year: "2023", name: "Alura - Certificação Java" },
  { year: "2023", name: "Alura - Desenvolva aplicações Web com JavaScript" },
  { year: "2023", name: "Alura - SQL com MySQL: manipule e consulte dados" },
  { year: "2022", name: "Origamid - React Completo" },
  { year: "2022", name: "Origamid - JavaScript Completo ES6+" },
  { year: "2021", name: "Origamid - UI Design Avançado e CSS com SASS" },
];

export const INITIAL_README_TEXT = `Edson Araújo - Portfólio

E aí! Bem-vindo ao meu portfólio.
Sou desenvolvedor Full Stack em Santos - SP, trabalhando com Java, Spring, React, Next.js, TypeScript, SQL e AWS.

Clique duas vezes nos ícones da área de trabalho ou abra o menu Iniciar para ver meus projetos, fotos, habilidades e contato.
`;
