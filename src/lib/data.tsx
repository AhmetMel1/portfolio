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

/**
 * `kind: 'package'` items are listed compactly under the npm packages heading;
 * everything else is a project card.
 */
export const projectsData = [
  {
    id: 'gormekLazim',
    kind: 'project',
    image: '/projects/gormek-lazim.png',
    title: 'Görmek Lazım',
    technologies: ['Node.js', 'TypeScript', 'iyzico', 'Trendyol API'],
    links: {
      preview: 'https://gormeklazim.com',
      github: '',
    },
  },
  {
    id: 'fline9',
    kind: 'project',
    image: '/projects/fline9.png',
    title: 'FLine9',
    technologies: ['Next.js', 'React', 'TypeScript', 'SEO'],
    links: {
      preview: 'https://fline9.com',
      github: '',
    },
  },
  {
    id: 'pusula',
    kind: 'project',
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
    kind: 'project',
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
    kind: 'package',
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
    kind: 'package',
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
    kind: 'package',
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
    id: 'artiCareer',
    kind: 'project',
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
    kind: 'project',
    image: '/projects/balanceLogo.png',
    title: 'Exchange',
    technologies: ['Spring Boot', 'ReactJS', 'PostgreSQL', 'Redis', 'MongoDb'],
    links: {
      preview: 'https://www.balancenetwork.io',
      github: '',
    },
    disabled: true,
    demo: 'https://demo-exchange-tr.vercel.app',
  },
  {
    id: 'idoLaunchpad',
    kind: 'project',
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
    kind: 'project',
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
    logo: '/projects/fline9.png',
    company: 'FLine9',
    url: 'https://fline9.com',
    urlLabel: 'fline9.com',
    start: { year: 2026, month: 1 },
    end: null,
  },
  {
    id: 'gormekLazim',
    logo: '/projects/gormek-lazim.png',
    company: 'Görmek Lazım',
    url: 'https://gormeklazim.com',
    urlLabel: 'gormeklazim.com',
    start: { year: 2024, month: 9 },
    end: null,
  },
  {
    id: 'balanceNetwork',
    logo: '/projects/balanceLogo.png',
    company: 'Balance Network',
    url: null,
    urlLabel: null,
    start: { year: 2023, month: 3 },
    end: { year: 2024, month: 9 },
  },
] as const satisfies readonly {
  id: string;
  logo: string;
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
