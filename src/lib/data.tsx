/**
 * Language-independent data (ids, links, images, tech tags, dates).
 * Every human-readable text lives in the dictionaries under `src/i18n/dictionaries`.
 */

export const links = [
  { id: 'home', hash: '#home' },
  { id: 'about', hash: '#about' },
  { id: 'projects', hash: '#projects' },
  { id: 'experience', hash: '#experience' },
  { id: 'contact', hash: '#contact' },
] as const;

export type YearMonth = { year: number; month?: number };

export const projectsData = [
  {
    id: 'gormekLazim',
    image: '/projects/gormek-lazim.png',
    title: 'Görmek Lazım',
    technologies: ['Node.js', 'TypeScript', 'iyzico', 'Trendyol API'],
    links: {
      preview: 'https://gormeklazim.com',
      github: '',
    },
  },
  {
    id: 'pusula',
    image: '/projects/pusula.png',
    title: 'Pusula Koçluk',
    technologies: ['NextJS', 'TypeScript', 'Tailwind CSS'],
    links: {
      preview: 'https://www.pusulakoclukdanismanlik.com.tr',
      github: '',
    },
  },
  {
    id: 'brosmen',
    image: '/projects/bros.png',
    title: 'Brosmen',
    technologies: ['NestJS', 'TypeScript', 'Tailwind CSS'],
    links: {
      preview: 'https://brosmen.com.tr',
      github: '',
    },
  },
  {
    id: 'okxApiConnect',
    image: '/projects/npm.png',
    title: 'OKX API Connect',
    technologies: ['NodeJS', 'TypeScript'],
    links: {
      preview: 'https://www.npmjs.com/package/okx-api-connect',
      github: 'https://github.com/AhmetMel1/okx-api-connect',
    },
    coDeveloped: true,
  },
  {
    id: 'netgsmSmsSender',
    image: '/projects/npm.png',
    title: 'NetGSM SMS Service',
    technologies: ['NodeJS', 'TypeScript'],
    links: {
      preview: 'https://www.npmjs.com/package/netgsm-sms-sender',
      github: 'https://github.com/AhmetMel1/netgsm-sms-sender',
    },
  },
  {
    id: 'htmlMailSender',
    image: '/projects/npm.png',
    title: 'Email Sender',
    technologies: ['NodeJS', 'TypeScript'],
    links: {
      preview: 'https://www.npmjs.com/package/html-mail-sender',
      github: 'https://github.com/AhmetMel1/html-mail-sender',
    },
    coDeveloped: true,
  },
  {
    id: 'amplify',
    image: '/projects/amplify.png',
    title: 'Basic Amplify App With React',
    technologies: ['React', 'TypeScript', 'AWS Amplify'],
    links: {
      preview: 'https://aws-amplify-react.vercel.app/',
      github: 'https://github.com/AhmetMel1/aws-amplify-react',
    },
  },
  {
    id: 'artiCareer',
    image: '/projects/artiCareerLogo.png',
    title: 'Arti Career',
    technologies: ['NestJS', 'TypeScript', 'MongoDb', 'ChatGPT'],
    links: {
      preview: 'https://articareer.com',
      github: '',
    },
    disabled: true,
  },
  {
    id: 'exchange',
    image: '/projects/balanceLogo.png',
    title: 'Exchange',
    technologies: ['Spring Boot', 'ReactJS', 'PostgreSQL', 'Redis', 'MongoDb'],
    links: {
      preview: 'https://www.balancenetwork.io',
      github: '',
    },
    disabled: true,
  },
  {
    id: 'idoLaunchpad',
    image: '/projects/balanceLogo.png',
    title: 'IDO Launchpad',
    technologies: ['NestJS', 'ReactJS', 'TypeScript', 'Ethers', 'MongoDb'],
    links: {
      preview: 'https://ido.balancenetwork.io',
      github: '',
    },
    disabled: true,
  },
  {
    id: 'nftMarketplace',
    image: '/projects/balanceLogo.png',
    title: 'NFT Marketplace',
    technologies: ['NodeJS', 'NextJs', 'TypeScript', 'Ethers', 'MongoDb'],
    links: {
      preview: 'https://nft.balancenetwork.io',
      github: '',
    },
    disabled: true,
  },
] as const;

export type ProjectId = (typeof projectsData)[number]['id'];

/** Ordered as in the CV (most recent first). */
export const experiencesData = [
  {
    id: 'fline9',
    company: 'FLine9',
    url: 'https://fline9.com',
    urlLabel: 'fline9.com',
    start: { year: 2026, month: 1 },
    end: null,
  },
  {
    id: 'gormekLazim',
    company: 'Görmek Lazım',
    url: 'https://gormeklazim.com',
    urlLabel: 'gormeklazim.com',
    start: { year: 2024, month: 9 },
    end: null,
  },
  {
    id: 'balanceNetwork',
    company: 'Balance Network',
    url: null,
    urlLabel: null,
    start: { year: 2023, month: 3 },
    end: { year: 2024, month: 9 },
  },
] as const satisfies readonly {
  id: string;
  company: string;
  url: string | null;
  urlLabel: string | null;
  start: YearMonth;
  end: YearMonth | null;
}[];

export type ExperienceId = (typeof experiencesData)[number]['id'];

export const educationData = [
  { id: 'iuc', start: { year: 2020 }, end: { year: 2022 } },
  { id: 'iu', start: { year: 2024, month: 9 }, end: null },
] as const satisfies readonly {
  id: string;
  start: YearMonth;
  end: YearMonth | null;
}[];

export type EducationId = (typeof educationData)[number]['id'];

export const trainingData = [
  {
    id: 'smartPro',
    start: { year: 2022, month: 9 },
    end: { year: 2023, month: 2 },
  },
] as const;

export type TrainingId = (typeof trainingData)[number]['id'];
