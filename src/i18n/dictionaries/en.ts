import type {
  EducationId,
  ExperienceId,
  ProjectId,
  TrainingId,
} from '@/lib/data';

type ProjectText = { description: string; downloads?: string };
type SchoolText = { school: string; program: string };
type ExperienceText = { role: string; bullets: string[] };

/**
 * English dictionary. Profile content (summary, skills, experience, education,
 * training, languages, npm download counts) is taken from the English CV.
 */
export const en = {
  meta: {
    title: 'Ahmet Melih Temiz | Full Stack Developer',
    description:
      'Full Stack Developer with 3+ years of experience building scalable web applications, REST APIs and microservices with Node.js, NestJS, TypeScript, React and Next.js.',
  },

  common: {
    close: 'Close',
    themeToggle: 'Toggle theme',
    backToTop: 'Back to top',
  },

  nav: {
    links: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
    },
    menu: 'Menu',
    navigation: 'Navigation',
    language: 'Language',
    switchTo: {
      en: 'Switch to English',
      tr: 'Switch to Turkish',
    },
  },

  dates: {
    months: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ],
    present: 'Present',
  },

  intro: {
    role: 'Full Stack Developer',
    photoAlt: 'Ahmet Melih Temiz',
    tagline:
      'I build scalable backends and fast web products with Node.js, NestJS, TypeScript and Next.js — from payment and order systems to real-time features.',
    letsTalk: 'Let’s talk',
    downloadCv: 'Download CV',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    stats: [
      { value: '3+', label: 'years of experience' },
      { value: '50+', label: 'backend modules shipped' },
      { value: '280K+', label: 'products on the platform I build' },
      { value: '~4,000', label: 'npm package downloads' },
    ],
  },

  about: {
    heading: 'About Me',
    summary:
      'Full Stack Developer with 3+ years of experience building scalable web applications, REST APIs and microservices with Node.js, NestJS, TypeScript, React and Next.js. Built 50+ backend modules for a 5-platform e-commerce marketplace with 700+ stores and 280,000+ products, including order, payment and finance systems; developed an order matching engine for a crypto exchange; and single-handedly delivered the backends of two OpenAI-powered products.',
    education: {
      heading: 'Education',
      items: {
        iuc: {
          school: 'Istanbul University-Cerrahpaşa',
          program: 'Associate Degree, Computer Programming',
        },
        iu: {
          school: 'Istanbul University',
          program:
            "Bachelor's Degree, Business Administration (Open Education, in progress)",
        },
      } satisfies Record<EducationId, SchoolText>,
    },
    training: {
      heading: 'Training',
      items: {
        smartPro: {
          school: 'Smart Pro Computer Academy',
          program: 'Web and Mobile Programming',
        },
      } satisfies Record<TrainingId, SchoolText>,
    },
    languages: {
      heading: 'Languages',
      items: [
        { name: 'Turkish', level: 'Native' },
        { name: 'English', level: 'B1 – Intermediate' },
      ],
    },
  },

  skills: {
    heading: 'Technical Skills',
    categories: [
      {
        name: 'Languages',
        items: ['TypeScript', 'JavaScript', 'Java', 'C#'],
      },
      {
        name: 'Backend',
        items: [
          'Node.js',
          'Express.js',
          'NestJS',
          'Spring Boot',
          'REST APIs',
          'WebSocket (Socket.io)',
          'BullMQ',
        ],
      },
      {
        name: 'Frontend',
        items: [
          'React',
          'Next.js',
          'Redux Toolkit',
          'Tailwind CSS',
          'PrimeReact',
          'D3',
          'Recharts',
        ],
      },
      {
        name: 'Databases',
        items: [
          'SQL (PostgreSQL)',
          'MongoDB',
          'Redis',
          'Elasticsearch',
          'Drizzle ORM',
        ],
      },
      {
        name: 'AI & LLM',
        items: [
          'OpenAI API',
          'LLM integration',
          'Claude Code',
          'GitHub Copilot',
          'ChatGPT / Codex',
        ],
      },
      {
        name: 'Integrations',
        items: [
          'OKX API',
          'iyzico',
          'PayTR',
          'Trendyol API',
          'Firebase',
          'OneSignal',
          'AWS S3',
          'viem',
          'Moralis',
        ],
      },
      {
        name: 'Architecture',
        items: [
          'Microservices',
          'Message queues',
          'Monorepo',
          'Modular application design',
        ],
      },
      {
        name: 'Cloud & DevOps',
        items: [
          'AWS (S3)',
          'Docker',
          'CI/CD (GitHub Actions)',
          'PM2',
          'Sentry',
        ],
      },
      {
        name: 'Practices & Tools',
        items: ['Git', 'GitHub', 'Agile', 'Scrum', 'Code review'],
      },
    ],
  },

  projects: {
    heading: 'Selected Projects',
    content:
      'A few projects that reflect how I approach engineering, system design, and product quality.',
    pastWork: 'Previous company',
    pastWorkReason:
      'This project was developed during my time at a previous company, and it has been taken offline by the company. Due to legal reasons, the source code and content cannot be shared. You can view the former link of the project here',
    demoNote:
      'I prepared a demo of the V3 version of this project. It runs in the browser with live market prices; orders are simulated and no real money is used.',
    openDemo: 'Open the live demo',
    details: 'Details',
    visitRelated: 'Visit related link',
    livePreview: 'Live Preview',
    livePreviewAria: 'Open live preview',
    code: 'Code',
    codeAria: 'Open source code on GitHub',
    coDeveloped: 'co-developed',
    packagesHeading: 'Open-source npm packages',
    items: {
      fline9: {
        description:
          'A real-time social network for car and motorcycle enthusiasts (iOS/Android) with 3,500+ monthly active users; I built most of the website.',
      },
      gormekLazim: {
        description:
          'An e-commerce ecosystem of 5 platforms with 700+ stores and 280,000+ products; I designed and built 50+ backend modules, including order, payment and finance systems.',
      },
      pusula: {
        description:
          'An education coaching and counseling platform for students preparing for LGS and YKS exams.',
      },
      brosmen: {
        description:
          'A project that allows clients to easily book online appointments with hairdressers.',
      },
      okxApiConnect: {
        description:
          'Npm package that provides an efficient way to interact with OKX API endpoints.',
        downloads: 'about 2,270 downloads',
      },
      netgsmSmsSender: {
        description: 'Npm package for sending SMS messages using NetGSM API.',
        downloads: 'about 350 downloads',
      },
      htmlMailSender: {
        description:
          'Npm package for sending email with html using nodemailer.',
        downloads: 'about 1,370 downloads',
      },
      artiCareer: {
        description:
          'A project that provides AI-powered university and career counseling.',
      },
      exchange: {
        description:
          'Cryptocurrency exchange platform with a focus on user experience.',
      },
      idoLaunchpad: {
        description:
          'Initial DEX Offering platform for new cryptocurrency projects.',
      },
      nftMarketplace: {
        description:
          'NFT marketplace for digital art, collectibles, and virtual real estate.',
      },
    } satisfies Record<ProjectId, ProjectText> as Record<
      ProjectId,
      ProjectText
    >,
  },

  experience: {
    heading: 'Professional Experience',
    content:
      'Professional roles and product environments where I’ve built, improved, and maintained real systems.',
    items: {
      fline9: {
        role: 'Full Stack Developer',
        bullets: [
          'Sister product of Görmek Lazım within the same company: a real-time social network for car and motorcycle enthusiasts (iOS/Android) with 3,500+ monthly active users, built by a three-person team.',
          'Developed most of the website with Next.js and React: video feed, profile and post pages, blog, support for 9 languages and search engine optimization (SEO).',
          "Built the admin panel's statistics, user analytics and app store tracking screens, along with the APIs behind them.",
        ],
      },
      gormekLazim: {
        role: 'Full Stack Developer',
        bullets: [
          'One of the core backend developers of Görmek Lazım, an ecosystem of 5 platforms (marketplace, second-hand, swap, auction, crafts) with 7,500+ registered users, running on 4 applications: API, customer site, seller panel and admin panel.',
          'Designed and built 50+ backend modules from scratch, including order, return and bargaining flows for the second-hand, swap and crafts platforms; the influencer and agency partnership system; and the finance layer covering commissions, invoices and seller payouts.',
          'Implemented real-time messaging for swap and auction, replacing a constantly polling design with instant delivery to reduce server load and prevent lost messages.',
          'Developed the reconciliation system that matches iyzico payments to order items, optimized payout report queries to scale with the number of stores, and migrated the Trendyol integration to its new API version with zero data loss.',
          'Delivered features end to end, from the API to the admin, seller and customer interfaces, including influencer management, accounting screens, a province-level order map and AI-generated product content.',
        ],
      },
      balanceNetwork: {
        role: 'Backend Developer',
        bullets: [
          'Exchange V2 (Java, Spring Boot): implemented OKX-integrated trading orders, crypto conversion, deposits and withdrawals, fee calculation and security features including two-factor authentication.',
          'Exchange V3 (NestJS): helped move the exchange to a microservice architecture; built the order matching engine, deposit and withdrawal services across 3 blockchain networks (Ethereum, BSC, Arbitrum), and the live market data stream.',
          'Developed the admin panel from scratch with React and wrote the backend of the live support system.',
          'Single-handedly developed the backends of two AI products using OpenAI: Arti Career, which turns a 100-question assessment (RIASEC, MBTI, Kolb) into a personalized career report, and AI Love, a multilingual relationship analysis app.',
        ],
      },
    } satisfies Record<ExperienceId, ExperienceText> as Record<
      ExperienceId,
      ExperienceText
    >,
  },

  contact: {
    heading: 'Get In Touch',
    content:
      'Have an idea, role, or project in mind? Reach out directly or send me a message here.',
    cardTitle: 'Let’s build something solid',
    cardText:
      'I’m open to software opportunities, collaborations, and product conversations. You can contact me directly at:',
    facts: [
      'Istanbul, Türkiye',
      'Open to full-time roles',
      'Remote, hybrid or on-site',
    ],
    copyEmail: 'Copy email address',
    copied: 'Email address copied!',
    emailPlaceholder: 'Your email',
    messagePlaceholder: 'Tell me about your project or message',
    send: 'Send message',
    errors: {
      emailRequired: 'Email is required',
      emailInvalid: 'Must be a valid email',
      messageRequired: 'Message is required',
    },
    success: 'Email sent successfully!',
    failure: 'Something went wrong!',
  },

  footer: {
    crafted: 'Crafted with care.',
  },
};

export type Dictionary = typeof en;
