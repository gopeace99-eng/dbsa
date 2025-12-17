import { ContentItem, ContentType, Language, Translation } from './types';

export const SITE_NAME = {
  [Language.ZH]: '南林尼僧苑',
  [Language.EN]: 'Daksinavana Buddhist Samgha Ashram',
  [Language.JP]: '南林尼僧苑',
  [Language.FR]: 'Daksinavana Buddhist Samgha Ashram'
};

export const UI_STRINGS: Translation = {
  // General UI
  searchPlaceholder: {
    [Language.ZH]: '搜尋文章、影音、電子書...',
    [Language.EN]: 'Search articles, videos, ebooks...',
    [Language.JP]: '記事、動画、電子書籍を検索...',
    [Language.FR]: 'Rechercher des articles, vidéos...',
  },
  readMore: {
    [Language.ZH]: '閱讀更多',
    [Language.EN]: 'Read More',
    [Language.JP]: '続きを読む',
    [Language.FR]: 'Lire la suite',
  },
  watchNow: {
    [Language.ZH]: '立即觀看',
    [Language.EN]: 'Watch Now',
    [Language.JP]: '今すぐ見る',
    [Language.FR]: 'Regarder maintenant',
  },
  listenNow: {
    [Language.ZH]: '立即聆聽',
    [Language.EN]: 'Listen Now',
    [Language.JP]: '今すぐ聴く',
    [Language.FR]: 'Écouter maintenant',
  },
  download: {
    [Language.ZH]: '下載',
    [Language.EN]: 'Download',
    [Language.JP]: 'ダウンロード',
    [Language.FR]: 'Télécharger',
  },
  visitWebsite: {
    [Language.ZH]: '前往網站',
    [Language.EN]: 'Visit Website',
    [Language.JP]: 'ウェブサイトへ',
    [Language.FR]: 'Visiter le site',
  },
  contactUs: {
    [Language.ZH]: '聯絡我們',
    [Language.EN]: 'Contact Us',
    [Language.JP]: 'お問い合わせ',
    [Language.FR]: 'Contactez-nous',
  },
  aiAssistant: {
    [Language.ZH]: '南林智慧助手',
    [Language.EN]: 'Nanlin AI Assistant',
    [Language.JP]: '南林AIアシスタント',
    [Language.FR]: 'Assistant IA Nanlin',
  },
  askAnything: {
    [Language.ZH]: '詢問關於法會、課程或參訪資訊...',
    [Language.EN]: 'Ask about ceremonies, courses, or visits...',
    [Language.JP]: '法要、コース、訪問について尋ねる...',
    [Language.FR]: 'Posez des questions sur les cérémonies...',
  },
  share: {
    [Language.ZH]: '分享',
    [Language.EN]: 'Share',
    [Language.JP]: '共有',
    [Language.FR]: 'Partager',
  },
  register: {
    [Language.ZH]: '線上報名',
    [Language.EN]: 'Register Now',
    [Language.JP]: 'オンライン登録',
    [Language.FR]: 'S\'inscrire',
  },
  newsletterTitle: {
    [Language.ZH]: '訂閱電子報',
    [Language.EN]: 'Subscribe to Newsletter',
    [Language.JP]: 'ニュースレターを購読',
    [Language.FR]: 'Abonnez-vous à la newsletter',
  },
  newsletterDesc: {
    [Language.ZH]: '接收最新的法會通知與道場動態',
    [Language.EN]: 'Receive the latest notifications and news',
    [Language.JP]: '最新の通知とニュースを受け取る',
    [Language.FR]: 'Recevez les dernières nouvelles',
  },
  websiteConclusion: {
    [Language.ZH]: '南林尼僧苑誠摯邀請十方大眾蒞臨參訪，於清淨戒行與梵音誦持中薰習佛法，在佛光加被下安住身心。願所有有緣眾生，於此廣植善根、增長智慧，讓慧命延續，讓福報滋長，於菩提道上同願同行。',
    [Language.EN]: 'Nanlin Monastery sincerely invites everyone to visit, practice Dharma amidst pure precepts and chanting, and find peace under the Buddha\'s blessings. May all beings cultivate roots of goodness, increase wisdom, extend their wisdom life, grow in merit, and walk together on the Bodhi path.',
    [Language.JP]: '南林尼僧苑は、皆様の参拝を心よりお待ちしております。清らかな戒律と読経の中で仏法に触れ、仏の加護のもとで心身を安らかにしてください。ご縁のあるすべての衆生が、ここで善根を植え、智慧を増長し、慧命を延ばし、福徳を育て、菩提の道を共に歩むことを願っています。',
    [Language.FR]: 'Le monastère Nanlin invite sincèrement tout le monde à visiter, à pratiquer le Dharma au milieu des préceptes purs et des chants, et à trouver la paix sous les bénédictions du Bouddha.'
  },
  
  // Section Slogans
  sloganNews: {
    [Language.ZH]: '道場動態，隨時掌握',
    [Language.EN]: 'Stay updated with monastery news',
    [Language.JP]: '道場のニュースをいつでも把握',
    [Language.FR]: 'Restez informé des nouvelles',
  },
  sloganAbout: {
    [Language.ZH]: '歸心有處，修行有依',
    [Language.EN]: 'A place for the heart, a reliance for practice',
    [Language.JP]: '心の帰る場所、修業の依り所',
    [Language.FR]: 'Un refuge pour le cœur, un appui pour la pratique',
  },
  sloganPrecepts: {
    [Language.ZH]: '依律修行，清淨生活',
    [Language.EN]: 'Practice according to precepts, live a pure life',
    [Language.JP]: '戒律に従って修行し、清らかな生活を送る',
    [Language.FR]: 'Pratiquer selon les préceptes, vivre une vie pure',
  },
  sloganStupa: {
    [Language.ZH]: '佛舍利住世，功德遍四方',
    [Language.EN]: 'Buddha relics remain, merit spreads everywhere',
    [Language.JP]: '仏舎利が世に留まり、功徳が四方に広がる',
    [Language.FR]: 'Les reliques du Bouddha demeurent, le mérite se répand',
  },
  sloganInstitute: {
    [Language.ZH]: '依律學佛，慧命延續',
    [Language.EN]: 'Study Buddhism by precepts, extend wisdom life',
    [Language.JP]: '戒律に基づいて仏教を学び、智慧の命を延ばす',
    [Language.FR]: 'Étudier le bouddhisme par les préceptes',
  },
  sloganMaster: {
    [Language.ZH]: '先師典範，慧燈長明',
    [Language.EN]: 'Example of the Master, lamp of wisdom shines forever',
    [Language.JP]: '先師の模範、知恵の灯明は永遠に',
    [Language.FR]: 'Exemple du Maître, la lampe de la sagesse brille',
  },
  sloganTeachings: {
    [Language.ZH]: '深入經藏，智慧如海',
    [Language.EN]: 'Deeply enter the Sutra Treasury, wisdom like the ocean',
    [Language.JP]: '経蔵深く入り、智慧海のごとし',
    [Language.FR]: 'Entrer profondément dans le Trésor des Sutras',
  },
  sloganVolunteers: {
    [Language.ZH]: '僧俗和合，共護持道場',
    [Language.EN]: 'Sangha and Laity together protecting the monastery',
    [Language.JP]: '僧俗和合し、道場を共に守る',
    [Language.FR]: 'Sangha et laïcs protègent ensemble le monastère',
  },
  sloganLinks: {
    [Language.ZH]: '法界一家，同願同行',
    [Language.EN]: 'One Dharma Realm, Walking Together',
    [Language.JP]: '法界は一家、同じ願いで歩む',
    [Language.FR]: 'Un Royaume du Dharma, Marcher Ensemble',
  },
  sloganContact: {
    [Language.ZH]: '法緣相會，道場相迎',
    [Language.EN]: 'Meeting through Dharma, the monastery welcomes you',
    [Language.JP]: '法縁で出会い、道場が迎える',
    [Language.FR]: 'Rencontre par le Dharma, le monastère vous accueille',
  },
  sloganCalendar: {
    [Language.ZH]: '行事曆與活動報名',
    [Language.EN]: 'Calendar & Event Registration',
    [Language.JP]: 'カレンダーとイベント登録',
    [Language.FR]: 'Calendrier et inscription aux événements',
  },
  
  // Home Navigation Cards
  navCardAbout: {
    [Language.ZH]: '認識南林',
    [Language.EN]: 'About Nanlin',
    [Language.JP]: '南林について',
    [Language.FR]: 'À propos de Nanlin',
  },
  navCardResources: {
    [Language.ZH]: '修學資源',
    [Language.EN]: 'Institute',
    [Language.JP]: '学院',
    [Language.FR]: 'Institut',
  },
  navCardSupport: {
    [Language.ZH]: '護持佛法',
    [Language.EN]: 'Support',
    [Language.JP]: '支援',
    [Language.FR]: 'Soutien',
  },

  // Sub-category Labels
  subAll: { [Language.ZH]: '全部', [Language.EN]: 'All', [Language.JP]: 'すべて', [Language.FR]: 'Tout' },
  
  // About
  subOverview: { [Language.ZH]: '道場概覽', [Language.EN]: 'Overview', [Language.JP]: '概要', [Language.FR]: 'Aperçu' },
  subLineage: { [Language.ZH]: '法脈傳承', [Language.EN]: 'Lineage', [Language.JP]: '法脈', [Language.FR]: 'Lignée' },
  subPatriarchs: { [Language.ZH]: '法脈祖師', [Language.EN]: 'Lineage Patriarchs', [Language.JP]: '法脈祖師', [Language.FR]: 'Patriarches' },
  subGoals: { [Language.ZH]: '僧團目標', [Language.EN]: 'Goals', [Language.JP]: '目標', [Language.FR]: 'Objectifs' },
  subDaily: { [Language.ZH]: '修行日常', [Language.EN]: 'Daily Practice', [Language.JP]: '日常の修行', [Language.FR]: 'Pratique quotidienne' },
  subInstitute: { [Language.ZH]: '南林學佛院', [Language.EN]: 'Institute', [Language.JP]: '仏学院', [Language.FR]: 'Institut' },
  subOrdinationIntro: { [Language.ZH]: '戒璮受戒', [Language.EN]: 'Ordination', [Language.JP]: '受戒', [Language.FR]: 'Ordination' },
  
  // Institute
  subPhilosophy: { [Language.ZH]: '教育理念', [Language.EN]: 'Philosophy', [Language.JP]: '理念', [Language.FR]: 'Philosophie' },
  subSystem: { [Language.ZH]: '修學體制', [Language.EN]: 'System', [Language.JP]: 'システム', [Language.FR]: 'Système' },
  subCurriculum: { [Language.ZH]: '分級課程', [Language.EN]: 'Curriculum', [Language.JP]: 'カリキュラム', [Language.FR]: 'Cursus' },
  subAdmissions: { [Language.ZH]: '招生', [Language.EN]: 'Admissions', [Language.JP]: '募集', [Language.FR]: 'Admissions' },
  
  // Precepts
  subMonasteryRules: { [Language.ZH]: '依律建寺', [Language.EN]: 'Monastery Rules', [Language.JP]: '依律建寺', [Language.FR]: 'Règles du monastère' },
  subRituals: { [Language.ZH]: '僧團羯磨', [Language.EN]: 'Rituals', [Language.JP]: '儀式', [Language.FR]: 'Rituels' },
  subAdmonition: { [Language.ZH]: '廣教誡', [Language.EN]: 'Admonitions', [Language.JP]: '広教誡', [Language.FR]: 'Admonestations' },
  subOrdination: { [Language.ZH]: '如法傳戒', [Language.EN]: 'Ordination', [Language.JP]: '如法伝戒', [Language.FR]: 'Ordination' },

  // Stupa
  subOrigins: { [Language.ZH]: '緣起歷史', [Language.EN]: 'Origins', [Language.JP]: '歴史', [Language.FR]: 'Origines' },
  subStupaHistory: { [Language.ZH]: '建塔理念', [Language.EN]: 'Construction History', [Language.JP]: '建立理念', [Language.FR]: 'Histoire' },
  subStupaRituals: { [Language.ZH]: '禮塔修持', [Language.EN]: 'Rituals', [Language.JP]: '儀式', [Language.FR]: 'Rituels' },
  subStupaOfferings: { [Language.ZH]: '供養功德', [Language.EN]: 'Offerings', [Language.JP]: '供養', [Language.FR]: 'Offrandes' },
  subStupaPrayer: { [Language.ZH]: '信眾祈福', [Language.EN]: 'Prayer Guide', [Language.JP]: '祈願', [Language.FR]: 'Prière' },
  
  // Master
  subBio: { [Language.ZH]: '生平事略', [Language.EN]: 'Biography', [Language.JP]: '略歴', [Language.FR]: 'Biographie' },
  subWords: { [Language.ZH]: '法語選粹', [Language.EN]: 'Dharma Words', [Language.JP]: '法語選', [Language.FR]: 'Mots du Dharma' },
  subVideoCollection: { [Language.ZH]: '開示影音典藏', [Language.EN]: 'Video Archive', [Language.JP]: '動画アーカイブ', [Language.FR]: 'Archives vidéo' },

  // Volunteers
  subSchool: { [Language.ZH]: '淨心學堂', [Language.EN]: 'School', [Language.JP]: '学校', [Language.FR]: 'École' },
  subCommunity: { [Language.ZH]: '法友樂行', [Language.EN]: 'Community', [Language.JP]: 'コミュニティ', [Language.FR]: 'Communauté' },
  subRecruit: { [Language.ZH]: '福慧加油站', [Language.EN]: 'Recruitment', [Language.JP]: '募集', [Language.FR]: 'Recrutement' },
  subVolVideo: { [Language.ZH]: '志工影音', [Language.EN]: 'Videos', [Language.JP]: '動画', [Language.FR]: 'Vidéos' },
  
  // News / Events
  subCeremony: { [Language.ZH]: '法會活動', [Language.EN]: 'Ceremonies', [Language.JP]: '法要', [Language.FR]: 'Cérémonies' },
  subRetreat: { [Language.ZH]: '佛七共修', [Language.EN]: 'Retreats', [Language.JP]: 'リトリート', [Language.FR]: 'Retraites' },
  subCourse: { [Language.ZH]: '戒律課程', [Language.EN]: 'Courses', [Language.JP]: 'コース', [Language.FR]: 'Cours' },
  subLecture: { [Language.ZH]: '法音開示', [Language.EN]: 'Talks', [Language.JP]: '法話', [Language.FR]: 'Discours' },

  // Teachings
  subText: { [Language.ZH]: '法海文集', [Language.EN]: 'Dharma Texts', [Language.JP]: '法海文集', [Language.FR]: 'Textes du Dharma' },
  subAudio: { [Language.ZH]: '法音宣流', [Language.EN]: 'Dharma Sounds', [Language.JP]: '法音宣流', [Language.FR]: 'Sons du Dharma' },

  // Links
  subNanlinSites: { [Language.ZH]: '南林相關網站', [Language.EN]: 'Nanlin Websites', [Language.JP]: '南林関連サイト', [Language.FR]: 'Sites Web de Nanlin' },
  subSanghaFriends: { [Language.ZH]: '台灣聯誼僧團', [Language.EN]: 'Fellowship Sangha', [Language.JP]: '台湾聯誼僧団', [Language.FR]: 'Sangha de l\'Amitié' },
};

// Image URLs (Scenery/Zen) from Unsplash
const IMAGES = {
  STUPA: 'https://images.unsplash.com/photo-1542645976-b51b32d5612c?q=80&w=800&auto=format&fit=crop', // Temple roof/sky
  NATURE_1: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop', // Forest light
  ZEN_1: 'https://images.unsplash.com/photo-1528360983277-13d9b663d4d6?q=80&w=800&auto=format&fit=crop', // Zen stones
  INCENSE: 'https://images.unsplash.com/photo-1602606554460-c74c1071d794?q=80&w=800&auto=format&fit=crop', // Incense smoke
  LOTUS: 'https://images.unsplash.com/photo-1516205651411-a416745265dd?q=80&w=800&auto=format&fit=crop', // Lotus
  MONK: 'https://images.unsplash.com/photo-1599894019794-5cb39c760431?q=80&w=800&auto=format&fit=crop', // Robes/Monk abstract
  MOUNTAIN: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?q=80&w=800&auto=format&fit=crop', // Misty mountains
  BOOKS: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?q=80&w=800&auto=format&fit=crop', // Old books
  LANTERN: 'https://images.unsplash.com/photo-1533256070097-f571b05877c2?q=80&w=800&auto=format&fit=crop', // Lanterns
  PATH: 'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?q=80&w=800&auto=format&fit=crop', // Forest path
};

export const MOCK_CONTENT: ContentItem[] = [
  // --- NEWS / EVENTS (最新消息/活動) ---
  {
    id: 'e_newyear',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '新年開塔', [Language.EN]: 'New Year Stupa Opening', [Language.JP]: '新年仏塔開扉', [Language.FR]: 'Ouverture du Stupa' },
    description: { [Language.ZH]: '新春佳節，南林佛塔開放瞻禮。祈願國泰民安，正法久住，大眾福慧增長。', [Language.EN]: 'The Stupa is open for worship during the New Year.', [Language.JP]: '新春に仏塔を開放し、参拝を受け付けます。', [Language.FR]: 'Le Stupa est ouvert au culte.' },
    thumbnail: IMAGES.STUPA,
    date: '2026-01-29',
    tags: ['news', 'event', 'calendar', 'ceremony']
  },
  {
    id: 'e_meritrobe',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '功德衣法會', [Language.EN]: 'Merit Robe Ceremony', [Language.JP]: '功徳衣法要', [Language.FR]: 'Offrande de robes' },
    description: { [Language.ZH]: '僧團安居圓滿，供養功德衣，種植無上福田。', [Language.EN]: 'Offering merit robes after the rainy season retreat.', [Language.JP]: '安居が円満に終了し、功徳衣を供養します。', [Language.FR]: 'Offrande de robes de mérite.' },
    thumbnail: IMAGES.MONK,
    date: '2025-10-15',
    tags: ['news', 'event', 'calendar', 'ceremony']
  },
  {
    id: 'e_mengshan',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '蒙山法會', [Language.EN]: 'Mengshan Service', [Language.JP]: '蒙山施食法要', [Language.FR]: 'Service Mengshan' },
    description: { [Language.ZH]: '冥陽兩利，普施飲食，救拔幽冥眾生，廣結善緣。', [Language.EN]: 'Offering food to alleviate suffering for all beings.', [Language.JP]: '幽冥の衆生を救うための施食法要。', [Language.FR]: 'Offrir de la nourriture.' },
    thumbnail: IMAGES.LANTERN,
    date: '2025-08-10',
    tags: ['news', 'event', 'calendar', 'ceremony']
  },
  {
    id: 'e_zhitian',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '齋天法會', [Language.EN]: 'Offerings to Devas', [Language.JP]: '齋天法要', [Language.FR]: 'Offrandes aux Devas' },
    description: { [Language.ZH]: '感恩諸天護法護持正法，祈求新的一年平安吉祥。', [Language.EN]: 'Thanking the Devas for protecting the Dharma.', [Language.JP]: '諸天の守護に感謝し、新年の平安を祈願します。', [Language.FR]: 'Remercier les Devas.' },
    thumbnail: IMAGES.INCENSE,
    date: '2025-02-05',
    tags: ['news', 'event', 'calendar', 'ceremony']
  },
  {
    id: 'e_retreat7',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '佛七共修通啟', [Language.EN]: 'Buddha Seven Retreat Notice', [Language.JP]: '仏七共修のお知らせ', [Language.FR]: 'Avis de retraite' },
    description: { [Language.ZH]: '精進念佛，剋期取證。下期佛七將於4月初舉行。', [Language.EN]: 'Diligent recitation of Buddha\'s name.', [Language.JP]: '精進念仏。4月初旬の仏七の申し込み受付。', [Language.FR]: 'Récitation diligente.' },
    thumbnail: IMAGES.PATH,
    date: '2025-03-01',
    tags: ['news', 'retreat', 'calendar']
  },

  // --- ABOUT NANLIN ---
  {
    id: 'a_overview',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '道場緣起', [Language.EN]: 'Monastery Origins', [Language.JP]: '道場縁起', [Language.FR]: 'Origines du monastère' },
    description: { [Language.ZH]: '南林尼僧苑創立於眾緣和合之下，承先師悲願所建，建寺安僧，以弘揚正法、培育僧才、利樂眾生為志，於山林幽靜之地建立清淨修行環境。', [Language.EN]: 'Established to continue the Master\'s vow, to spread the Dharma, train the Sangha, and benefit all beings.', [Language.JP]: '先師の悲願を受け継ぎ、正法を広め、僧才を育成し、衆生を利するために建立されました。', [Language.FR]: 'Établi pour continuer le vœu du Maître, répandre le Dharma et former la Sangha.' },
    thumbnail: IMAGES.MOUNTAIN,
    date: '2024-12-01',
    tags: ['about', 'overview']
  },
  {
    id: 'a_lineage',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '法脈源流', [Language.EN]: 'Lineage Source', [Language.JP]: '法脈の源流', [Language.FR]: 'Source de la lignée' },
    description: { [Language.ZH]: '本苑承續佛陀清淨戒法，延續比丘尼正脈，強調戒體清淨與如法修學，確保法脈不斷、慧命相續。', [Language.EN]: 'Continuing the pure precepts of the Buddha and the Bhikkhuni lineage, ensuring the continuity of wisdom life.', [Language.JP]: '仏陀の清浄な戒法を受け継ぎ、比丘尼の正脈を延ばし、法脈を絶やさないことを強調します。', [Language.FR]: 'Poursuivre les préceptes purs du Bouddha et la lignée des Bhikkhunis.' },
    thumbnail: IMAGES.ZEN_1,
    date: '2024-12-01',
    tags: ['about', 'lineage']
  },
  {
    id: 'a_patriarchs',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '法脈祖師', [Language.EN]: 'Lineage Patriarchs', [Language.JP]: '法脈祖師', [Language.FR]: 'Patriarches' },
    description: { [Language.ZH]: '介紹歷代傳承祖師之德行與貢獻，飲水思源，策勵後學。', [Language.EN]: 'Introduction to the virtues and contributions of lineage patriarchs.', [Language.JP]: '歴代の祖師の徳行と貢献を紹介。', [Language.FR]: 'Introduction aux vertus des patriarches.' },
    thumbnail: IMAGES.INCENSE,
    date: '2024-12-01',
    tags: ['about', 'patriarchs']
  },
  {
    id: 'a_goals',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '僧團目標', [Language.EN]: 'Sangha Goals', [Language.JP]: '僧団の目標', [Language.FR]: 'Objectifs de la Sangha' },
    description: { [Language.ZH]: '建立清淨僧團，弘法利生，教育培訓菩薩比丘尼，守護戒律道統。', [Language.EN]: 'Establishing a pure Sangha, spreading Dharma, training Bodhisattva Bhikkhunis, and guarding the Vinaya tradition.', [Language.JP]: '清浄な僧団を建立し、仏法を広め、菩薩比丘尼を教育し、戒律の伝統を守る。', [Language.FR]: 'Établir une Sangha pure, répandre le Dharma, former des Bhikkhunis et garder la tradition du Vinaya.' },
    thumbnail: IMAGES.LOTUS,
    date: '2024-12-01',
    tags: ['about', 'goals']
  },
  {
    id: 'a_daily',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '修行日常', [Language.EN]: 'Daily Practice', [Language.JP]: '修行の日常', [Language.FR]: 'Pratique quotidienne' },
    description: { [Language.ZH]: '日常作息以持戒、念佛、誦經、經行、勞作與課誦為主，養成安住寂靜、覺照自心的清淨生活。', [Language.EN]: 'Daily routine includes precepts, chanting, sutra recitation, walking meditation, work, and liturgy, cultivating a life of peace and awareness.', [Language.JP]: '日常の生活は、持戒、念仏、読経、経行、作務、課誦を中心とし、寂静に安住し、自心を照らす清浄な生活を養う。', [Language.FR]: 'La routine quotidienne comprend les préceptes, le chant, la récitation de sutras, la méditation et le travail.' },
    thumbnail: IMAGES.PATH,
    date: '2024-12-01',
    tags: ['about', 'daily']
  },
  {
    id: 'a_ordination',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '戒璮受戒', [Language.EN]: 'Ordination', [Language.JP]: '受戒', [Language.FR]: 'Ordination' },
    description: { [Language.ZH]: '說明沙彌尼戒、式叉摩那戒與二部僧比丘尼戒之清淨傳承與莊嚴意義。', [Language.EN]: 'Explaining the pure lineage and significance of Bhikkhuni ordination.', [Language.JP]: '比丘尼戒の清浄な伝承と意義の説明。', [Language.FR]: 'Expliquer l\'ordination.' },
    thumbnail: IMAGES.INCENSE,
    date: '2024-12-01',
    tags: ['about', 'ordination_intro']
  },

  // --- INSTITUTE (Now part of About) ---
  {
    id: 'i_philosophy',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '教育理念', [Language.EN]: 'Philosophy', [Language.JP]: '教育理念', [Language.FR]: 'Philosophie' },
    description: { [Language.ZH]: '依律學佛，福慧雙修，知行合一。', [Language.EN]: 'Study by precepts, cultivate merit and wisdom.', [Language.JP]: '律による仏教学習、福慧双修。', [Language.FR]: 'Étudier par les préceptes.' },
    thumbnail: IMAGES.BOOKS,
    date: '2025-01-10',
    tags: ['about', 'institute']
  },
  {
    id: 'i_system',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '修學體制', [Language.EN]: 'Education System', [Language.JP]: '修学体制', [Language.FR]: 'Système éducatif' },
    description: { [Language.ZH]: '分級循序漸進的修學歷程。', [Language.EN]: 'Progressive stages of education.', [Language.JP]: '段階的な修学課程。', [Language.FR]: 'Étapes progressives.' },
    thumbnail: IMAGES.ZEN_1,
    date: '2025-01-10',
    tags: ['about', 'institute']
  },
  {
    id: 'i_curriculum',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '分級課程', [Language.EN]: 'Curriculum', [Language.JP]: 'カリキュラム', [Language.FR]: 'Cursus' },
    description: { [Language.ZH]: '涵蓋戒學、定學、慧學、行學與願學。', [Language.EN]: 'Covering Precepts, Meditation, Wisdom, Practice, Vows.', [Language.JP]: '戒・定・慧・行・願を網羅。', [Language.FR]: 'Couvrant les préceptes, la méditation.' },
    thumbnail: IMAGES.BOOKS,
    date: '2025-01-10',
    tags: ['about', 'institute']
  },
  {
    id: 'i_admissions',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '招生簡章', [Language.EN]: 'Admissions', [Language.JP]: '募集要項', [Language.FR]: 'Admissions' },
    description: { [Language.ZH]: '歡迎發心出家或短期修學之女性信眾報名。', [Language.EN]: 'Welcoming female practitioners.', [Language.JP]: '女性信徒の応募を歓迎します。', [Language.FR]: 'Bienvenue aux pratiquantes.' },
    thumbnail: IMAGES.PATH,
    date: '2025-01-10',
    tags: ['about', 'institute']
  },

  // --- PRECEPTS (Daily Practice / 修行日常) ---
  {
    id: 'p_overview',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '戒律行持總覽', [Language.EN]: 'Precepts Practice Overview', [Language.JP]: '戒律行持概要', [Language.FR]: 'Aperçu de la pratique des préceptes' },
    description: { [Language.ZH]: '戒律是佛法的根本，也是僧團清淨的基石。南林尼僧苑以戒為師，將戒律融入生活，讓修行自然流入日常。', [Language.EN]: 'Precepts are the root of Dharma and the foundation of a pure Sangha. Nanlin integrates precepts into daily life.', [Language.JP]: '戒律は仏法の根本であり、僧団の清浄の礎です。', [Language.FR]: 'Les préceptes sont la racine du Dharma.' },
    thumbnail: IMAGES.ZEN_1,
    date: '2024-12-01',
    tags: ['precepts', 'monastery_rules']
  },
  {
    id: 'p_alms',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '托缽制度', [Language.EN]: 'Alms Round', [Language.JP]: '托鉢制度', [Language.FR]: 'Tournée d\'aumônes' },
    description: { [Language.ZH]: '學習佛世芳規，透過托缽實踐少欲知足與感恩。', [Language.EN]: 'Practicing contentment and gratitude through alms.', [Language.JP]: '托鉢を通じて少欲知足と感謝を実践。', [Language.FR]: 'Pratiquer le contentement.' },
    thumbnail: IMAGES.MONK,
    date: '2024-11-15',
    tags: ['precepts', 'monastery_rules']
  },
  {
    id: 'p_noon',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '過午不食', [Language.EN]: 'No Food After Noon', [Language.JP]: '午後不食', [Language.FR]: 'Pas de repas après midi' },
    description: { [Language.ZH]: '遵守佛制，午後不食，調伏貪欲。', [Language.EN]: 'Following Buddha\'s rule to subdue greed.', [Language.JP]: '仏制に従い、貪欲を調伏する。', [Language.FR]: 'Suivre la règle de Bouddha.' },
    thumbnail: IMAGES.ZEN_1,
    date: '2024-11-15',
    tags: ['precepts', 'monastery_rules']
  },
  {
    id: 'p_money',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '不捉金銀', [Language.EN]: 'No Handling Money', [Language.JP]: '不捉金銀', [Language.FR]: 'Ne pas manipuler d\'argent' },
    description: { [Language.ZH]: '遠離金錢束縛，長養清淨道心。', [Language.EN]: 'Avoiding money to cultivate purity.', [Language.JP]: '金銭の束縛から離れる。', [Language.FR]: 'Éviter l\'argent.' },
    thumbnail: IMAGES.LOTUS,
    date: '2024-11-15',
    tags: ['precepts', 'monastery_rules']
  },
  {
    id: 'p_robes',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '佛世法服', [Language.EN]: 'Dharma Robes', [Language.JP]: '仏世の法衣', [Language.FR]: 'Robes du Dharma' },
    description: { [Language.ZH]: '穿著佛制法服，回歸僧儀本質。', [Language.EN]: 'Wearing robes to return to monastic essence.', [Language.JP]: '仏制の法衣を身に着ける。', [Language.FR]: 'Porter des robes.' },
    thumbnail: IMAGES.MONK,
    date: '2024-11-15',
    tags: ['precepts', 'monastery_rules']
  },
  {
    id: 'p_recitation',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '半月說戒', [Language.EN]: 'Precepts Recitation', [Language.JP]: '半月説戒', [Language.FR]: 'Récitation des préceptes' },
    description: { [Language.ZH]: '定期誦戒、共修省察，讓戒法深入僧心。', [Language.EN]: 'Regular recitation and introspection to deepen the precepts.', [Language.JP]: '定期的な誦戒と省察により、戒法を深める。', [Language.FR]: 'Récitation régulière.' },
    thumbnail: IMAGES.INCENSE,
    date: '2024-11-15',
    tags: ['precepts', 'rituals']
  },
  {
    id: 'p_vassa',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '安居自恣', [Language.EN]: 'Vassa', [Language.JP]: '安居自恣', [Language.FR]: 'Vassa' },
    description: { [Language.ZH]: '三月安居，內省修德，自恣悔過，深化修行。', [Language.EN]: 'Three-month retreat for introspection and repentance.', [Language.JP]: '三ヶ月の安居、内省と悔過。', [Language.FR]: 'Retraite de trois mois.' },
    thumbnail: IMAGES.NATURE_1,
    date: '2024-11-15',
    tags: ['precepts', 'rituals']
  },
  {
    id: 'p_admonition',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '廣教誡', [Language.EN]: 'Comprehensive Admonitions', [Language.JP]: '広教誡', [Language.FR]: 'Admonestations complètes' },
    description: { [Language.ZH]: '僧俗共同遵守佛陀教誡，培養清淨心行。', [Language.EN]: 'Sangha and laity observing Buddha\'s admonitions together.', [Language.JP]: '僧俗共に仏陀の教誡を守る。', [Language.FR]: 'Sangha et laïcs observent les admonestations.' },
    thumbnail: IMAGES.BOOKS,
    date: '2024-11-15',
    tags: ['precepts', 'admonition']
  },
  {
    id: 'p_ordination',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '如法傳戒', [Language.EN]: 'Ordination', [Language.JP]: '如法伝戒', [Language.FR]: 'Ordination' },
    description: { [Language.ZH]: '說明沙彌尼戒、式叉摩那戒與二部僧比丘尼戒之清淨傳承與莊嚴意義。', [Language.EN]: 'Explaining the pure lineage and significance of Bhikkhuni ordination.', [Language.JP]: '比丘尼戒の清浄な伝承と意義の説明。', [Language.FR]: 'Expliquer l\'ordination.' },
    thumbnail: IMAGES.STUPA,
    date: '2024-11-15',
    tags: ['precepts', 'ordination']
  },
  
  // --- STUPA ---
  {
    id: 's_relics',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '舍利由來與恭迎因緣', [Language.EN]: 'Origin of Relics', [Language.JP]: '舎利の由来', [Language.FR]: 'Origines des reliques' },
    description: { [Language.ZH]: '南林佛塔為供奉佛陀舍利之聖地，介紹佛陀舍利蒞臨南林之殊勝因緣，象徵佛法常住。', [Language.EN]: 'The auspicious causes for the relics arriving at Nanlin, symbolizing the eternal presence of Dharma.', [Language.JP]: '仏舎利が到来した因縁。', [Language.FR]: 'Les causes auspicieuses.' },
    thumbnail: IMAGES.STUPA,
    date: '2024-10-01',
    tags: ['stupa', 'origins']
  },
  {
    id: 's_history',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '建塔理念與歷史', [Language.EN]: 'Construction History & Philosophy', [Language.JP]: '建立理念と歴史', [Language.FR]: 'Histoire et Philosophie' },
    description: { [Language.ZH]: '回顧南林佛塔從起心動念到落成啟用的歷史軌跡，以及其蘊含的深遠建塔理念。', [Language.EN]: 'Reviewing the history and deep philosophy behind the construction of the Nanlin Stupa.', [Language.JP]: '南林仏塔の建設の歴史と理念。', [Language.FR]: 'Histoire et philosophie.' },
    thumbnail: IMAGES.MOUNTAIN,
    date: '2024-10-01',
    tags: ['stupa', 'history']
  },
  {
    id: 's_rituals',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '禮塔儀軌與修持方式', [Language.EN]: 'Stupa Rituals & Practice', [Language.JP]: '礼塔儀軌と修持', [Language.FR]: 'Rituels du Stupa' },
    description: { [Language.ZH]: '詳細解說繞塔、禮拜的正確儀軌，以及在塔前修持的觀想與心態，引領信眾生起恭敬心。', [Language.EN]: 'Correct rituals for circumambulation and veneration, guiding devotees to generate respect.', [Language.JP]: '正しい礼拝儀軌と心構え。', [Language.FR]: 'Rituels corrects.' },
    thumbnail: IMAGES.PATH,
    date: '2024-10-01',
    tags: ['stupa', 'rituals']
  },
  {
    id: 's_offerings',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '供養方式與功德回向', [Language.EN]: 'Offerings & Merit Dedication', [Language.JP]: '供養と回向', [Language.FR]: 'Offrandes et Mérite' },
    description: { [Language.ZH]: '介紹香、花、燈、水等供養方式的意義，以及如何將禮塔功德回向法界眾生。', [Language.EN]: 'The meaning of offerings like incense, flowers, and light, and how to dedicate merit.', [Language.JP]: '供養の意味と功徳の回向。', [Language.FR]: 'Signification des offrandes.' },
    thumbnail: IMAGES.LANTERN,
    date: '2024-10-01',
    tags: ['stupa', 'offerings']
  },
  {
    id: 's_prayer',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '信眾祈福導引', [Language.EN]: 'Prayer Guide for Devotees', [Language.JP]: '信徒祈願ガイド', [Language.FR]: 'Guide de prière' },
    description: { [Language.ZH]: '提供信眾在佛塔前祈福的導引，幫助大眾安住身心，發廣大願，增長福慧。', [Language.EN]: 'Guiding devotees in prayer to settle the mind and make great vows.', [Language.JP]: '信徒のための祈願ガイド。', [Language.FR]: 'Guide de prière.' },
    thumbnail: IMAGES.INCENSE,
    date: '2024-10-01',
    tags: ['stupa', 'prayer']
  },

  // --- MASTER (Founding Abbot / 開山方丈) ---
  {
    id: 'm_bio',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '生平事略', [Language.EN]: 'Biography', [Language.JP]: '略歴', [Language.FR]: 'Biographie' },
    description: { [Language.ZH]: '回顧先師的修行歷程與出家因緣。', [Language.EN]: 'Reviewing the Master\'s journey.', [Language.JP]: '先師の修行の道のり。', [Language.FR]: 'Le parcours du Maître.' },
    thumbnail: IMAGES.INCENSE,
    date: '2024-09-01',
    tags: ['master', 'bio']
  },
  {
    id: 'm_words_1',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '法語選粹', [Language.EN]: 'Selected Dharma Words', [Language.JP]: '法語選', [Language.FR]: 'Mots du Dharma' },
    description: { [Language.ZH]: '先師慈悲開示，句句指歸淨土，導引眾生離苦得樂。', [Language.EN]: 'Compassionate teachings from the Master, pointing to the Pure Land.', [Language.JP]: '先師の慈悲深い教え。', [Language.FR]: 'Enseignements compatissants.' },
    thumbnail: IMAGES.ZEN_1,
    date: '2024-09-01',
    tags: ['master', 'words']
  },
  {
    id: 'm_video_collection',
    type: ContentType.VIDEO,
    title: { [Language.ZH]: '開示影音典藏', [Language.EN]: 'Video Teachings Archive', [Language.JP]: '説法映像アーカイブ', [Language.FR]: 'Archives vidéo' },
    description: { [Language.ZH]: '先師珍貴的影音開示紀錄。', [Language.EN]: 'Precious video recordings.', [Language.JP]: '貴重な説法録画。', [Language.FR]: 'Enregistrements précieux.' },
    thumbnail: IMAGES.MONK,
    date: '2024-09-01',
    tags: ['master', 'video_collection']
  },

  // --- VOLUNTEERS ---
  {
    id: 'v_school',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '淨心學堂', [Language.EN]: 'Pure Mind School', [Language.JP]: '浄心学堂', [Language.FR]: 'École de l\'Esprit Pur' },
    description: { [Language.ZH]: '志工基礎培訓與禮儀教育。', [Language.EN]: 'Volunteer training and etiquette.', [Language.JP]: 'ボランティア研修。', [Language.FR]: 'Formation des bénévoles.' },
    thumbnail: IMAGES.BOOKS,
    date: '2025-01-05',
    tags: ['volunteers', 'school']
  },
  {
    id: 'v_recruit',
    type: ContentType.ARTICLE,
    title: { [Language.ZH]: '南林園丁', [Language.EN]: 'Nanlin Gardeners', [Language.JP]: '南林の庭師', [Language.FR]: 'Jardiniers de Nanlin' },
    description: { [Language.ZH]: '僧俗和合，共護持道場。', [Language.EN]: 'Sangha and Laity protecting the monastery.', [Language.JP]: '僧俗和合し、道場を守る。', [Language.FR]: 'Protéger le monastère.' },
    thumbnail: IMAGES.LOTUS,
    date: '2025-01-05',
    tags: ['volunteers', 'recruit']
  },

  // --- TEACHINGS ---
  // Sub-tab: Text (法海文集)
  {
    id: 't_qing_admonitions',
    type: ContentType.PDF,
    title: { [Language.ZH]: '清和尚廣教誡', [Language.EN]: 'Master Qing\'s Admonitions', [Language.JP]: '清和尚広教誡', [Language.FR]: 'Admonestations de Maître Qing' },
    description: { [Language.ZH]: '收錄清和尚對於戒律與修行的重要教誡。', [Language.EN]: 'Collection of important admonitions by Master Qing.', [Language.JP]: '清和尚の重要な教誡集。', [Language.FR]: 'Collection d\'admonestations.' },
    thumbnail: IMAGES.BOOKS,
    date: '2023-12-01',
    tags: ['teachings', 'text']
  },
  {
    id: 't_de_admonitions',
    type: ContentType.PDF,
    title: { [Language.ZH]: '德和尚廣教誡', [Language.EN]: 'Master De\'s Admonitions', [Language.JP]: '徳和尚広教誡', [Language.FR]: 'Admonestations de Maître De' },
    description: { [Language.ZH]: '德和尚關於僧團倫理與修行的開示錄。', [Language.EN]: 'Master De\'s teachings on ethics and practice.', [Language.JP]: '徳和尚の倫理と修行に関する開示。', [Language.FR]: 'Enseignements sur l\'éthique.' },
    thumbnail: IMAGES.ZEN_1,
    date: '2023-11-15',
    tags: ['teachings', 'text']
  },
  {
    id: 't_ocean_precepts',
    type: ContentType.PDF,
    title: { [Language.ZH]: '戒海文集', [Language.EN]: 'Ocean of Precepts Collection', [Language.JP]: '戒海文集', [Language.FR]: 'Collection Océan des Préceptes' },
    description: { [Language.ZH]: '彙整歷代祖師對於戒律的精闢論述。', [Language.EN]: 'Compilation of treatises on precepts by patriarchs.', [Language.JP]: '歴代祖師の戒律に関する論述集。', [Language.FR]: 'Compilation de traités.' },
    thumbnail: IMAGES.NATURE_1,
    date: '2023-10-01',
    tags: ['teachings', 'text']
  },

  // Sub-tab: Audio/Video (法音宣流)
  {
    id: 'av_guanghua_admonitions',
    type: ContentType.AUDIO,
    title: { [Language.ZH]: '廣化律師教誡錄', [Language.EN]: 'Master Guang Hua\'s Admonitions', [Language.JP]: '広化律師教誡録', [Language.FR]: 'Admonestations de Maître Guang Hua' },
    description: { [Language.ZH]: '廣化老和尚生前珍貴的戒律開示錄音。', [Language.EN]: 'Precious audio recordings of Master Guang Hua.', [Language.JP]: '広化老和尚の貴重な戒律開示録音。', [Language.FR]: 'Enregistrements précieux.' },
    thumbnail: IMAGES.MONK,
    date: '2024-01-01',
    tags: ['teachings', 'audio']
  },
  {
    id: 'av_guanghua_memorial',
    type: ContentType.VIDEO,
    title: { [Language.ZH]: '廣化律師紀念專輯', [Language.EN]: 'Master Guang Hua Memorial Album', [Language.JP]: '広化律師記念アルバム', [Language.FR]: 'Album mémorial' },
    description: { [Language.ZH]: '緬懷廣化律師一生弘揚戒律的行誼。', [Language.EN]: 'Commemorating the life of Master Guang Hua.', [Language.JP]: '広化律師の生涯を偲ぶ。', [Language.FR]: 'Commémoration de la vie du Maître.' },
    thumbnail: IMAGES.INCENSE,
    date: '2024-02-01',
    tags: ['teachings', 'audio']
  },
  {
    id: 'av_guanghua_stories',
    type: ContentType.AUDIO,
    title: { [Language.ZH]: '廣化老和尚說故事', [Language.EN]: 'Master Guang Hua Tells Stories', [Language.JP]: '広化老和尚の昔話', [Language.FR]: 'Histoires de Maître Guang Hua' },
    description: { [Language.ZH]: '深入淺出，以故事譬喻佛法大意。', [Language.EN]: 'Simple stories explaining profound Dharma meanings.', [Language.JP]: '物語を通して仏法の意味を説く。', [Language.FR]: 'Histoires simples.' },
    thumbnail: IMAGES.PATH,
    date: '2024-03-01',
    tags: ['teachings', 'audio']
  },
  {
    id: 'av_guoqing',
    type: ContentType.VIDEO,
    title: { [Language.ZH]: '南林廣教誡-上果下清律師', [Language.EN]: 'Nanlin Admonitions: Ven. Guo Qing', [Language.JP]: '南林広教誡-果清律師', [Language.FR]: 'Admonitions : Ven. Guo Qing' },
    description: { [Language.ZH]: '果清律師蒞臨南林之開示紀錄。', [Language.EN]: 'Teachings by Venerable Guo Qing at Nanlin.', [Language.JP]: '果清律師の南林での開示記録。', [Language.FR]: 'Enseignements du Vénérable Guo Qing.' },
    thumbnail: IMAGES.MOUNTAIN,
    date: '2024-04-01',
    tags: ['teachings', 'audio']
  },
  {
    id: 'av_xingde',
    type: ContentType.VIDEO,
    title: { [Language.ZH]: '南林廣教誡-上性下德律師', [Language.EN]: 'Nanlin Admonitions: Ven. Xing De', [Language.JP]: '南林広教誡-性徳律師', [Language.FR]: 'Admonitions : Ven. Xing De' },
    description: { [Language.ZH]: '性德律師關於持戒與修行的重要開示。', [Language.EN]: 'Important teachings by Venerable Xing De.', [Language.JP]: '性徳律師の重要な開示。', [Language.FR]: 'Enseignements importants.' },
    thumbnail: IMAGES.ZEN_1,
    date: '2024-05-01',
    tags: ['teachings', 'audio']
  },
  {
    id: 'av_precepts_course',
    type: ContentType.VIDEO,
    title: { [Language.ZH]: '戒律課程', [Language.EN]: 'Precepts Course', [Language.JP]: '戒律コース', [Language.FR]: 'Cours sur les préceptes' },
    description: { [Language.ZH]: '系統性的戒律講解與實務應用。', [Language.EN]: 'Systematic explanation of precepts.', [Language.JP]: '体系的な戒律解説。', [Language.FR]: 'Explication systématique.' },
    thumbnail: IMAGES.BOOKS,
    date: '2024-06-01',
    tags: ['teachings', 'audio']
  },
  {
    id: 'av_moon_ocean',
    type: ContentType.EBOOK,
    title: { [Language.ZH]: '戒海明月', [Language.EN]: 'Moon in the Ocean of Precepts', [Language.JP]: '戒海明月', [Language.FR]: 'Lune dans l\'océan' },
    description: { [Language.ZH]: '探索戒律深義，如明月映照大海。', [Language.EN]: 'Exploring the deep meaning of precepts.', [Language.JP]: '戒律の深義を探求する。', [Language.FR]: 'Explorer le sens profond.' },
    thumbnail: IMAGES.NATURE_1,
    date: '2024-07-01',
    tags: ['teachings', 'audio']
  },
  {
    id: 'av_sutra',
    type: ContentType.VIDEO,
    title: { [Language.ZH]: '經論課程', [Language.EN]: 'Sutra Courses', [Language.JP]: '経論コース', [Language.FR]: 'Cours de Sutra' },
    description: { [Language.ZH]: '深入經藏，研習大乘經論。', [Language.EN]: 'Deep study of Mahayana Sutras.', [Language.JP]: '大乗経論の研究。', [Language.FR]: 'Étude approfondie.' },
    thumbnail: IMAGES.LANTERN,
    date: '2024-08-01',
    tags: ['teachings', 'audio']
  },

  // --- RELATED LINKS (NANLIN RELATED) ---
  {
    id: 'l_canada',
    type: ContentType.EXTERNAL_LINK,
    title: { [Language.ZH]: '加拿大南林弘法台', [Language.EN]: 'Canada Nanlin', [Language.JP]: 'カナダ南林', [Language.FR]: 'Canada Nanlin' },
    description: { [Language.ZH]: '南林尼僧苑在加拿大的弘法據點。', [Language.EN]: 'Nanlin Dharma propagation center in Canada.', [Language.JP]: 'カナダにある南林の布教拠点。', [Language.FR]: 'Centre de propagation du Dharma au Canada.' },
    thumbnail: IMAGES.MOUNTAIN,
    date: '2024-01-01',
    url: '#', // Placeholder
    tags: ['links', 'nanlin_sites']
  },
  {
    id: 'l_video',
    type: ContentType.EXTERNAL_LINK,
    title: { [Language.ZH]: '南林影音平台', [Language.EN]: 'Nanlin Video Platform', [Language.JP]: '南林動画プラットフォーム', [Language.FR]: 'Plateforme Vidéo Nanlin' },
    description: { [Language.ZH]: '收錄南林尼僧苑各類法會與開示影音。', [Language.EN]: 'Collection of videos of ceremonies and teachings.', [Language.JP]: '法要や説法の動画コレクション。', [Language.FR]: 'Collection de vidéos.' },
    thumbnail: IMAGES.LANTERN,
    date: '2024-01-01',
    url: 'https://www.youtube.com/@user-nanlin', // Plausible placeholder
    tags: ['links', 'nanlin_sites']
  },

  // --- RELATED LINKS (FELLOWSHIP SANGHA) ---
  {
    id: 'l_disciples',
    type: ContentType.EXTERNAL_LINK,
    title: { [Language.ZH]: '廣公傳承弟子', [Language.EN]: 'Disciples of Master Guang Hua', [Language.JP]: '広公伝承の弟子', [Language.FR]: 'Disciples de Maître Guang Hua' },
    description: { [Language.ZH]: '廣化老和尚座下傳承之各道場與僧團。', [Language.EN]: 'Monasteries and Sanghas in the lineage of Master Guang Hua.', [Language.JP]: '広化老和尚の法脈を受け継ぐ道場と僧団。', [Language.FR]: 'Monastères de la lignée.' },
    thumbnail: IMAGES.ZEN_1,
    date: '2024-01-01',
    url: '#',
    tags: ['links', 'sangha_friends']
  },
];

export const NAV_ITEMS = [
  { id: 'news', label: { [Language.ZH]: '最新消息/活動', [Language.EN]: 'News & Events', [Language.JP]: 'ニュース', [Language.FR]: 'Nouvelles' } },
  { id: 'about', label: { [Language.ZH]: '關於南林', [Language.EN]: 'About Nanlin', [Language.JP]: '南林について', [Language.FR]: 'À propos' } },
  // 'institute' removed
  { id: 'precepts', label: { [Language.ZH]: '修行日常', [Language.EN]: 'Daily Practice', [Language.JP]: '修行の日常', [Language.FR]: 'Pratique quotidienne' } },
  { id: 'stupa', label: { [Language.ZH]: '南林佛塔', [Language.EN]: 'Stupa', [Language.JP]: '仏塔', [Language.FR]: 'Stupa' } },
  { id: 'master', label: { [Language.ZH]: '開山方丈', [Language.EN]: 'Founding Abbot', [Language.JP]: '開山方丈', [Language.FR]: 'Abbé fondateur' } },
  { id: 'teachings', label: { [Language.ZH]: '法海法藏', [Language.EN]: 'Dharma Treasury', [Language.JP]: '法海法蔵', [Language.FR]: 'Trésor du Dharma' } },
  { id: 'volunteers', label: { [Language.ZH]: '南林園丁', [Language.EN]: 'Volunteers', [Language.JP]: 'ボランティア', [Language.FR]: 'Bénévoles' } },
  { id: 'links', label: { [Language.ZH]: '相關連結', [Language.EN]: 'Links', [Language.JP]: 'リンク', [Language.FR]: 'Liens' } },
  { id: 'contact', label: { [Language.ZH]: '聯絡我們', [Language.EN]: 'Contact Us', [Language.JP]: '連絡先', [Language.FR]: 'Contact' } },
];

export const SUB_CATEGORIES = {
  about: [
    { id: 'all', label: UI_STRINGS.subAll },
    { id: 'overview', label: UI_STRINGS.subOverview },
    { id: 'lineage', label: UI_STRINGS.subLineage },
    { id: 'patriarchs', label: UI_STRINGS.subPatriarchs }, // Added
    { id: 'goals', label: UI_STRINGS.subGoals },
    { id: 'daily', label: UI_STRINGS.subDaily },
    { id: 'institute', label: UI_STRINGS.subInstitute }, 
    { id: 'ordination_intro', label: UI_STRINGS.subOrdinationIntro }, // Renamed from altar
    // relics removed
  ],
  // institute removed
  precepts: [
    { id: 'all', label: UI_STRINGS.subAll },
    { id: 'monastery_rules', label: UI_STRINGS.subMonasteryRules },
    { id: 'rituals', label: UI_STRINGS.subRituals },
    { id: 'admonition', label: UI_STRINGS.subAdmonition },
    { id: 'ordination', label: UI_STRINGS.subOrdination },
  ],
  stupa: [
    { id: 'all', label: UI_STRINGS.subAll },
    { id: 'origins', label: UI_STRINGS.subOrigins },
    { id: 'history', label: UI_STRINGS.subStupaHistory }, // Added
    { id: 'rituals', label: UI_STRINGS.subStupaRituals },
    { id: 'offerings', label: UI_STRINGS.subStupaOfferings }, // Added
    { id: 'prayer', label: UI_STRINGS.subStupaPrayer }, // Added
  ],
  master: [
    { id: 'all', label: UI_STRINGS.subAll },
    { id: 'bio', label: UI_STRINGS.subBio },
    { id: 'words', label: UI_STRINGS.subWords }, // Added
    { id: 'video_collection', label: UI_STRINGS.subVideoCollection }, // Renamed
  ],
  volunteers: [
    { id: 'all', label: UI_STRINGS.subAll },
    { id: 'school', label: UI_STRINGS.subSchool },
    { id: 'community', label: UI_STRINGS.subCommunity },
    { id: 'recruit', label: UI_STRINGS.subRecruit },
    { id: 'video', label: UI_STRINGS.subVolVideo },
  ],
  news: [
    { id: 'all', label: UI_STRINGS.subAll },
    { id: 'ceremony', label: UI_STRINGS.subCeremony },
    { id: 'retreat', label: UI_STRINGS.subRetreat },
    { id: 'course', label: UI_STRINGS.subCourse },
    { id: 'lecture', label: UI_STRINGS.subLecture },
  ],
  teachings: [
    { id: 'all', label: UI_STRINGS.subAll },
    { id: 'text', label: UI_STRINGS.subText },
    { id: 'audio', label: UI_STRINGS.subAudio },
  ],
  links: [
    { id: 'all', label: UI_STRINGS.subAll },
    { id: 'nanlin_sites', label: UI_STRINGS.subNanlinSites },
    { id: 'sangha_friends', label: UI_STRINGS.subSanghaFriends },
  ],
};