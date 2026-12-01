import type { Locale } from '../i18n/content';

export interface HackathonLink {
  label: string;
  href: string;
  icon: string; // Material Symbols name
}

export interface HackathonEntry {
  id: string;
  hackathon: string; // event name
  date: string; // e.g. "2026-10"
  placement?: string; // e.g. "1st Place — AI Track"
  title: string; // project title
  tagline: string;
  description: string[]; // paragraphs shown in the detail view
  tags: string[];
  youtubeId?: string; // embedded in the detail view
  image?: string; // shown inside the hero eye when this is the newest entry (about 11:6, subject centred)
  links: HackathonLink[];
  // Turkish text; anything left out falls back to the English above.
  tr?: Partial<Pick<HackathonEntry, 'hackathon' | 'placement' | 'title' | 'tagline' | 'description' | 'tags' | 'links'>>;
}

export const localize = (h: HackathonEntry, locale: Locale): HackathonEntry => (locale === 'tr' ? { ...h, ...h.tr } : h);

// Language of the event name, so CSS uppercase uses the right rules (i/İ).
export const eventLang = (h: HackathonEntry, locale: Locale): Locale => (locale === 'tr' && h.tr?.hackathon ? 'tr' : 'en');

// Newest first. The section shows the most recent entries; older ones stay in the archive link.
export const hackathons: HackathonEntry[] = [
  {
    id: 'weownfeed',
    hackathon: 'Nebius × NVIDIA Global AI Hackathon',
    date: '2026',
    placement: 'Track: Best Apps & Agents',
    title: 'WeOwnFeed',
    tagline: 'Own your feed. Every story, with receipts. An algorithm-free, demand-driven personal news intelligence platform powered by NVIDIA Nemotron-3, Nebius Token Factory and Tavily.',
    description: [
      'Modern news is broken: social feeds optimize for outrage, RSS readers track blogs instead of the topics you care about, wire syndication creates an illusion of consensus, and LLM summaries invent quotes with zero provenance.',
      'WeOwnFeed lets you build a personal feed from 7 categories, 66 subtopics, custom entity follows, RSS-less websites and a natural-language “why I read news” intent. Every clustered story comes with Receipts: wire duplicates are collapsed into a single origin, claims are probed from three angles via Tavily, and every quote must appear verbatim in the retrieved source — otherwise it is dropped.',
      'A two-tier NVIDIA Nemotron-3 pipeline on Nebius Token Factory handles summaries, taxonomy tagging, multi-source synthesis and daily digests. All five Tavily endpoints (Search, Extract, Map, Crawl, Research) replace a brittle 1,480-line scraper, while 3-way hybrid RRF search over pgvector and EMA vector personalization shape each user’s feed.',
    ],
    tags: ['NVIDIA Nemotron-3', 'Nebius Token Factory', 'Tavily', 'FastAPI', 'PostgreSQL + pgvector', 'Flutter'],
    youtubeId: 'pBR2M1FqAE0',
    image: '/assets/images/projects/weownfeed-lens.webp',
    links: [
      { label: 'Live demo', href: 'https://weownfeed.vercel.app/', icon: 'open_in_new' },
      { label: 'GitHub', href: 'https://github.com/WeOwnVision/WeOwnFeed', icon: 'code' },
      { label: 'Pitch video', href: 'https://www.youtube.com/watch?v=pBR2M1FqAE0', icon: 'play_circle' },
    ],
    tr: {
      placement: 'Kategori: En İyi Uygulamalar ve Ajanlar',
      tagline: 'Akışın senin olsun. Her haber kanıtıyla. NVIDIA Nemotron-3, Nebius Token Factory ve Tavily ile çalışan, algoritma dayatmayan, senin taleplerine göre şekillenen kişisel haber platformu.',
      description: [
        'Günümüzde haber takibi sorunlu: sosyal medya akışları öfkeyi öne çıkarıyor, RSS okuyucular ilgilendiğin konuları değil blogları izliyor, aynı ajans haberinin çoğaltılması görüş birliği varmış izlenimi yaratıyor, yapay zeka özetleri ise kaynağı olmayan alıntılar uyduruyor.',
        'WeOwnFeed ile 7 kategori, 66 alt konu, takip ettiğin kişi ve kurumlar, RSS’i olmayan siteler ve kendi cümlelerinle yazdığın “neden haber okuyorum” niyetinden kişisel bir akış kurarsın. Kümelenen her haber kanıtlarıyla gelir: aynı ajans haberinin kopyaları tek kaynakta toplanır, iddialar Tavily ile üç açıdan araştırılır ve her alıntının kaynakta birebir geçmesi gerekir; geçmiyorsa çıkarılır.',
        'Nebius Token Factory üzerinde çalışan iki katmanlı NVIDIA Nemotron-3 hattı özetleri, konu etiketlerini, çok kaynaklı sentezi ve günlük bültenleri üretir. Beş Tavily servisinin tamamı (Search, Extract, Map, Crawl, Research) 1.480 satırlık kırılgan bir veri kazıyıcının yerini alır; pgvector üzerinde üç yönlü hibrit RRF araması ve EMA vektör kişiselleştirmesi her kullanıcının akışını şekillendirir.',
      ],
      links: [
        { label: 'Canlı demo', href: 'https://weownfeed.vercel.app/', icon: 'open_in_new' },
        { label: 'GitHub', href: 'https://github.com/WeOwnVision/WeOwnFeed', icon: 'code' },
        { label: 'Tanıtım videosu', href: 'https://www.youtube.com/watch?v=pBR2M1FqAE0', icon: 'play_circle' },
      ],
    },
  },
  {
    id: 'teknofest-aviation-ai',
    hackathon: 'TEKNOFEST 2026',
    date: '2026-06',
    placement: 'Stage 1 passed',
    title: 'Artificial Intelligence in Aviation',
    tagline: 'Teaching aircraft to see. We successfully completed the first stage of the TEKNOFEST Artificial Intelligence in Aviation Competition and advanced to the second.',
    description: [
      'The TEKNOFEST Artificial Intelligence in Aviation Competition looks for innovative solutions to problems the aviation sector may face. Teams work with the images from an aircraft’s ground-facing camera and build the algorithms that make sense of them.',
      'There are three missions. Object detection finds vehicles, people and the parking and landing areas of flying cars and flying ambulances, and decides whether a landing area is suitable. Position estimation works out where the aircraft is from images alone when its positioning system fails. Image matching finds reference objects the system has never seen before, even from another camera, angle or altitude.',
      'Our Preliminary Design Report passed the jury’s evaluation, so we completed the first stage and moved on to the second, the Online Competition Simulation. Along the way we developed our own algorithms for all three missions, prepared labelled datasets and trained our models.',
    ],
    tags: ['Object detection', 'Visual odometry', 'Visual SLAM', 'One-shot detection', 'Aviation AI'],
    links: [
      { label: 'LinkedIn announcement', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7475462043622588418', icon: 'campaign' },
    ],
    tr: {
      placement: '1. aşama tamamlandı',
      title: 'Havacılıkta Yapay Zeka',
      tagline: 'Hava araçlarına görmeyi öğretiyoruz. TEKNOFEST Havacılıkta Yapay Zeka Yarışması’nın ilk aşamasını başarıyla tamamlayarak ikinci aşamaya geçtik.',
      description: [
        'TEKNOFEST Havacılıkta Yapay Zeka Yarışması, havacılık sektöründe karşılaşılabilecek sorunlara yenilikçi çözümler sunmayı hedefler. Takımlar, hava aracının yere bakan kamerasından gelen görüntülerle çalışır ve bu görüntüleri anlamlandıran algoritmalar geliştirir.',
        'Yarışmada üç görev var. Nesne tespiti; taşıtları, insanları, uçan araba park alanlarını ve uçan ambulans iniş alanlarını bulur, alanın inişe uygun olup olmadığına karar verir. Pozisyon kestirimi, konumlama sistemi devre dışı kaldığında aracın nerede olduğunu yalnızca görüntüden hesaplar. Görüntü eşleme ise sistemin daha önce hiç görmediği referans nesneleri farklı kamera, açı ya da irtifadan bile bulur.',
        'Ön Tasarım Raporumuz jüri değerlendirmesini geçti; böylece ilk aşamayı tamamlayıp ikinci aşama olan Çevrim İçi Yarışma Simülasyonu’na geçtik. Bu süreçte üç görev için de özgün algoritmalar geliştirdik, etiketli veri setleri hazırladık ve modellerimizi eğittik.',
      ],
      tags: ['Nesne tespiti', 'Görsel odometri', 'Görsel SLAM', 'Tek örnekle tespit', 'Havacılıkta yapay zeka'],
      links: [
        { label: 'LinkedIn duyurusu', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7475462043622588418', icon: 'campaign' },
      ],
    },
  },
  {
    id: 'wayfinder',
    hackathon: 'Hackathon project',
    date: '2026-05',
    title: 'WayFinder',
    tagline: 'Eyes for the path ahead. A mobile app that helps visually impaired people follow pedestrian paths, using computer vision on the phone camera.',
    description: [
      'For a visually impaired pedestrian, a parked bicycle, a bench or a person standing still can block the way without warning. A cane only finds an obstacle once it is within reach.',
      'WayFinder turns the phone camera into a guide. It recognises what is ahead on the pedestrian path in real time, estimates how far away it is and works out whether it is to the left, straight ahead or to the right.',
      'The result is turned into short spoken directions such as “Left, 2 metres, bench”. The closest obstacles come first, and anything dangerously near interrupts with an immediate warning. Object detection runs on YOLO inside a Flutter app, with a Django Channels backend for processing frames over WebSocket.',
    ],
    tags: ['Computer vision', 'YOLO', 'Flutter', 'Django Channels', 'OpenCV', 'Accessibility'],
    links: [
      { label: 'GitHub', href: 'https://github.com/cankurt225/WayFinder', icon: 'code' },
    ],
    tr: {
      hackathon: 'Hackathon projesi',
      tagline: 'Önündeki yolu gören göz. Görme engellilerin yaya yolunu takip etmesine yardımcı olan, telefon kamerasında görüntü işleme ile çalışan mobil uygulama.',
      description: [
        'Görme engelli bir yaya için park edilmiş bir bisiklet, bir bank ya da öylece duran biri, hiç beklenmedik anda yolu kapatabilir. Baston ise engeli ancak yakınına gelince fark ettirir.',
        'WayFinder, telefon kamerasını bir rehbere dönüştürür. Yaya yolunda önünde ne olduğunu gerçek zamanlı tanır, ne kadar uzakta olduğunu tahmin eder ve solda mı, önde mi, sağda mı olduğunu belirler.',
        'Sonuç, “Solda 2 metre bank” gibi kısa sesli yönlendirmelere dönüşür. En yakın engeller önce söylenir; tehlikeli derecede yakın bir engel varsa konuşma kesilir ve hemen uyarı verilir. Nesne tespiti, Flutter uygulamasının içinde YOLO ile çalışır; Django Channels ile yazılan sunucu da görüntüleri WebSocket üzerinden işler.',
      ],
      tags: ['Görüntü işleme', 'YOLO', 'Flutter', 'Django Channels', 'OpenCV', 'Erişilebilirlik'],
    },
  },
];
