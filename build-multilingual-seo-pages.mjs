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

const faqAnswers = {
  en: [
    'The best Muay Thai camp depends on your goal, budget, location, fitness level, and whether you want beginner classes, fighter training, accommodation, or family-friendly facilities.',
    'Muay Thai training in Thailand can range from single drop-in classes to weekly or monthly packages. Prices vary by camp, city, trainer level, accommodation, meals, and private lesson options.',
    'Yes. Many Muay Thai camps in Thailand welcome beginners and provide basic technique, fitness conditioning, equipment guidance, and progressive training sessions.',
    'Many camps offer on-site rooms or partner accommodation nearby. Availability, room type, meals, and long-stay packages vary by camp, so check the package details before booking.',
    'Foreigners can fight in Thailand if they train with a camp, meet safety and experience requirements, and are matched by promoters or local stadiums under Thai boxing rules.'
  ],
  de: [
    'Das beste Muay Thai Camp hängt von Ziel, Budget, Ort, Fitnesslevel und davon ab, ob du Anfängertraining, Fighter-Training, Unterkunft oder familienfreundliche Angebote suchst.',
    'Die Kosten reichen von einzelnen Drop-in-Klassen bis zu Wochen- oder Monatspaketen. Der Preis hängt von Camp, Stadt, Trainerlevel, Unterkunft, Mahlzeiten und Privatstunden ab.',
    'Ja. Viele Muay Thai Camps in Thailand nehmen Anfänger auf und bieten Grundlagen, Fitnessaufbau, Ausrüstungstipps und schrittweise aufgebaute Trainingseinheiten.',
    'Viele Camps bieten Zimmer vor Ort oder Partnerunterkünfte in der Nähe an. Verfügbarkeit, Zimmertyp, Mahlzeiten und Long-Stay-Pakete unterscheiden sich je nach Camp.',
    'Ausländer können in Thailand kämpfen, wenn sie mit einem Camp trainieren, die Sicherheits- und Erfahrungsanforderungen erfüllen und über Promoter oder Stadien passend vermittelt werden.'
  ],
  fr: [
    'Le meilleur camp de Muay Thai dépend de votre objectif, budget, lieu, niveau physique et du type de séjour souhaité : débutant, combattant, hébergement ou formule familiale.',
    'Le coût peut aller d’un cours à l’unité à des forfaits hebdomadaires ou mensuels. Le prix varie selon le camp, la ville, les entraîneurs, l’hébergement, les repas et les cours privés.',
    'Oui. De nombreux camps en Thaïlande accueillent les débutants avec des bases techniques, de la préparation physique, des conseils d’équipement et une progression adaptée.',
    'Beaucoup de camps proposent des chambres sur place ou des hébergements partenaires à proximité. Les chambres, repas et forfaits longue durée varient selon le camp.',
    'Les étrangers peuvent combattre en Thaïlande s’ils s’entraînent avec un camp, respectent les exigences de sécurité et d’expérience, et sont correctement matchés par des promoteurs ou stades.'
  ],
  es: [
    'El mejor campamento de Muay Thai depende de tu objetivo, presupuesto, ubicación, nivel físico y de si buscas clases para principiantes, entrenamiento de pelea, alojamiento o servicios familiares.',
    'El entrenamiento puede ir desde clases sueltas hasta paquetes semanales o mensuales. El precio varía según el campamento, ciudad, entrenadores, alojamiento, comidas y clases privadas.',
    'Sí. Muchos campamentos en Tailandia aceptan principiantes y ofrecen técnica básica, acondicionamiento físico, orientación sobre equipo y sesiones progresivas.',
    'Muchos campamentos ofrecen habitaciones propias o alojamiento asociado cerca. La disponibilidad, tipo de habitación, comidas y paquetes de larga estancia dependen de cada campamento.',
    'Los extranjeros pueden pelear en Tailandia si entrenan con un campamento, cumplen requisitos de seguridad y experiencia, y son emparejados por promotores o estadios locales.'
  ],
  it: [
    'Il miglior camp di Muay Thai dipende da obiettivo, budget, località, livello fisico e dal tipo di esperienza: principianti, fighter training, alloggio o servizi per famiglie.',
    'Il costo può andare da lezioni singole a pacchetti settimanali o mensili. Il prezzo cambia in base a camp, città, livello dei trainer, alloggio, pasti e lezioni private.',
    'Sì. Molti camp in Thailandia accolgono principianti con tecnica di base, preparazione fisica, consigli sull’attrezzatura e sessioni progressive.',
    'Molti camp offrono camere in sede o alloggi partner nelle vicinanze. Disponibilità, tipo di camera, pasti e pacchetti long-stay variano da camp a camp.',
    'Gli stranieri possono combattere in Thailandia se si allenano con un camp, rispettano requisiti di sicurezza ed esperienza, e vengono abbinati da promoter o stadi locali.'
  ],
  ru: [
    'Лучший лагерь Муай Тай зависит от вашей цели, бюджета, локации, уровня подготовки и того, нужны ли вам занятия для новичков, подготовка к боям, проживание или семейный формат.',
    'Стоимость может начинаться с разовых занятий и доходить до недельных или месячных пакетов. Цена зависит от лагеря, города, уровня тренеров, проживания, питания и индивидуальных занятий.',
    'Да. Многие лагеря в Таиланде принимают новичков и предлагают базовую технику, физическую подготовку, помощь с экипировкой и постепенное увеличение нагрузки.',
    'Многие лагеря предлагают комнаты на территории или партнерское жилье рядом. Наличие, тип комнат, питание и долгосрочные пакеты зависят от конкретного лагеря.',
    'Иностранцы могут выступать в Таиланде, если тренируются с лагерем, соответствуют требованиям безопасности и опыта, а бой подбирается промоутерами или местными стадионами.'
  ],
  ja: [
    'おすすめのムエタイキャンプは、目的、予算、場所、体力レベル、初心者向けか試合向けか、宿泊や家族向け設備が必要かによって変わります。',
    '費用は単発クラスから週単位・月単位のパッケージまで幅があります。キャンプ、地域、トレーナー、宿泊、食事、プライベートレッスンの有無で変わります。',
    'はい。タイの多くのムエタイキャンプは初心者を受け入れており、基本技術、体力作り、道具の案内、段階的なトレーニングを提供しています。',
    '多くのキャンプでは敷地内の部屋や近隣の提携宿泊施設を用意しています。部屋の種類、食事、長期滞在プランはキャンプごとに異なります。',
    '外国人も、キャンプで練習し、安全性と経験の条件を満たし、プロモーターや地元スタジアムで適切にマッチングされれば試合に出られます。'
  ],
  ko: [
    '최고의 무에타이 캠프는 목표, 예산, 지역, 체력 수준, 초보자 수업, 선수 훈련, 숙소, 가족 친화 시설 필요 여부에 따라 달라집니다.',
    '훈련 비용은 1회 수업부터 주간 또는 월간 패키지까지 다양합니다. 캠프, 도시, 트레이너 수준, 숙소, 식사, 개인 레슨 포함 여부에 따라 가격이 달라집니다.',
    '네. 태국의 많은 무에타이 캠프는 초보자를 환영하며 기본 기술, 체력 훈련, 장비 안내, 단계별 훈련 세션을 제공합니다.',
    '많은 캠프가 캠프 내 객실이나 가까운 제휴 숙소를 제공합니다. 객실 유형, 식사, 장기 숙박 패키지는 캠프마다 다릅니다.',
    '외국인도 캠프에서 훈련하고 안전 및 경험 조건을 충족하며 프로모터나 현지 경기장을 통해 적절히 매칭되면 태국에서 시합할 수 있습니다.'
  ],
  zh: [
    '最好的泰拳训练营取决于你的目标、预算、地点、体能水平，以及你是否需要初学者课程、拳手训练、住宿或适合家庭的设施。',
    '泰国泰拳训练费用从单次课程到每周或每月套餐都有。价格会因训练营、城市、教练水平、住宿、餐食和私教课而不同。',
    '可以。泰国许多泰拳训练营欢迎初学者，并提供基础技术、体能训练、装备建议和循序渐进的训练课程。',
    '许多训练营提供营内住宿或附近合作住宿。房型、餐食、可订情况和长期住宿套餐会因训练营而不同。',
    '外国人可以在泰国比赛，但通常需要跟随训练营训练，符合安全和经验要求，并由推广方或当地拳场安排合适的比赛。'
  ]
};

function answerFor(lang, index) {
  return faqAnswers[lang.code]?.[index] || lang.description;
}

const pillarCards = {
  en: [
    { title: 'Train', text: 'Find Muay Thai training camps in Thailand with packages, accommodation, airport transfer, flights, insurance, tours, and beginner-friendly guides.' },
    { title: 'Stay', text: 'Compare accommodation near camp, on-site rooms, shared rooms, hotels, and long-stay options.' },
    { title: 'Fly + Transfer', text: 'Prepare flights, airport routes, pickup options, travel insurance, and local Thailand experiences.' }
  ],
  de: [
    { title: 'Trainieren', text: 'Finde Muay Thai Camps in Thailand mit Trainingspaketen, Unterkunft, Flughafentransfer, Flügen, Versicherung und Guides für Anfänger.' },
    { title: 'Übernachten', text: 'Vergleiche Unterkünfte nahe am Camp, Zimmer vor Ort, Gemeinschaftszimmer, Hotels und Long-Stay-Optionen.' },
    { title: 'Flug + Transfer', text: 'Plane Flüge, Flughafenrouten, Abholoptionen, Reiseversicherung und lokale Thailand-Erlebnisse.' }
  ],
  fr: [
    { title: 'S’entraîner', text: 'Trouvez des camps de Muay Thai en Thaïlande avec forfaits, hébergement, transfert aéroport, vols, assurance, tours et guides débutants.' },
    { title: 'Séjourner', text: 'Comparez les hébergements près du camp, les chambres sur place, les chambres partagées, les hôtels et les options longue durée.' },
    { title: 'Vol + Transfert', text: 'Préparez vos vols, itinéraires depuis l’aéroport, options de prise en charge, assurance voyage et expériences locales en Thaïlande.' }
  ],
  es: [
    { title: 'Entrenar', text: 'Encuentra campamentos de Muay Thai en Tailandia con paquetes, alojamiento, traslado al aeropuerto, vuelos, seguro, tours y guías para principiantes.' },
    { title: 'Alojamiento', text: 'Compara alojamientos cerca del campamento, habitaciones en el lugar, habitaciones compartidas, hoteles y opciones de larga estancia.' },
    { title: 'Vuelo + Traslado', text: 'Prepara vuelos, rutas desde el aeropuerto, opciones de recogida, seguro de viaje y experiencias locales en Tailandia.' }
  ],
  it: [
    { title: 'Allenamento', text: 'Trova camp di Muay Thai in Thailandia con pacchetti, alloggio, transfer aeroportuale, voli, assicurazione, tour e guide per principianti.' },
    { title: 'Soggiorno', text: 'Confronta alloggi vicino al camp, camere in sede, camere condivise, hotel e opzioni long-stay.' },
    { title: 'Volo + Transfer', text: 'Prepara voli, itinerari dall’aeroporto, opzioni di pickup, assicurazione viaggio ed esperienze locali in Thailandia.' }
  ],
  ru: [
    { title: 'Тренировки', text: 'Найдите лагеря Муай Тай в Таиланде с пакетами тренировок, проживанием, трансфером из аэропорта, перелетами, страховкой, турами и гидами для новичков.' },
    { title: 'Проживание', text: 'Сравните жилье рядом с лагерем, комнаты на территории, общие комнаты, отели и варианты для длительного проживания.' },
    { title: 'Перелет + Трансфер', text: 'Подготовьте перелеты, маршруты из аэропорта, варианты встречи, туристическую страховку и местные впечатления в Таиланде.' }
  ],
  ja: [
    { title: 'トレーニング', text: 'タイのムエタイキャンプを検索し、練習パッケージ、宿泊、空港送迎、航空券、保険、ツアー、初心者向けガイドを比較できます。' },
    { title: '宿泊', text: 'キャンプ近くの宿泊施設、敷地内の部屋、相部屋、ホテル、長期滞在オプションを比較できます。' },
    { title: '航空券 + 送迎', text: '航空券、空港からのルート、送迎オプション、旅行保険、タイ現地体験を準備できます。' }
  ],
  ko: [
    { title: '훈련', text: '태국 무에타이 캠프를 찾고 훈련 패키지, 숙소, 공항 이동, 항공권, 보험, 투어, 초보자 가이드를 비교하세요.' },
    { title: '숙소', text: '캠프 근처 숙소, 캠프 내 객실, 공용 객실, 호텔, 장기 숙박 옵션을 비교하세요.' },
    { title: '항공 + 이동', text: '항공권, 공항 경로, 픽업 옵션, 여행 보험, 태국 현지 경험을 준비하세요.' }
  ],
  zh: [
    { title: '训练', text: '查找泰国泰拳训练营，比较训练套餐、住宿、机场接送、机票、保险、旅游活动和初学者指南。' },
    { title: '住宿', text: '比较训练营附近住宿、营内房间、合住房、酒店和长期住宿选项。' },
    { title: '航班 + 接送', text: '准备航班、机场路线、接送选项、旅行保险和泰国当地体验。' }
  ]
};

function pillarsFor(lang) {
  return pillarCards[lang.code] || pillarCards.en;
}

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

function pageLabel(lang, page) {
  const labels = {
    home: lang.nav[0],
    camps: lang.nav[1],
    campDetail: `${lang.nav[1] || pageNames.camps} Detail`,
    hotels: lang.nav[2],
    flights: lang.nav[3],
    airportTransfer: lang.nav[4],
    insurance: lang.nav[5],
    tours: lang.nav[6],
    guide: lang.nav[7],
    faq: lang.nav[8],
    contact: lang.nav[9],
    register: lang.register
  };
  return labels[page.key] || pageNames[page.key] || page.key;
}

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
    mainEntity: lang.questions.map((question, index) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answerFor(lang, index)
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
  const displayName = pageLabel(lang, page);
  const slug = page.slug;
  const canonical = localizedPath(lang, slug);
  const isHome = page.key === 'home';
  const title = isHome ? `${lang.title} | Sawasdee Fight Club` : `${displayName} | ${lang.title}`;
  const description = isHome ? lang.description : `${displayName} for Sawasdee Fight Club. ${lang.description}`;
  const pillars = pillarsFor(lang);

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
    :root{--red:#dc2626;--gold:#f59e0b;--ink:#0f172a;--muted:#64748b;--line:#e2e8f0}
    *{box-sizing:border-box}body{margin:0;font-family:Inter,Segoe UI,system-ui,sans-serif;color:var(--ink);background:#f8fafc;line-height:1.6}
    a{color:var(--red)}.top{height:64px;display:flex;align-items:center;gap:20px;padding:0 5%;background:rgba(15,23,42,.97);color:#fff;position:sticky;top:0;z-index:10;border-bottom:1px solid rgba(255,255,255,.08)}
    .brand{font-weight:900;color:#fff;text-decoration:none;display:flex;align-items:center;gap:10px}.brand-mark{width:32px;height:32px;border-radius:7px;background:var(--red);display:grid;place-items:center;color:#fff;font-weight:900}
    .language{margin-left:auto;background:#111827;color:#fff;border:1px solid rgba(255,255,255,.22);border-radius:8px;padding:8px;font-weight:800}.top-link{color:rgba(255,255,255,.78);text-decoration:none;font-weight:800;font-size:.9rem}
    .hero{position:relative;overflow:hidden;min-height:calc(100vh - 64px);display:flex;align-items:center;padding:86px 5%;color:#fff;background:#111827}.hero-media{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.72}
    .hero:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(15,23,42,.88),rgba(15,23,42,.62) 45%,rgba(15,23,42,.12)),linear-gradient(0deg,rgba(15,23,42,.42),rgba(15,23,42,.08));z-index:1}
    .hero-inner{position:relative;z-index:2;width:min(1120px,100%);margin:0 auto}.kicker{color:var(--gold);text-transform:uppercase;letter-spacing:.12em;font-weight:900;font-size:.78rem}h1{font-size:clamp(2.7rem,7vw,5.8rem);line-height:.96;margin:12px 0 18px;max-width:880px}
    .sub{max-width:760px;color:rgba(255,255,255,.82);font-size:1.12rem}.actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:26px}
    .button{display:inline-flex;min-height:48px;align-items:center;border-radius:8px;padding:0 18px;font-weight:900;text-decoration:none;background:var(--red);color:#fff}.button.secondary{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.26);color:#fff}
    main{width:min(1120px,calc(100% - 32px));margin:38px auto 72px}.nav-list{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 24px}.nav-list a{background:#fff;border:1px solid var(--line);border-radius:999px;padding:8px 12px;text-decoration:none;font-weight:800;color:#172033}
    .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.card,.faq details{background:#fff;border:1px solid var(--line);border-radius:10px;padding:20px;box-shadow:0 10px 24px rgba(15,23,42,.06)}.card h2,.card h3{margin-top:0}.card p,.faq p{color:var(--muted)}
    .faq{display:grid;gap:12px}.faq summary{font-weight:900;cursor:pointer}.section-title{margin-top:34px}
    @media(max-width:760px){.top{padding:0 16px;gap:10px}.top-link{display:none}.grid{grid-template-columns:1fr}.hero{min-height:auto;padding:58px 16px}.language{max-width:104px}h1{font-size:clamp(2.25rem,12vw,3.9rem)}}
  </style>
</head>
<body>
  <header class="top">
    <a class="brand" href="/${lang.code}/"><span class="brand-mark">SF</span><span>Sawasdee Fight Club</span></a>
    <a class="top-link" href="/#camps">${esc(lang.cta)}</a>
    <a class="top-link" href="/muaythai-camp-registration-form-emailjs.html">${esc(lang.register)}</a>
    <select class="language" aria-label="Language" onchange="location.href=this.value">${languageOptions(lang, slug)}</select>
  </header>
  <section class="hero">
    <video class="hero-media" autoplay muted loop playsinline preload="metadata" poster="/assets/hero-muaythai-camp.png" aria-hidden="true">
      <source src="/7381ad50-d671-452a-8f6b-90c1ea3b0241.mp4" type="video/mp4">
    </video>
    <div class="hero-inner">
      <p class="kicker">Muay Thai Travel Platform</p>
      <h1>${esc(pageName === 'Home' ? lang.headline : displayName)}</h1>
      <p class="sub">${esc(pageName === 'Home' ? lang.sub : description)}</p>
      <div class="actions">
        <a class="button" href="/#camps">${esc(lang.cta)}</a>
        <a class="button secondary" href="/muaythai-camp-registration-form-emailjs.html">${esc(lang.register)}</a>
      </div>
    </div>
  </section>
  <main>
    <nav class="nav-list" aria-label="Section navigation">
      ${pageSlugs.map(p => `<a href="/${lang.code}/${p.slug}">${esc(pageLabel(lang, p))}</a>`).join('\n      ')}
    </nav>
    <section class="grid" aria-label="Platform pillars">
      ${pillars.map(card => `<article class="card"><h2>${esc(card.title)}</h2><p>${esc(card.text)}</p></article>`).join('\n      ')}
    </section>
    <section class="section-title">
      <h2>${esc(lang.faq)}</h2>
      <div class="faq">
        ${lang.questions.map((q, index) => `<details><summary>${esc(q)}</summary><p>${esc(answerFor(lang, index))}</p></details>`).join('\n        ')}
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
