export type MemoryCategory =
  | "Beautiful Moments"
  | "Crazy Memories"
  | "Favourite Pictures"
  | "Unforgettable Days"
  | "Little Happiness"
  | "Forever Memories";

export const MEMORY_CATEGORIES: {
  id: MemoryCategory;
  label: string;
  subtitle: string;
  accent: string;
  emoji: string;
  quote: string;
}[] = [
  {
    id: "Beautiful Moments",
    label: "Alagana Nimishangal",
    subtitle: "Nila velicham, amaithiyana sirippu & azhagiya magic",
    accent: "from-[#2D1250]/95 to-[#1B0A33]/95",
    emoji: "🌸",
    quote: "Ovvoru chinna nimishamum endrum marakkaadha pokkisham aagum.",
  },
  {
    id: "Crazy Memories",
    label: "Kurumbu Ninaivugal",
    subtitle: "Kattupadilladha sirippu & thideer adventures",
    accent: "from-[#3B1768]/95 to-[#200C3B]/95",
    emoji: "✨",
    quote: "Best kadhaigal ellam 'Idha pannalama venaama?' nu yosikkum podhu dhan aarambikkum!",
  },
  {
    id: "Favourite Pictures",
    label: "Pidicha Photokkal",
    subtitle: "Manasu thirumba thirumba paarka aasaipadra snapshots",
    accent: "from-[#2B104B]/95 to-[#18082E]/95",
    emoji: "📸",
    quote: "Sila photokkal kulla oru muzhu ulagame olichirukkum.",
  },
  {
    id: "Unforgettable Days",
    label: "Marakka Mudiyadha Naatkal",
    subtitle: "Velvet purple-la ezhudhappatta ponmaana naatkal",
    accent: "from-[#351460]/95 to-[#1D0B36]/95",
    emoji: "🎀",
    quote: "Sooriyan maraindha piragum manasula oli veesura naatkal.",
  },
  {
    id: "Little Happiness",
    label: "Chinna Sandhosham",
    subtitle: "Sweet treats, soodana tea & dhinam nadakkura chinna magizhchi",
    accent: "from-[#2F1354]/95 to-[#190930]/95",
    emoji: "🍓",
    quote: "Sandhosham eppovum chinna chinna vishayangal-la dhan olinjirukkum.",
  },
  {
    id: "Forever Memories",
    label: "Endrum Ninaivugal",
    subtitle: "Kaalam maari ponalum aathmaavula pookkura ninaivugal",
    accent: "from-[#431978]/90 to-[#1E0C38]/95",
    emoji: "💗",
    quote: "Kaalangal maarinaalum indha unarvugal eppovum vaadaadhu.",
  },
];

export interface PhotoMemory {
  id: string;
  src: string;
  title: string;
  caption: string;
  date: string;
  category: MemoryCategory;
  isFavorite?: boolean;
  aspect?: "portrait" | "landscape" | "square";
  rotation?: number;
  note?: string;
}

export interface TimelineMemory {
  id: string;
  date: string;
  title: string;
  caption: string;
  image: string;
  badge: string;
}

export interface LoveLetter {
  id: string;
  title: string;
  from: string;
  to: string;
  date: string;
  sealEmoji: string;
  preview: string;
  message: string;
  ribbonColor?: string;
}

export interface SecretMemory {
  id: string;
  title: string;
  date: string;
  note: string;
  image: string;
}

export interface BirthdayWish {
  id: string;
  author: string;
  title: string;
  message: string;
  emoji: string;
  createdAt: string;
}

export interface ScrapbookSettings {
  id: string;
  secretPasscode: string;
  secretHint: string;
  isSecretUnlocked: boolean;
  customMusicName?: string;
  customMusicDataUrl?: string;
  floatingAnimations: boolean;
  localeVersion?: string;
}
