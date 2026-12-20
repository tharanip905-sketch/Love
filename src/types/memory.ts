export type MemoryCategory =
  | "Beautiful Moments"
  | "Crazy Memories"
  | "Favourite Pictures"
  | "Unforgettable Days"
  | "Little Happiness"
  | "Forever Memories";

export const MEMORY_CATEGORIES: {
  id: MemoryCategory;
  subtitle: string;
  accent: string;
  emoji: string;
  quote: string;
}[] = [
  {
    id: "Beautiful Moments",
    subtitle: "Soft sunlight, quiet smiles & gentle magic",
    accent: "from-[#FFD6E5] to-[#FFF0F5]",
    emoji: "🌸",
    quote: "Every soft moment turns into a forever treasure.",
  },
  {
    id: "Crazy Memories",
    subtitle: "Unfiltered laughter & spontaneous adventures",
    accent: "from-[#F8BFD4] to-[#FFD6E5]",
    emoji: "✨",
    quote: "The best stories begin with 'Wait, should we really do this?'",
  },
  {
    id: "Favourite Pictures",
    subtitle: "Snapshots my heart reaches for again & again",
    accent: "from-[#FFF0F5] to-[#FFD6E5]",
    emoji: "📸",
    quote: "Some frames hold an entire universe of feeling.",
  },
  {
    id: "Unforgettable Days",
    subtitle: "Milestones & golden hours etched in pink",
    accent: "from-[#FFD6E5] to-[#F8BFD4]",
    emoji: "🎀",
    quote: "Days that glow long after the sunset fades.",
  },
  {
    id: "Little Happiness",
    subtitle: "Sweet treats, warm tea & tiny everyday joys",
    accent: "from-[#FFF0F5] to-[#FFFFFF]",
    emoji: "🍓",
    quote: "Joy lives in the smallest, sweetest corners of the day.",
  },
  {
    id: "Forever Memories",
    subtitle: "Timeless keepsakes locked gently in the soul",
    accent: "from-[#E98BAF]/30 to-[#FFD6E5]",
    emoji: "💗",
    quote: "Even when seasons change, these feelings stay in bloom.",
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

export interface ScrapbookSettings {
  id: string;
  secretPasscode: string;
  secretHint: string;
  isSecretUnlocked: boolean;
  customMusicName?: string;
  customMusicDataUrl?: string;
  floatingAnimations: boolean;
}
