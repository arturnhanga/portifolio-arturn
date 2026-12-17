import portraitImg from './foto-artur-nhanga.jpeg';
import techHelpImg from './projeto-tech-help-desk.jpeg';
import startProgrammerImg from './projeto-start-programmer.jpeg';
import proFinanceImg from './projeto-pro-finance.jpeg';
import perdiAcheiImg from './projeto-perdi-achei.jpeg';
import cvPdfUrl from './Curriculum_Vitae_Artur_Nhanga.pdf';

export type TechIconId =
  | 'html5'
  | 'css3'
  | 'javascript'
  | 'react'
  | 'vuejs'
  | 'nodejs'
  | 'postgresql'
  | 'python'
  | 'c'
  | 'supabase';

export interface TechItem {
  id: TechIconId;
  name: string;
}

export interface SpecialtyCategory {
  id: string;
  title: string;
  subtitle: string;
  items: TechItem[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  url: string | null;
  image: string;
  imageAlt: string;
  accentHex: string;
  accentLabel: string;
}

export const PORTFOLIO_PROFILE = {
  brandMark: 'AN',
  fullName: 'Artur Nhanga',
  role: 'Técnico Informático & Desenvolvedor Full Stack',
  shortRole: 'Desenvolvedor Full Stack',
  heroKicker: 'Portfólio • Desenvolvimento & Tecnologia',
  heroDescription:
    'Transformo ideias em experiências digitais. Desenvolvo websites, aplicações e soluções tecnológicas modernas, funcionais e intuitivas, com foco na inovação e na resolução de problemas reais.',
  portraitPath: portraitImg,
  cvPdfUrl,
  cvFileName: 'Curriculum_Vitae_Artur_Nhanga.pdf',
  aboutParagraphs: [
    'Sou Artur Nhanga, Técnico Informático e Desenvolvedor Full Stack com perfil multidisciplinar na área das tecnologias de informação. Estou preparado para atuar em Desenvolvimento Front-End e Back-End, Design UI/UX, Criação de Aplicações Web, Administração de Bases de Dados (DBA), Suporte Técnico (IT Support), Manutenção de Hardware e Software, Gestão de Sistemas e Infraestruturas Digitais.',
    'Gosto de transformar ideias em soluções práticas, desenvolver projetos que resolvam problemas reais e explorar novas tecnologias para melhorar continuamente as minhas competências.',
  ],
  footerPhrase: 'Desenvolvido com paixão pela tecnologia.',
};

// Atualize facilmente os seus contactos diretos aqui
export const CONTACT_CONFIG = {
  email: 'arturnhanga01@gmail.com',
  githubUrl: 'https://github.com/arturnhanga',
  githubHandle: 'github.com/arturnhanga',
  linkedinUrl: 'https://www.linkedin.com/in/arturnhanga',
  linkedinHandle: 'linkedin.com/in/arturnhanga',
};

export const NAV_LINKS = [
  { id: 'inicio', label: 'Início', href: '#inicio' },
  { id: 'especialidades', label: 'Especialidades', href: '#especialidades' },
  { id: 'projetos', label: 'Projetos', href: '#projetos' },
  { id: 'sobre', label: 'Sobre mim', href: '#sobre' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
];

export const SPECIALTY_CATEGORIES: SpecialtyCategory[] = [
  {
    id: 'frontend',
    title: 'Front-End',
    subtitle: 'Interfaces modernas, responsivas e centradas na experiência do utilizador.',
    items: [
      { id: 'html5', name: 'HTML5' },
      { id: 'css3', name: 'CSS3' },
      { id: 'javascript', name: 'JavaScript' },
      { id: 'react', name: 'React' },
      { id: 'vuejs', name: 'Vue.js' },
    ],
  },
  {
    id: 'backend',
    title: 'Back-End',
    subtitle: 'Lógica de servidor estruturada, APIs e modelação de bases de dados.',
    items: [
      { id: 'nodejs', name: 'Node.js' },
      { id: 'postgresql', name: 'PostgreSQL' },
    ],
  },
  {
    id: 'other',
    title: 'Outras Tecnologias',
    subtitle: 'Linguagens fundamentais, automação e serviços cloud para aplicações.',
    items: [
      { id: 'python', name: 'Python' },
      { id: 'c', name: 'Linguagem C' },
      { id: 'supabase', name: 'Supabase' },
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'tech-help-desk',
    number: '01',
    title: 'Tech Help Desk',
    category: 'Suporte Técnico',
    description:
      'Uma plataforma que ajuda as pessoas a identificar e resolver problemas técnicos nos seus aparelhos, disponibilizando orientações e soluções para dificuldades tecnológicas.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue.js'],
    url: 'https://sistema-automatizado-help-desk.vercel.app/',
    image: techHelpImg,
    imageAlt: 'Pré-visualização da interface do projeto Tech Help Desk',
    accentHex: '#10B981',
    accentLabel: 'Diagnóstico & Suporte',
  },
  {
    id: 'start-programmer',
    number: '02',
    title: 'Start Programmer',
    category: 'Educação Tecnológica',
    description:
      'Uma aplicação desenvolvida para ensinar programação e orientar pessoas que desejam entrar no mundo da tecnologia, ajudando-as a descobrir caminhos nas áreas de desenvolvimento Web, Mobile e outras especialidades.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://start-programmer.vercel.app/#home',
    image: startProgrammerImg,
    imageAlt: 'Pré-visualização da interface do projeto Start Programmer',
    accentHex: '#3B82F6',
    accentLabel: 'Aprendizagem Guiada',
  },
  {
    id: 'pro-finance-v6',
    number: '03',
    title: 'Pro Finance v6',
    category: 'Gestão Financeira',
    description:
      'Uma aplicação de gestão financeira e organização de projetos, desenvolvida para facilitar o acompanhamento e a gestão de informações financeiras.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
    url: null,
    image: proFinanceImg,
    imageAlt: 'Pré-visualização da interface do projeto Pro Finance v6',
    accentHex: '#D97706',
    accentLabel: 'Controlo & Organização',
  },
  {
    id: 'perdi-achei-angola',
    number: '04',
    title: 'Perdi & Achei Angola',
    category: 'Plataforma de utilidade pública',
    description:
      'Uma plataforma criada para facilitar a divulgação e localização de artigos perdidos e encontrados em Angola, aproximando pessoas que perderam objetos daquelas que os encontraram.',
    technologies: ['HTML', 'CSS'],
    url: 'https://perdi-achei-angola.vercel.app/',
    image: perdiAcheiImg,
    imageAlt: 'Pré-visualização da interface do projeto Perdi & Achei Angola',
    accentHex: '#EA580C',
    accentLabel: 'Utilidade Cívica',
  },
];
