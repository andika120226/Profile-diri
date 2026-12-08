export interface GenshinCharacter {
  name: string;
  title: string;
  element: string;
  rarity: number;
  weapon: string;
  constellation: string;
  image: string;
  statImage: string;
  cardBg: string;
  badgeColor: string;
  elementKey: "pyro" | "hydro" | "electro" | "geo";
}

export const GENSHIN_PROFILE = {
  uid: "883683585",
  server: "ASIA",
  adventureRank: "AR 60",
  nickname: "Traveler Andika",
  signature:
    "Open-World Action RPG • Character Build, Showcase & Teyvat Lore Archivist",
  avatar: "/game/chibi.jpg",
};

export const GENSHIN_CHARACTERS: GenshinCharacter[] = [
  {
    name: "Arlecchino",
    title: "Dire Balemoon • 4th of the Fatui Harbingers",
    element: "Pyro",
    rarity: 5,
    weapon: "Polearm",
    constellation: "Ignis Purgatorius",
    image: "/game/arlechino.jpg",
    statImage: "/game/setats-karakter.png",
    cardBg: "from-rose-50/90 to-orange-50/80 border-rose-200/90",
    badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
    elementKey: "pyro",
  },
  {
    name: "Yelan",
    title: "Valley Orchid • Intelligence Agent",
    element: "Hydro",
    rarity: 5,
    weapon: "Bow",
    constellation: "Umbrabilis Orchis",
    image: "/game/yelen.jpg",
    statImage: "/game/setats-karakter1.png",
    cardBg: "from-sky-50/90 to-blue-50/80 border-sky-200/90",
    badgeColor: "bg-sky-100 text-sky-800 border-sky-200",
    elementKey: "hydro",
  },
  {
    name: "Vanguard Roster I",
    title: "Abyss & Open-World Main Party",
    element: "Electro / Hybrid",
    rarity: 5,
    weapon: "Main DPS Build",
    constellation: "Crowned Talent",
    image: "/game/karakter1.jpg",
    statImage: "/game/setats-karakter2.png",
    cardBg: "from-violet-50/90 to-indigo-50/80 border-violet-200/90",
    badgeColor: "bg-violet-100 text-violet-800 border-violet-200",
    elementKey: "electro",
  },
  {
    name: "Vanguard Roster II",
    title: "Support & Sub-DPS Resonance",
    element: "Geo / Support",
    rarity: 5,
    weapon: "Artifact Optimized",
    constellation: "Full Mastery",
    image: "/game/karakter4.jpg",
    statImage: "/game/setats-karakter3.png",
    cardBg: "from-amber-50/90 to-yellow-50/80 border-amber-200/90",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
    elementKey: "geo",
  },
];

export const GENSHIN_STAT_PANELS = [
  { title: "Build & Artifact Panel #1", src: "/game/setats-karakter.png" },
  { title: "Build & Artifact Panel #2", src: "/game/setats-karakter1.png" },
  { title: "Build & Artifact Panel #3", src: "/game/setats-karakter2.png" },
  { title: "Build & Artifact Panel #4", src: "/game/setats-karakter3.png" },
  { title: "Build & Artifact Panel #5", src: "/game/setats-karakter4.png" },
  { title: "Build & Artifact Panel #6", src: "/game/setats-karakter5.png" },
];

export const GENSHIN_MOMENT_GALLERY = [
  { title: "Teyvat Exploration I", src: "/game/petualangan.png" },
  { title: "Teyvat Exploration II", src: "/game/petualangan2.png" },
  { title: "Archon Story Moment I", src: "/game/story.png" },
  { title: "Archon Story Moment II", src: "/game/story1.png" },
];
