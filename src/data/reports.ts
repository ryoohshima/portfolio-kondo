export const biography =
  "1994年生まれ。新聞社で7年間勤務し、2023年度に退社。渡英後、ウクライナを定期的に訪問し、戦争と戦時下の暮らしを言葉で伝えている。";
export const regionGroups = [
  { country: "ウクライナ", regions: ["リヴィウ", "キーウ", "ハルキウ"] },
];

export const reports = [
  {
    id: "kharkiv-afternoon",
    country: "ウクライナ",
    regions: ["ハルキウ"],
    title: "警報の鳴らない特別な昼下がり",
    series: "ウクライナルポ #16",
    location: "ハルキウ",
    date: "2026.06.11",
    image: "/images/kharkiv-afternoon.jpg",
    alt: "ハルキウの公園で遊ぶ子どもたちと見守る大人",
  },
  {
    id: "saltivka",
    country: "ウクライナ",
    regions: ["ハルキウ"],
    title: "最も被害を受けた街Saltivkaを歩く",
    series: "ウクライナルポ #15",
    location: "ハルキウ / Saltivka",
    date: "2026.06.11",
    image: "/images/saltivka.jpg",
    alt: "窓や外壁が損傷したSaltivkaの集合住宅",
  },
  {
    id: "kharkiv-night",
    country: "ウクライナ",
    regions: ["ハルキウ"],
    title: "夜中の爆発 閃光に照らされる室内",
    series: "ウクライナルポ #14",
    location: "ハルキウ",
    date: "2026.05.29",
    image: "/images/kharkiv-night.jpg",
    alt: "損傷した建物が並ぶ街路",
  },
];

export type Report = (typeof reports)[number];
