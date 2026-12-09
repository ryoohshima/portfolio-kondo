// Design-selected fixtures; replace with profile.featuredPhotos when CMS is connected.
export const gallery = [
  {
    id: "park",
    country: "ウクライナ",
    regions: ["ハルキウ"],
    title: "ハルキウの公園で遊ぶ子どもたちと見守る大人",
    photo: "/images/kharkiv-afternoon.jpg",
    photoAlt: "ハルキウの公園で遊ぶ子どもたちと見守る大人",
  },
  {
    id: "apartments",
    country: "ウクライナ",
    regions: ["ハルキウ"],
    title: "窓や外壁が損傷したSaltivkaの集合住宅",
    photo: "/images/saltivka.jpg",
    photoAlt: "窓や外壁が損傷したSaltivkaの集合住宅",
  },
  {
    id: "street",
    country: "ウクライナ",
    regions: ["ハルキウ"],
    title: "損傷した建物が並ぶ街路",
    photo: "/images/kharkiv-night.jpg",
    photoAlt: "損傷した建物が並ぶ街路",
  },
];
export type Photo = (typeof gallery)[number];
export const featuredPhotos = [gallery[1]!, gallery[0]!, gallery[2]!];
