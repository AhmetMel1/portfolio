import type { Dictionary } from './en';

/**
 * Turkish dictionary. Profile content (summary, skills, experience, education,
 * courses, languages, npm download counts) is taken from the Turkish CV.
 * Typed against the English dictionary, so a missing key fails type checking.
 */
export const tr: Dictionary = {
  meta: {
    title: 'Ahmet Melih Temiz | Full Stack Developer',
    description:
      "Node.js, NestJS, TypeScript, React ve Next.js ile ölçeklenebilir web uygulamaları, REST API'ler ve mikroservisler geliştiren, 3 yılı aşkın deneyime sahip Full Stack Developer.",
  },

  common: {
    close: 'Kapat',
    themeToggle: 'Temayı değiştir',
    backToTop: 'Başa dön',
  },

  nav: {
    links: {
      home: 'Ana Sayfa',
      about: 'Hakkımda',
      projects: 'Projeler',
      experience: 'Deneyim',
      contact: 'İletişim',
    },
    menu: 'Menü',
    navigation: 'Gezinme',
    language: 'Dil',
    switchTo: {
      en: 'İngilizceye geç',
      tr: 'Türkçeye geç',
    },
  },

  dates: {
    months: [
      'Ocak',
      'Şubat',
      'Mart',
      'Nisan',
      'Mayıs',
      'Haziran',
      'Temmuz',
      'Ağustos',
      'Eylül',
      'Ekim',
      'Kasım',
      'Aralık',
    ],
    present: 'Günümüz',
  },

  intro: {
    role: 'Full Stack Developer',
    photoAlt: 'Ahmet Melih Temiz',
    tagline:
      'Node.js, NestJS, TypeScript ve Next.js ile ölçeklenebilir backend sistemleri ve hızlı web ürünleri geliştiriyorum — ödeme ve sipariş sistemlerinden gerçek zamanlı özelliklere kadar.',
    letsTalk: 'Konuşalım',
    downloadCv: "CV'yi İndir",
    linkedin: 'LinkedIn',
    github: 'GitHub',
    stats: [
      { value: '3+', label: 'yıllık deneyim' },
      { value: '50+', label: 'geliştirdiğim backend modülü' },
      { value: '280K+', label: 'geliştirdiğim platformdaki ürün' },
      { value: '~4.000', label: 'npm paket indirmesi' },
    ],
  },

  about: {
    heading: 'Hakkımda',
    summary:
      "Node.js, NestJS, TypeScript, React ve Next.js ile ölçeklenebilir web uygulamaları, REST API'ler ve mikroservisler geliştiren, 3 yılı aşkın deneyime sahip Full Stack Developer. 700+ mağaza ve 280.000+ ürüne sahip 5 platformlu bir e-ticaret pazaryerinde sipariş, ödeme ve finans sistemleri dâhil 50'den fazla backend modülü geliştirdim; bir kripto borsası için emir eşleştirme motoru geliştirdim; OpenAI tabanlı iki ürünün backend tarafını tek başıma teslim ettim.",
    education: {
      heading: 'Eğitim',
      items: {
        iuc: {
          school: 'İstanbul Üniversitesi-Cerrahpaşa',
          program: 'Önlisans, Bilgisayar Programcılığı',
        },
        iu: {
          school: 'İstanbul Üniversitesi',
          program: 'Lisans, İşletme (Açık Öğretim, devam ediyor)',
        },
      },
    },
    training: {
      heading: 'Kurslar',
      items: {
        smartPro: {
          school: 'Smart Pro Bilgisayar Akademisi',
          program: 'Web ve Mobil Programlama',
        },
      },
    },
    languages: {
      heading: 'Diller',
      items: [
        { name: 'Türkçe', level: 'Ana dil' },
        { name: 'İngilizce', level: 'B1 – Orta seviye' },
      ],
    },
  },

  skills: {
    heading: 'Teknik Yetkinlikler',
    categories: [
      {
        name: 'Diller',
        items: ['TypeScript', 'JavaScript', 'Java', 'C#'],
      },
      {
        name: 'Backend',
        items: [
          'Node.js',
          'Express.js',
          'NestJS',
          'Spring Boot',
          'REST API',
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
        name: 'Veritabanı',
        items: [
          'SQL (PostgreSQL)',
          'MongoDB',
          'Redis',
          'Elasticsearch',
          'Drizzle ORM',
        ],
      },
      {
        name: 'Yapay Zekâ & LLM',
        items: [
          'OpenAI API',
          'LLM entegrasyonu',
          'Claude Code',
          'GitHub Copilot',
          'ChatGPT / Codex',
        ],
      },
      {
        name: 'Entegrasyonlar',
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
        name: 'Mimari',
        items: [
          'Mikroservisler',
          'Mesaj kuyrukları',
          'Monorepo',
          'Modüler uygulama tasarımı',
        ],
      },
      {
        name: 'Bulut & DevOps',
        items: [
          'AWS (S3)',
          'Docker',
          'CI/CD (GitHub Actions)',
          'PM2',
          'Sentry',
        ],
      },
      {
        name: 'Yöntem & Araçlar',
        items: ['Git', 'GitHub', 'Agile', 'Scrum', 'Kod incelemesi'],
      },
    ],
  },

  projects: {
    heading: 'Seçili Projeler',
    content:
      'Mühendisliğe, sistem tasarımına ve ürün kalitesine yaklaşımımı yansıtan birkaç proje.',
    pastWork: 'Önceki şirket',
    pastWorkReason:
      'Bu proje önceki bir şirkette çalıştığım dönemde geliştirildi ve şirket tarafından yayından kaldırıldı. Hukuki nedenlerle kaynak kodu ve içeriği paylaşılamıyor. Projenin eski bağlantısını aşağıdan görüntüleyebilirsiniz.',
    demoNote:
      'Projenin V3 sürümü için bir demo hazırladım. Tarayıcıda canlı piyasa fiyatlarıyla çalışır; emirler simüle edilir, gerçek para kullanılmaz.',
    openDemo: 'Canlı demoyu aç',
    details: 'Detaylar',
    visitRelated: 'İlgili bağlantıyı ziyaret et',
    livePreview: 'Canlı Önizleme',
    livePreviewAria: 'Canlı önizlemeyi aç',
    code: 'Kod',
    codeAria: "Kaynak kodunu GitHub'da aç",
    coDeveloped: 'ortak geliştirme',
    packagesHeading: 'Açık kaynak npm paketleri',
    items: {
      fline9: {
        description:
          'Araba ve motosiklet tutkunlarına yönelik, aylık 3.500+ aktif kullanıcıya sahip gerçek zamanlı sosyal ağ (iOS/Android); web sitesinin büyük kısmını ben geliştirdim.',
      },
      gormekLazim: {
        description:
          "700+ mağaza ve 280.000+ ürüne sahip 5 platformlu bir e-ticaret ekosistemi; sipariş, ödeme ve finans sistemleri dâhil 50'den fazla backend modülünü tasarlayıp geliştirdim.",
      },
      pusula: {
        description:
          'LGS ve YKS sınavlarına hazırlanan öğrenciler için eğitim koçluğu ve danışmanlık platformu.',
      },
      brosmen: {
        description:
          'Müşterilerin kuaförlerden kolayca online randevu almasını sağlayan bir proje.',
      },
      okxApiConnect: {
        description:
          'OKX API uç noktalarıyla verimli bir şekilde etkileşim kurmayı sağlayan npm paketi.',
        downloads: 'yaklaşık 2.270 indirme',
      },
      netgsmSmsSender: {
        description: "NetGSM API'si ile SMS mesajı göndermek için npm paketi.",
        downloads: 'yaklaşık 350 indirme',
      },
      htmlMailSender: {
        description:
          'Nodemailer kullanarak HTML içerikli e-posta göndermek için npm paketi.',
        downloads: 'yaklaşık 1.370 indirme',
      },
      artiCareer: {
        description:
          'Yapay zekâ destekli üniversite ve kariyer danışmanlığı sunan bir proje.',
      },
      exchange: {
        description:
          'Kullanıcı deneyimine odaklanan bir kripto para borsası platformu.',
      },
      idoLaunchpad: {
        description:
          'Yeni kripto para projeleri için Initial DEX Offering (IDO) platformu.',
      },
      nftMarketplace: {
        description:
          'Dijital sanat, koleksiyon ürünleri ve sanal gayrimenkul için NFT pazaryeri.',
      },
    },
  },

  experience: {
    heading: 'İş Deneyimi',
    content:
      'Gerçek sistemler geliştirdiğim, iyileştirdiğim ve sürdürdüğüm profesyonel roller ve ürün ortamları.',
    items: {
      fline9: {
        role: 'Full Stack Developer',
        bullets: [
          'Görmek Lazım ile aynı şirket bünyesindeki kardeş ürün: aylık 3.500+ aktif kullanıcıya sahip, araba ve motosiklet tutkunlarına yönelik gerçek zamanlı sosyal ağ (iOS/Android); üç kişilik ekipte geliştiriyoruz.',
          'Web sitesinin büyük kısmını Next.js ve React ile geliştirdim: video akışı, profil ve gönderi sayfaları, blog, 9 dil desteği ve arama motoru optimizasyonu (SEO).',
          "Yönetim panelinin istatistik, kullanıcı analizi ve uygulama mağazası takip ekranlarını ve bu ekranları besleyen API'leri geliştirdim.",
        ],
      },
      gormekLazim: {
        role: 'Full Stack Developer',
        bullets: [
          'Pazaryeri, ikinci el, takas, mezat ve zanaat olmak üzere 5 platformu ve 4 uygulamayı (API, müşteri sitesi, satıcı paneli, yönetim paneli) kapsayan, 7.500+ kayıtlı kullanıcıya sahip Görmek Lazım ekosisteminde backend tarafının temel geliştiricilerinden biriyim.',
          "50'den fazla backend modülünü sıfırdan tasarlayıp geliştirdim: ikinci el, takas ve zanaat platformlarının sipariş, iade ve pazarlık akışları; influencer ve ajans iş birliği sistemi; komisyon, fatura ve hak ediş süreçlerini kapsayan finans altyapısı.",
          'Takas ve mezat için gerçek zamanlı mesajlaşma altyapısını kurdum; sürekli sorgulama yapan eski yapıyı anlık iletim yapan bir yapıya taşıyarak sunucu yükünü azalttım ve mesaj kayıplarını giderdim.',
          'iyzico ödemelerini sipariş kalemleriyle eşleştiren mutabakat sistemini kurdum; hak ediş rapor sorgularını mağaza sayısı arttıkça yavaşlamayacak şekilde optimize ettim ve Trendyol entegrasyonunu sıfır veri kaybıyla yeni API sürümüne taşıdım.',
          "Yeni özellikleri API'den yönetim, satıcı ve müşteri arayüzlerine kadar uçtan uca teslim ettim: influencer yönetimi, muhasebe ekranları, il bazlı sipariş haritası ve yapay zekâ ile ürün içeriği üretimi.",
        ],
      },
      balanceNetwork: {
        role: 'Backend Developer',
        bullets: [
          'Exchange V2 (Java, Spring Boot): OKX entegrasyonlu alım satım emirlerini, kripto dönüştürme, para yatırma ve çekme işlemlerini, komisyon hesaplamasını ve iki adımlı doğrulama dâhil güvenlik özelliklerini geliştirdim.',
          'Exchange V3 (NestJS): Borsanın mikroservis mimarisine taşınmasında görev aldım; emir eşleştirme motorunu, 3 blokzincir ağında (Ethereum, BSC, Arbitrum) para yatırma ve çekme servislerini ve canlı piyasa verisi akışını geliştirdim.',
          'Yönetim panelini React ile sıfırdan geliştirdim ve canlı destek sisteminin backend tarafını yazdım.',
          'OpenAI kullanan iki yapay zekâ ürününün backend tarafını tek başıma geliştirdim: 100 soruluk bir testten (RIASEC, MBTI, Kolb) kişiye özel kariyer raporu üreten Arti Career ve çok dilli ilişki analizi uygulaması AI Love.',
        ],
      },
    },
  },

  contact: {
    heading: 'İletişime Geçin',
    content:
      'Aklınızda bir fikir, pozisyon ya da proje mi var? Bana doğrudan ulaşın ya da buradan mesaj gönderin.',
    cardTitle: 'Birlikte sağlam bir şey inşa edelim',
    cardText:
      'Yazılım fırsatlarına, iş birliklerine ve ürün görüşmelerine açığım. Bana doğrudan şu adresten ulaşabilirsiniz:',
    facts: [
      'İstanbul, Türkiye',
      'Tam zamanlı pozisyonlara açık',
      'Uzaktan, hibrit veya ofisten',
    ],
    copyEmail: 'E-posta adresini kopyala',
    copied: 'E-posta adresi kopyalandı!',
    emailPlaceholder: 'E-posta adresiniz',
    messagePlaceholder: 'Projenizden bahsedin ya da mesajınızı yazın',
    send: 'Mesaj gönder',
    errors: {
      emailRequired: 'E-posta adresi gerekli',
      emailInvalid: 'Geçerli bir e-posta adresi girin',
      messageRequired: 'Mesaj gerekli',
    },
    success: 'E-posta başarıyla gönderildi!',
    failure: 'Bir şeyler ters gitti!',
  },

  footer: {
    crafted: 'Özenle hazırlandı.',
  },
};
