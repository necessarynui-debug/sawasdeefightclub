import fs from 'node:fs';
import path from 'node:path';

const baseUrl = 'https://sawasdeefightclub.com';
const today = '2026-07-09';

const languages = [
  { code: 'en', label: 'English', htmlLang: 'en', title: 'Muay Thai Training Camps in Thailand', description: 'Find Muay Thai training camps in Thailand with packages, accommodation, airport transfer, flights, insurance, tours, and beginner-friendly guides.', cta: 'Find camps', register: 'Register your Muay Thai camp', headline: 'Train Muay Thai in Thailand with confidence.', sub: 'Compare camps, training packages, accommodation, flights, airport transfer, insurance, and Thailand travel experiences in one clean platform.', guide: 'Guide', faq: 'FAQ', contact: 'Contact', nav: ['Home','Muay Thai Camps','Hotels','Flights','Transfer','Insurance','Tours','Blog / Guide','FAQ','Contact'], questions: ['What is the best Muay Thai camp in Thailand?','How much does Muay Thai training in Thailand cost?','Can beginners join Muay Thai camps in Thailand?','Do Muay Thai camps in Thailand provide accommodation?','Can foreigners fight in Thailand?'] },
  { code: 'de', label: 'Deutsch', htmlLang: 'de', title: 'Muay Thai Trainingscamps in Thailand', description: 'Finde Muay Thai Camps in Thailand mit Training, Unterkunft, Flughafentransfer, Flügen, Versicherung und Guides für Anfänger.', cta: 'Camps finden', register: 'Muay Thai Camp registrieren', headline: 'Trainiere Muay Thai in Thailand mit Vertrauen.', sub: 'Vergleiche Camps, Trainingspakete, Unterkunft, Flüge, Transfers, Versicherung und Thailand-Erlebnisse an einem Ort.', guide: 'Guide', faq: 'FAQ', contact: 'Kontakt', nav: ['Home','Muay Thai Camps','Hotels','Flüge','Transfer','Versicherung','Touren','Blog / Guide','FAQ','Kontakt'], questions: ['Welches ist das beste Muay Thai Camp in Thailand?','Wie viel kostet Muay Thai Training in Thailand?','Können Anfänger in Thailand Muay Thai trainieren?','Bieten Muay Thai Camps in Thailand Unterkunft an?','Können Ausländer in Thailand kämpfen?'] },
  { code: 'fr', label: 'Français', htmlLang: 'fr', title: 'Camps de Muay Thai en Thaïlande', description: 'Trouvez des camps de Muay Thai en Thaïlande avec entraînement, hébergement, transfert aéroport, vols, assurance et guides débutants.', cta: 'Trouver des camps', register: 'Inscrire votre camp', headline: 'Entraînez-vous au Muay Thai en Thaïlande en confiance.', sub: 'Comparez les camps, forfaits, hébergements, vols, transferts, assurance et expériences en Thaïlande.', guide: 'Guide', faq: 'FAQ', contact: 'Contact', nav: ['Accueil','Camps Muay Thai','Hôtels','Vols','Transfert','Assurance','Tours','Blog / Guide','FAQ','Contact'], questions: ['Quel est le meilleur camp de Muay Thai en Thaïlande ?','Combien coûte un entraînement de Muay Thai en Thaïlande ?','Les débutants peuvent-ils rejoindre un camp en Thaïlande ?','Les camps proposent-ils un hébergement ?','Les étrangers peuvent-ils combattre en Thaïlande ?'] },
  { code: 'es', label: 'Español', htmlLang: 'es', title: 'Campamentos de Muay Thai en Tailandia', description: 'Encuentra campamentos de Muay Thai en Tailandia con entrenamiento, alojamiento, traslado al aeropuerto, vuelos, seguro y guías.', cta: 'Buscar campamentos', register: 'Registrar tu campamento', headline: 'Entrena Muay Thai en Tailandia con confianza.', sub: 'Compara campamentos, paquetes, alojamiento, vuelos, traslados, seguros y experiencias de viaje en Tailandia.', guide: 'Guía', faq: 'FAQ', contact: 'Contacto', nav: ['Inicio','Campamentos','Hoteles','Vuelos','Traslado','Seguro','Tours','Blog / Guía','FAQ','Contacto'], questions: ['¿Cuál es el mejor campamento de Muay Thai en Tailandia?','¿Cuánto cuesta entrenar Muay Thai en Tailandia?','¿Pueden los principiantes entrenar en Tailandia?','¿Los campamentos ofrecen alojamiento?','¿Pueden pelear extranjeros en Tailandia?'] },
  { code: 'it', label: 'Italiano', htmlLang: 'it', title: 'Camp di Muay Thai in Thailandia', description: 'Trova camp di Muay Thai in Thailandia con allenamento, alloggio, transfer aeroportuale, voli, assicurazione e guide.', cta: 'Trova camp', register: 'Registra il tuo camp', headline: 'Allenati Muay Thai in Thailandia con sicurezza.', sub: 'Confronta camp, pacchetti, alloggi, voli, transfer, assicurazione ed esperienze in Thailandia.', guide: 'Guida', faq: 'FAQ', contact: 'Contatto', nav: ['Home','Camp Muay Thai','Hotel','Voli','Transfer','Assicurazione','Tour','Blog / Guida','FAQ','Contatto'], questions: ['Qual è il miglior camp di Muay Thai in Thailandia?','Quanto costa allenarsi in Thailandia?','I principianti possono allenarsi nei camp?','I camp offrono alloggio?','Gli stranieri possono combattere in Thailandia?'] },
  { code: 'ru', label: 'Русский', htmlLang: 'ru', title: 'Лагеря Муай Тай в Таиланде', description: 'Найдите лагеря Муай Тай в Таиланде: тренировки, проживание, трансфер, перелеты, страховка и гиды для новичков.', cta: 'Найти лагеря', register: 'Зарегистрировать лагерь', headline: 'Тренируйтесь Муай Тай в Таиланде уверенно.', sub: 'Сравните лагеря, пакеты тренировок, проживание, перелеты, трансфер, страховку и путешествия по Таиланду.', guide: 'Гид', faq: 'FAQ', contact: 'Контакт', nav: ['Главная','Лагеря','Отели','Рейсы','Трансфер','Страховка','Туры','Блог / Гид','FAQ','Контакт'], questions: ['Какой лучший лагерь Муай Тай в Таиланде?','Сколько стоит тренировка Муай Тай в Таиланде?','Можно ли новичкам тренироваться в Таиланде?','Есть ли проживание в лагерях?','Могут ли иностранцы выступать в Таиланде?'] },
  { code: 'ja', label: '日本語', htmlLang: 'ja', title: 'タイのムエタイキャンプ', description: 'タイのムエタイキャンプを検索。トレーニング、宿泊、空港送迎、航空券、保険、初心者向けガイドを比較できます。', cta: 'キャンプを探す', register: 'キャンプを登録', headline: 'タイで本場のムエタイを安心して体験。', sub: 'キャンプ、練習プラン、宿泊、航空券、送迎、保険、タイ旅行体験をまとめて比較できます。', guide: 'ガイド', faq: 'FAQ', contact: 'お問い合わせ', nav: ['ホーム','ムエタイキャンプ','ホテル','航空券','送迎','保険','ツアー','ブログ / ガイド','FAQ','お問い合わせ'], questions: ['タイでおすすめのムエタイキャンプは？','タイのムエタイ練習費用はいくらですか？','初心者でも参加できますか？','宿泊付きのキャンプはありますか？','外国人はタイで試合に出られますか？'] },
  { code: 'ko', label: '한국어', htmlLang: 'ko', title: '태국 무에타이 캠프', description: '태국 무에타이 캠프를 찾고 훈련, 숙소, 공항 이동, 항공권, 보험, 초보자 가이드를 비교하세요.', cta: '캠프 찾기', register: '캠프 등록', headline: '태국에서 진짜 무에타이를 자신 있게 경험하세요.', sub: '캠프, 훈련 패키지, 숙소, 항공권, 공항 이동, 보험, 태국 여행 경험을 한곳에서 비교하세요.', guide: '가이드', faq: 'FAQ', contact: '문의', nav: ['홈','무에타이 캠프','호텔','항공권','공항 이동','보험','투어','블로그 / 가이드','FAQ','문의'], questions: ['태국 최고의 무에타이 캠프는 어디인가요?','태국 무에타이 훈련 비용은 얼마인가요?','초보자도 참가할 수 있나요?','숙소를 제공하나요?','외국인도 태국에서 시합할 수 있나요?'] },
  { code: 'zh', label: '中文', htmlLang: 'zh-Hans', title: '泰国泰拳训练营', description: '查找泰国泰拳训练营，比较训练套餐、住宿、机场接送、机票、保险和初学者指南。', cta: '查找训练营', register: '注册您的训练营', headline: '在泰国安心体验真正的泰拳训练。', sub: '比较泰拳训练营、训练套餐、住宿、航班、机场接送、保险和泰国旅行体验。', guide: '指南', faq: 'FAQ', contact: '联系', nav: ['首页','泰拳训练营','酒店','航班','接送','保险','旅游活动','博客 / 指南','FAQ','联系'], questions: ['泰国最好的泰拳训练营是哪一个？','在泰国练泰拳要多少钱？','初学者可以参加泰拳训练营吗？','泰拳训练营提供住宿吗？','外国人可以在泰国比赛吗？'] }
];

const pageSlugs = [
  { slug: '', key: 'home', priority: '1.0' },
  { slug: 'camps/', key: 'camps', priority: '0.9' },
  { slug: 'camp-detail/', key: 'campDetail', priority: '0.8' },
  { slug: 'hotels/', key: 'hotels', priority: '0.75' },
  { slug: 'flights/', key: 'flights', priority: '0.75' },
  { slug: 'airport-transfer/', key: 'airportTransfer', priority: '0.75' },
  { slug: 'travel-insurance/', key: 'insurance', priority: '0.75' },
  { slug: 'tours-activities/', key: 'tours', priority: '0.7' },
  { slug: 'guide/', key: 'guide', priority: '0.9' },
  { slug: 'faq/', key: 'faq', priority: '0.85' },
  { slug: 'contact/', key: 'contact', priority: '0.7' },
  { slug: 'register-your-muay-thai-camp/', key: 'register', priority: '0.8' }
];

const pageNames = {
  home: 'Home',
  camps: 'Muay Thai Camps',
  campDetail: 'Camp Detail',
  hotels: 'Hotels',
  flights: 'Flights',
  airportTransfer: 'Airport Transfer',
  insurance: 'Travel Insurance',
  tours: 'Tours & Activities',
  guide: 'Blog / Guide',
  faq: 'FAQ',
  contact: 'Contact',
  register: 'Register Your Muay Thai Camp'
};

function esc(value) {
  return String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function localizedPath(lang, slug = '') {
  return `${baseUrl}/${lang.code}/${slug}`;
}

function hreflangs(slug = '') {
  return [
    ...languages.map(lang => `<link rel="alternate" hreflang="${lang.code}" href="${localizedPath(lang, slug)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${baseUrl}/en/${slug}" />`
  ].join('\n  ');
}

function languageOptions(current, slug = '') {
  return languages.map(lang => `<option value="/${lang.code}/${slug}"${lang.code === current.code ? ' selected' : ''}>${esc(lang.label)}</option>`).join('');
}

function schema(lang, slug, pageName) {
  const url = localizedPath(lang, slug);
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: lang.questions.map(question => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `${lang.title} helps visitors compare Muay Thai camps in Thailand by training style, location, accommodation, travel support, and booking needs.`
      }
    }))
  };
  const webPage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `${pageName} | Sawasdee Fight Club`,
    url,
    inLanguage: lang.htmlLang,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Sawasdee Fight Club',
      url: baseUrl
    },
    about: ['Muay Thai travel platform', 'Muay Thai camps Thailand', 'Train Stay Fly Transfer Explore Thailand']
  };
  return `<script type="application/ld+json">${JSON.stringify(webPage)}</script>\n  <script type="application/ld+json">${JSON.stringify(faq)}</script>`;
}

function html(lang, page) {
  const pageName = pageNames[page.key] || page.key;
  const slug = page.slug;
  const canonical = localizedPath(lang, slug);
  const isHome = page.key === 'home';
  const title = isHome ? `${lang.title} | Sawasdee Fight Club` : `${pageName} | ${lang.title}`;
  const description = isHome ? lang.description : `${pageName} for Sawasdee Fight Club. ${lang.description}`;

  return `<!doctype html>
<html lang="${lang.htmlLang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${canonical}">
  ${hreflangs(slug)}
  <meta name="robots" content="index, follow">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Sawasdee Fight Club">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${baseUrl}/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/png" href="/assets/sf-logo.png">
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-TQGYHBHHT3"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-TQGYHBHHT3');</script>
  ${schema(lang, slug, pageName)}
  <style>
    body{margin:0;font-family:Segoe UI,system-ui,sans-serif;color:#0f172a;background:#f8fafc;line-height:1.7}
    a{color:#dc2626}.top{height:64px;display:flex;align-items:center;gap:20px;padding:0 5%;background:#0f172a;color:#fff;position:sticky;top:0}
    .brand{font-weight:900;color:#fff;text-decoration:none}.language{margin-left:auto;background:#111827;color:#fff;border:1px solid rgba(255,255,255,.22);border-radius:8px;padding:8px}
    .hero{padding:70px 5%;background:linear-gradient(135deg,#111827,#3f1212);color:#fff}.hero-inner{width:min(1100px,100%);margin:0 auto}
    .kicker{color:#f59e0b;text-transform:uppercase;letter-spacing:.1em;font-weight:900;font-size:.78rem}h1{font-size:clamp(2.5rem,7vw,5.5rem);line-height:.98;margin:12px 0 18px}
    .sub{max-width:780px;color:rgba(255,255,255,.78);font-size:1.1rem}.actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:24px}
    .button{display:inline-flex;min-height:46px;align-items:center;border-radius:8px;padding:0 16px;font-weight:900;text-decoration:none;background:#dc2626;color:#fff}.button.secondary{background:#fff;color:#0f172a}
    main{width:min(1100px,calc(100% - 32px));margin:38px auto 70px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.card{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:20px}
    .card h2,.card h3{margin-top:0}.faq{display:grid;gap:12px}.faq details{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px}.faq summary{font-weight:900;cursor:pointer}
    .nav-list{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}.nav-list a{background:#fff;border:1px solid #e2e8f0;border-radius:999px;padding:8px 12px;text-decoration:none;font-weight:800}
    @media(max-width:760px){.grid{grid-template-columns:1fr}.top{padding:0 16px}.hero{padding:48px 16px}}
  </style>
</head>
<body>
  <header class="top">
    <a class="brand" href="/${lang.code}/">Sawasdee Fight Club</a>
    <select class="language" aria-label="Language" onchange="location.href=this.value">${languageOptions(lang, slug)}</select>
  </header>
  <section class="hero">
    <div class="hero-inner">
      <p class="kicker">Muay Thai Travel Platform</p>
      <h1>${esc(pageName === 'Home' ? lang.headline : pageName)}</h1>
      <p class="sub">${esc(pageName === 'Home' ? lang.sub : description)}</p>
      <div class="actions">
        <a class="button" href="/${lang.code}/camps/">${esc(lang.cta)}</a>
        <a class="button secondary" href="/${lang.code}/register-your-muay-thai-camp/">${esc(lang.register)}</a>
      </div>
    </div>
  </section>
  <main>
    <nav class="nav-list" aria-label="Section navigation">
      ${pageSlugs.map(p => `<a href="/${lang.code}/${p.slug}">${esc(pageNames[p.key])}</a>`).join('\n      ')}
    </nav>
    <section class="grid" aria-label="Platform pillars">
      <article class="card"><h2>Train</h2><p>${esc(lang.description)}</p></article>
      <article class="card"><h2>Stay</h2><p>Compare accommodation near camp, on-site rooms, shared rooms, hotels, and long-stay options.</p></article>
      <article class="card"><h2>Fly + Transfer</h2><p>Prepare flights, airport routes, pickup options, travel insurance, and local Thailand experiences.</p></article>
    </section>
    <section style="margin-top:28px">
      <h2>${esc(lang.faq)}</h2>
      <div class="faq">
        ${lang.questions.map(q => `<details><summary>${esc(q)}</summary><p>${esc(lang.description)}</p></details>`).join('\n        ')}
      </div>
    </section>
  </main>
</body>
</html>`;
}

for (const lang of languages) {
  for (const page of pageSlugs) {
    const dir = path.join(process.cwd(), lang.code, page.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html(lang, page), 'utf8');
  }
}

const sitemapUrls = [];
for (const lang of languages) {
  for (const page of pageSlugs) {
    sitemapUrls.push(`  <url>\n    <loc>${localizedPath(lang, page.slug)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${page.priority}</priority>\n  </url>`);
  }
}

fs.writeFileSync('sitemap-multilingual.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join('\n')}\n</urlset>\n`, 'utf8');

console.log(`Generated ${languages.length * pageSlugs.length} multilingual pages and sitemap-multilingual.xml`);
