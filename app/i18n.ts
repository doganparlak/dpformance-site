// app/i18n.ts
export type Lang = 'en' | 'tr';

export const I18N = {
  en: {
    nav: {
      about: 'About Us',
      founder: 'Founder',
      consultancy: 'Consultancy',
      works: 'Selected Works',
      contact: 'Contact',
    },
    hero: {
      line1: 'Unlock the Power of',
      line2: 'Football Intelligence',
      desc:
        'DPformance is a data-driven consultancy providing advanced football analytics and insights to support smarter understanding, communication, and strategy across the game.',
      cta: 'Learn More',
      ctaAria: 'Learn more about our services',
    },
    founder: {
      role: 'Data Scientist',
      education: 'Education',
      degree: 'After a BSc in Electrical and Electronics Engineering, Dogan earned an MSc in Computer Science at the University of Zurich.',
      focus: 'Major in Data Science · Minor in Banking and Finance',
      experience: 'Professional background',
      background: 'Before founding DPformance, Dogan worked as an AI engineer. He now advises clients on football analytics and is a co-founder of ScoutWise, a football analysis platform.',
    },
    consultancy: {
      title: 'Consultancy',
      intro1:
        'We deliver tailored data solutions and football analytics to enhance performance, scouting, and tactical understanding for clubs, analysts, and organizations.',
      intro2:
        'Our work draws on a wide range of data types — including tracking data, event data, and competition data — and is shaped by the specific structures, technologies, and objectives of each client.',
      servicesLead: 'Some of our services include:',
      cards: {
        gather: {
          title: 'Data Gathering & Integration',
          desc:
            'Gather, preprocess, and maintain datasets, including assistance with selecting suppliers that best fit specific needs, ensuring smooth integration and readiness for analysis.',
        },
        tactical: {
          title: 'Tactical & Performance Intelligence',
          desc:
            'Comprehensive evaluations of team and player performance using advanced metrics and multi-source data integration.',
        },
        scouting: {
          title: 'Scouting & Recruitment Support',
          desc:
            'Data-informed profiling and benchmarking to assist clubs and agencies in making informed recruitment decisions.',
        },
        dashboards: {
          title: 'Custom Dashboards & Reporting',
          desc:
            'Interactive dashboards and automated reports tailored to your operational needs, powered by integrated data pipelines.',
        },
        rnd: {
          title: 'Research & Development',
          desc:
            'Development of state-of-the-art approaches aimed at improving football analysis through advanced techniques and innovative methodologies.',
        },
        coach: {
          title: 'Coach Identification & Evaluation',
          desc:
            'Analytical profiling and assessment of coaching staff to support recruitment, development, and strategic alignment within football organizations.',
        },
      },
    },
    scoutwise: {
      badge: 'Web · iOS · Android',
      title: 'From player discovery to match preparation',
      stats: ['120+ leagues', '60,000+ players', '180+ metrics'],
      features: [
        { title: 'Player discovery and fit', text: 'Describe your ideal player to ScoutWise Assistant. Compare candidates in the Player Pool and assess their fit for your team, league and tactics.' },
        { title: 'Enterprise portal', text: 'Review player, team and coach reports. Compare how opponents play across leagues and share your analysis through the Report Center.' },
        { title: 'Tactic Board', text: 'Animate player runs and ball movement. Export your match plan as a video to share with your coaching staff.' },
        { title: 'ScoutWise Mobile', text: 'Follow players and teams on iOS and Android. Compare performances, build portfolios and read pre-match and post-match reports.' },
        { title: 'Individual access', text: 'Create an account and verify your email to start with 5 free analyses. Buy additional analysis packs directly in the portal.' },
      ],
      cta: 'Explore ScoutWise.ai',
    },
    contact: {
      title: 'Get In Touch',
      subtitle: 'Reach out to discuss how DPformance can assist your team.',
      form: {
        name: 'Name',
        email: 'E-mail',
        phone: 'Phone',
        message: 'Message',
        namePh: 'Your full name',
        emailPh: 'E-mail',
        phonePh: 'Phone number',
        msgPh: 'Your message here...',
        send: 'Send Message',
        sending: 'Sending...',
        success: "Thank you for contacting us! We'll get back to you soon.",
        error: 'Something went wrong. Please try again.',
      },
    },
    footer: {
      rights: 'All rights reserved.',
      backTop: 'Back to top',
    },
    langToggle: {
      tr: 'TR',
      en: 'EN',
      aria: 'Switch language',
    },
    meta: {
      title: 'Unlock the Power of Football Intelligence | DPformance',
      desc:
        'DPformance is a data-driven consultancy providing advanced football analytics and insights to support smarter understanding, communication, and strategy across the game. Founded by Dogan Parlak, MSc in Computer Science and expert in football data science.',
      ogDesc:
        'DPformance is a data-driven consultancy providing advanced football analytics and insights to support smarter understanding, communication, and strategy across the game.',
      twitterDesc:
        'DPformance is a data-driven consultancy providing advanced football analytics and insights.',
    },
    works: {
      badge: 'Previous Works',
      title: 'Selected Work',
      subtitle:
        'A collection of UEFA & FIFA projects, academic research, and independent projects.',
      tabs: {
        uefa: 'UEFA',
        fifa: 'FIFA',
        academic: 'Academy R&D',
        independent: 'Independent Projects',
      },
      empty: {
        default: 'No items yet.',
        independent: 'No independent projects yet.',
      },
      readMore: 'Read more',
      viewPdf: 'View PDF',
      more: 'more',
      openMedia: 'Open media {n}',
      lightbox: {
        close: 'Close gallery',
        prev: 'Previous',
        next: 'Next',
        thumb: 'Thumbnail {n}',
      },
      items: {
        uefa: {
          operations: {
            title: 'Football Data Operations – UEFA Performance Analysis Department',
            p1: 'DPformance provides ongoing consultancy to UEFA’s Performance Analysis Department on football data operations.',
            duration: '2+ years · Ongoing',
          },
          workload: {
            title: 'Player Workload Analysis – UEFA Intelligence Centre',
            p1: 'Integrated Transfermarkt, OPTA, and UEFA’s FAME data to analyze multi-season player workload.',
          },
          tech: {
            title: 'Technical Metric Implementation – UEFA Performance Analysis Department',
            p1: 'Developed methodologies and automated core performance metrics from UEFA tracking and event data.',
          },
        },
        fifa: {
          efi: {
            title: 'An Open-Source Implementation of FIFA’s Enhanced Football Intelligence',
            p1: 'Open-source implementation of FIFA’s E.F.I. metrics.',
          },
        },
        academic: {
          shapeGraphs: {
            title: 'Shape Graphs and Tactical Inference',
            p1: 'Introduced shape graphs to capture formations frame-by-frame.',
          },
          clustering: {
            title: 'Clustering Passing Patterns',
            p1: 'Clustering passing patterns by building spatial networks.',
          },
        },
        independent: {
          cornerKicks: {
            title: 'Corner Kick Strategy Identification',
            p1: 'DPformance analysed player movement during corner kicks to identify recurring routines and tactical patterns.',
          },
        },
      },
    },
  },

  tr: {
    nav: {
      about: 'Hakkımızda',
      founder: 'Kurucu',
      consultancy: 'Danışmanlık',
      works: 'Seçilmiş İşler',
      contact: 'İletişim',
    },
    hero: {
      line1: 'Futbol',
      line2: 'Verisinin Gücünü Açığa Çıkarın',
      desc:
        'DPformance; futbol analitiği ve ileri veri içgörüleriyle, oyunu daha iyi anlama, anlatma ve strateji üretme süreçlerini güçlendiren veri odaklı bir danışmanlık firmasıdır.',
      cta: 'Detayları Gör',
      ctaAria: 'Hizmetlerimiz hakkında daha fazla bilgi edinin',
    },
    founder: {
      role: 'Veri Bilimci',
      education: 'Eğitim',
      degree: 'Elektrik-Elektronik Mühendisliği lisansının ardından Zürih Üniversitesi’nde Bilgisayar Bilimleri yüksek lisansını tamamladı.',
      focus: 'Veri Bilimi ana dalı · Bankacılık ve Finans yan dalı',
      experience: 'Mesleki deneyim',
      background: 'DPformance’ı kurmadan önce yapay zekâ mühendisi olarak çalıştı. Bugün futbol analitiği alanında danışmanlık veriyor. Aynı zamanda futbol analiz platformu ScoutWise’ın kurucu ortağı.',
    },
    consultancy: {
      title: 'Danışmanlık',
      intro1:
        'Kulüpler, analistler ve kurumlar için performans, scouting ve taktik anlayışı geliştiren, ihtiyaca özel veri çözümleri ve futbol analitiği sunuyoruz.',
      intro2:
        'Çalışmalarımız; takip (tracking), olay (event) ve organizasyon (competition) verileri dahil birçok veri türüne dayanır ve her müşterinin hedefleri, yapısı ve teknolojilerine göre şekillenir.',
      servicesLead: 'Sunduğumuz hizmetlerden bazıları:',
      cards: {
        gather: {
          title: 'Veri Toplama & Entegrasyon',
          desc:
            'Veri setlerini toplama, ön işleme ve sürdürülebilir şekilde yönetme; ihtiyaçlara uygun tedarikçi seçimi ve analiz için sorunsuz entegrasyon desteği.',
        },
        tactical: {
          title: 'Taktik & Performans Zekâsı',
          desc:
            'Gelişmiş metrikler ve çok kaynaklı veri entegrasyonu ile takım ve oyuncu performansının kapsamlı değerlendirilmesi.',
        },
        scouting: {
          title: 'Scouting & Transfer Desteği',
          desc:
            'Transfer kararlarını desteklemek için veri temelli profil çıkarımı ve karşılaştırmalı benchmark analizleri.',
        },
        dashboards: {
          title: 'Özel Panolar & Raporlama',
          desc:
            'Entegre veri hatlarıyla desteklenen, operasyonel ihtiyaçlarınıza göre tasarlanmış interaktif panolar ve otomatik raporlar.',
        },
        rnd: {
          title: 'Ar-Ge',
          desc:
            'İleri teknikler ve yenilikçi yöntemlerle futbol analizini geliştirmeye yönelik güncel yaklaşımların geliştirilmesi.',
        },
        coach: {
          title: 'Antrenör Bulma & Değerlendirme',
          desc:
            'Futbol organizasyonlarında oyuncu keşfi, gelişim ve stratejik uyumu desteklemek için teknik ekip analitiği ve değerlendirme.',
        },
      },
    },
    scoutwise: {
      badge: 'Web · iOS · Android',
      title: 'Oyuncu keşfinden maç hazırlığına',
      stats: ['120+ lig', '60.000+ oyuncu', '180+ metrik'],
      features: [
        { title: 'Oyuncu keşfi ve uyum', text: 'ScoutWise Asistan’a aradığınız profili tarif edin. Oyuncu Havuzu’ndaki adayları karşılaştırın, takıma, lige ve stratejiye uyumlarını inceleyin.' },
        { title: 'Enterprise portalı', text: 'Oyuncu, takım ve teknik direktör raporlarını inceleyin. Rakibin oyun tarzını lig verileriyle karşılaştırın, analizlerinizi Rapor Merkezi’nden paylaşın.' },
        { title: 'Taktik Tahtası', text: 'Oyuncu ve top hareketlerini canlandırın. Maç planınızı video olarak dışa aktarıp ekibinizle paylaşın.' },
        { title: 'ScoutWise Mobil', text: 'iOS ve Android’de oyuncu ve takımları takip edin. Performansları karşılaştırın, portföy oluşturun ve maç öncesi ve sonrası raporlarını okuyun.' },
        { title: 'Bireysel erişim', text: 'Hesabınızı oluşturup e-posta adresinizi doğrulayarak 5 ücretsiz analiz hakkıyla başlayın. Ek analiz paketlerini doğrudan portaldan satın alın.' },
      ],
      cta: 'ScoutWise.ai’ı keşfet',
    },
    contact: {
      title: 'İletişime Geçin',
      subtitle: 'DPformance’ın ekibinize nasıl katkı sağlayabileceğini konuşalım.',
      form: {
        name: 'İsim',
        email: 'E-posta',
        phone: 'Telefon',
        message: 'Mesaj',
        namePh: 'İsminiz',
        emailPh: 'E-posta',
        phonePh: 'Telefon numarası',
        msgPh: 'Mesajınız...',
        send: 'Gönder',
        sending: 'Gönderiliyor...',
        success: 'Mesajınız için teşekkürler! En kısa sürede dönüş yapacağız.',
        error: 'Bir hata oluştu. Lütfen tekrar deneyin.',
      },
    },
    footer: {
      rights: 'Tüm hakları saklıdır.',
      backTop: 'Yukarı çık',
    },
    langToggle: {
      tr: 'TR',
      en: 'EN',
      aria: 'Dili değiştir',
    },
    meta: {
      title: 'Futbol Zekâsının Gücünü Açığa Çıkarın | DPformance',
      desc:
        'DPformance; futbol analitiği ve ileri veri içgörüleriyle, oyunu daha iyi anlama, anlatma ve strateji üretme süreçlerini güçlendiren veri odaklı bir danışmanlıktır. Kurucusu Dogan Parlak, Bilgisayar Bilimleri (MSc) ve futbol veri bilimi uzmanıdır.',
      ogDesc:
        'DPformance; futbol analitiği ve ileri veri içgörüleriyle, oyunu daha iyi anlama, anlatma ve strateji üretme süreçlerini güçlendiren veri odaklı bir danışmanlıktır.',
      twitterDesc:
        'DPformance; futbol analitiği ve ileri veri içgörüleri sunan veri odaklı bir danışmanlıktır.',
    },
    works: {
      badge: 'Önceki Çalışmalar',
      title: 'Seçilmiş Çalışmalar',
      subtitle: 'UEFA & FIFA projeleri, akademik araştırmalar ve bağımsız projelerden bir seçki.',
      tabs: {
        uefa: 'UEFA',
        fifa: 'FIFA',
        academic: 'Akademi Ar-Ge',
        independent: 'Bağımsız Projeler',
      },
      empty: {
        default: 'Henüz içerik yok.',
        independent: 'Henüz bağımsız proje yok.',
      },
      readMore: 'Detaylar',
      viewPdf: 'PDF Görüntüle',
      more: 'daha',
      openMedia: '{n}. medyayı aç',
      lightbox: {
        close: 'Galeriyi kapat',
        prev: 'Önceki',
        next: 'Sonraki',
        thumb: '{n}. küçük görsel',
      },
      items: {
        uefa: {
          operations: {
            title: 'Futbol Veri Operasyonları – UEFA Performans Analiz Departmanı',
            p1: 'DPformance, UEFA Performans Analiz Departmanı’na futbol verilerinin yönetimi ve işlenmesi konusunda danışmanlık veriyor.',
            duration: '2+ yıl · Devam ediyor',
          },
          workload: {
            title: 'Oyuncu İş Yükü Analizi – UEFA Araştırma ve Analiz Merkezi',
            p1: 'Transfermarkt, OPTA ve UEFA FAME verilerini entegre ederek çok sezonlu oyuncu iş yükünü analiz etti.',
          },
          tech: {
            title: 'Metrik Otomatizasyonu – UEFA Performans Analiz Departmanı',
            p1: 'UEFA tracking ve event verilerinden performans metriklerini otomatikleştiren yöntemler geliştirdi.',
          },
        },
        fifa: {
          efi: {
            title: 'FIFA’nın Gelişmiş Futbol Analitiği (EFI) Metrikleri için Açık Kaynak Uygulama',
            p1: 'FIFA’nın EFI metriklerini hesaplayan açık kaynaklı bir uygulama geliştirildi.',
          },
        },
        academic: {
          shapeGraphs: {
            title: 'Diziliş Grafikleri ve Taktik Çıkarım',
            p1: 'Takım dizilişlerini kare kare incelemek için oyuncuların konumsal ilişkilerini gösteren diziliş grafikleri geliştirildi.',
          },
          clustering: {
            title: 'Pas Örüntülerini Kümeleme',
            p1: 'Mekânsal ağlar oluşturarak pas örüntülerini kümeledi.',
          },
        },
        independent: {
          cornerKicks: {
            title: 'Korner Stratejisi Tanımlama',
            p1: 'DPformance, kornerlerdeki oyuncu hareketlerini inceleyerek tekrarlanan organizasyonları ve taktik tercihleri belirledi.',
          },
        },
      },
    },
  },
} as const;

export const DEFAULT_LANG: Lang = 'en';
export const LANG_STORAGE_KEY = 'dp_lang';

export function isLang(x: unknown): x is Lang {
  return x === 'en' || x === 'tr';
}

export function getStrings(lang: Lang) {
  return I18N[lang];
}
