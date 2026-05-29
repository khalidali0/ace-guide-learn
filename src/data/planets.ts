export interface Planet {
  id: string;
  nameAr: string;
  nameEn: string;
  color: string;
  emissive: string;
  atmosphereColor: string;
  nasaQuery: string;
  distanceSun: string;
  diameter: string;
  moonsCount: number;
  dayLength: string;
  descAr: string;
  descEn: string;
}

export const PLANETS: Planet[] = [
  {
    id: "earth",
    nameAr: "الأرض",
    nameEn: "Earth",
    color: "#1e88e5",
    emissive: "#0d3b6e",
    atmosphereColor: "#4fc3f7",
    nasaQuery: "Earth from space blue marble",
    distanceSun: "149.6 مليون كم",
    diameter: "12,742 كم",
    moonsCount: 1,
    dayLength: "24 ساعة",
    descAr: "كوكبنا الأزرق — الموطن الوحيد المعروف للحياة في الكون، يغطي الماء 71% من سطحه.",
    descEn: "Our blue planet — the only known home of life, with water covering 71% of its surface.",
  },
  {
    id: "mars",
    nameAr: "المريخ",
    nameEn: "Mars",
    color: "#d84315",
    emissive: "#5c1a00",
    atmosphereColor: "#ff7043",
    nasaQuery: "Mars surface rover Perseverance",
    distanceSun: "227.9 مليون كم",
    diameter: "6,779 كم",
    moonsCount: 2,
    dayLength: "24.6 ساعة",
    descAr: "الكوكب الأحمر — لونه من أكسيد الحديد. يمتلك أعلى بركان في المجموعة الشمسية (أولمبوس مونس).",
    descEn: "The Red Planet — its color comes from iron oxide. Home to the tallest volcano in the solar system, Olympus Mons.",
  },
  {
    id: "moon",
    nameAr: "القمر",
    nameEn: "Moon",
    color: "#bdbdbd",
    emissive: "#424242",
    atmosphereColor: "#e0e0e0",
    nasaQuery: "Moon lunar surface Apollo",
    distanceSun: "384,400 كم عن الأرض",
    diameter: "3,474 كم",
    moonsCount: 0,
    dayLength: "29.5 يوم",
    descAr: "القمر الطبيعي للأرض — أول جرم سماوي يطأه الإنسان (أبولو 11 عام 1969).",
    descEn: "Earth's natural satellite — the first celestial body stepped on by humans (Apollo 11, 1969).",
  },
  {
    id: "jupiter",
    nameAr: "المشتري",
    nameEn: "Jupiter",
    color: "#f5cba7",
    emissive: "#7b3f00",
    atmosphereColor: "#ffe0b2",
    nasaQuery: "Jupiter Great Red Spot Juno spacecraft",
    distanceSun: "778.5 مليون كم",
    diameter: "139,820 كم",
    moonsCount: 95,
    dayLength: "9.9 ساعة",
    descAr: "أكبر كواكب المجموعة الشمسية — كتلته أكبر من بقية الكواكب مجتمعة. العاصفة الحمراء الكبرى مستمرة منذ 350 سنة.",
    descEn: "The largest planet — more massive than all other planets combined. Its Great Red Spot storm has raged for 350+ years.",
  },
];
