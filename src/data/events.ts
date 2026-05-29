export interface SpaceEvent {
  id: number;
  titleAr: string;
  titleEn: string;
  date: string;
  locationAr: string;
  locationEn: string;
  tag: string;
  registerUrl: string;
}

// Only confirmed real upcoming events (after 2026-05-29)
export const EVENTS: SpaceEvent[] = [
  {
    id: 1,
    titleAr: "أسبوع الفضاء العالمي 2026",
    titleEn: "World Space Week 2026",
    date: "2026-10-04",
    locationAr: "عالمي (يشمل السعودية)",
    locationEn: "Global (incl. Saudi Arabia)",
    tag: "سنوي",
    registerUrl: "https://www.worldspaceweek.org",
  },
  {
    id: 2,
    titleAr: "فعاليات هيئة الفضاء السعودية",
    titleEn: "Saudi Space Authority Events",
    date: "2026-06-01",
    locationAr: "المملكة العربية السعودية",
    locationEn: "Saudi Arabia",
    tag: "رسمي",
    registerUrl: "https://www.space.gov.sa/en/events/",
  },
];

export interface Bulletin {
  id: number;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  date: string;
  sourceUrl: string;
}

// Real verified facts with source links
export const BULLETINS: Bulletin[] = [
  {
    id: 1,
    titleAr: "أول سعوديَّين على محطة الفضاء الدولية — مايو 2023",
    titleEn: "First Two Saudis Reach the ISS — May 2023",
    summaryAr: "علي القرني ورَيَّانة برناوي وصلا المحطة الدولية في 21 مايو 2023 ضمن مهمة Axiom Ax-2 مع SpaceX، وأمضيا 10 أيام على متنها.",
    summaryEn: "Ali AlQarni and Rayyanah Barnawi reached the ISS on 21 May 2023 aboard Axiom Space's Ax-2 mission with SpaceX, spending 10 days onboard.",
    date: "2023-05-21",
    sourceUrl: "https://www.axiomspace.com/missions/ax2",
  },
  {
    id: 2,
    titleAr: "القمر الصناعي السعودي الأول SaudiSat-1 — 2000",
    titleEn: "Saudi Arabia's First Satellite SaudiSat-1 — 2000",
    summaryAr: "أُطلق القمر الصناعي SaudiSat-1 في 26 سبتمبر 2000 من بايكونور بكازاخستان، وكان مشروعاً لمعهد الأبحاث بجامعة الملك عبدالعزيز.",
    summaryEn: "SaudiSat-1 was launched on 26 September 2000 from Baikonur, Kazakhstan, as a project by King Abdulaziz University's research institute.",
    date: "2000-09-26",
    sourceUrl: "https://space.skyrocket.de/doc_sdat/saudisat-1.htm",
  },
  {
    id: 3,
    titleAr: "رؤية الفضاء السعودية 2030",
    titleEn: "Saudi Space Vision 2030",
    summaryAr: "تهدف المملكة لجعل قطاع الفضاء يساهم بـ 2.4 مليار دولار في الناتج المحلي وخلق أكثر من 10,000 وظيفة وطنية بحلول 2030.",
    summaryEn: "Saudi Arabia aims to grow its space sector to contribute $2.4 billion to GDP and create over 10,000 national jobs by 2030.",
    date: "2022-12-01",
    sourceUrl: "https://www.space.gov.sa/en/saudi-space-strategy/",
  },
];

export const LEARN_ITEMS = [
  {
    id: 1,
    titleAr: "ما هو الفضاء الخارجي؟",
    titleEn: "What is Outer Space?",
    descAr: "الفضاء الخارجي يبدأ رسمياً على ارتفاع 100 كم فوق سطح الأرض (خط كارمان). هو منطقة شاسعة شبه فارغة تحتوي على المجرات والنجوم والكواكب.",
    descEn: "Outer space officially begins 100 km above Earth (the Kármán line). It is a near-vacuum containing galaxies, stars, and planets.",
    icon: "🌌",
  },
  {
    id: 2,
    titleAr: "المملكة وبرنامج الفضاء",
    titleEn: "Saudi Arabia & Space",
    descAr: "أسّست المملكة هيئة الفضاء السعودية عام 2018، وأطلقت رائدَي فضاء إلى المحطة الدولية عام 2023، وتستهدف ريادة الفضاء ضمن رؤية 2030.",
    descEn: "Saudi Arabia founded its Space Authority in 2018, sent two astronauts to the ISS in 2023, and targets space leadership under Vision 2030.",
    icon: "🇸🇦",
  },
  {
    id: 3,
    titleAr: "الأقمار الصناعية السعودية",
    titleEn: "Saudi Satellites",
    descAr: "أطلقت المملكة SaudiSat-1 عام 2000 كأول قمر صناعي سعودي، تلته عدة أقمار للاتصالات والاستشعار عن بُعد حتى اليوم.",
    descEn: "Saudi Arabia launched SaudiSat-1 in 2000 as its first satellite, followed by several more for communications and remote sensing.",
    icon: "📡",
  },
  {
    id: 4,
    titleAr: "كيف تعمل الصواريخ؟",
    titleEn: "How Do Rockets Work?",
    descAr: "وفق قانون نيوتن الثالث: تُقذف الغازات للخلف بقوة فتندفع الصاروخ للأمام. للخروج من جاذبية الأرض تحتاج سرعة 11.2 كم/ثانية.",
    descEn: "Newton's 3rd law: gas expelled backward propels the rocket forward. Earth escape velocity requires ~11.2 km/s.",
    icon: "🚀",
  },
];
