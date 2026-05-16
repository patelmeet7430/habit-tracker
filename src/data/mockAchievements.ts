export type Rarity = "Common" | "Epic" | "Legendary";

export type Achievement = {
  id: string;
  title: string;
  description: string;
  rarity: Rarity;
  icon: string;
  unlocked: boolean;
  progress: number; // 0 to 100
};

export const MOCK_ACHIEVEMENTS: Achievement[] = [
  {
    id: "a1",
    title: "Early Bird",
    description: "Complete 5 habits before 8 AM.",
    rarity: "Common",
    icon: "🌅",
    unlocked: true,
    progress: 100,
  },
  {
    id: "a2",
    title: "Focus Monk",
    description: "Complete 10 hours of Focus Sessions.",
    rarity: "Epic",
    icon: "🧘",
    unlocked: false,
    progress: 60,
  },
  {
    id: "a3",
    title: "No-Zero-Day Champion",
    description: "Maintain a 100-day global streak.",
    rarity: "Legendary",
    icon: "👑",
    unlocked: false,
    progress: 15,
  },
  {
    id: "a4",
    title: "Hydration Hero",
    description: "Drink water 7 days in a row.",
    rarity: "Common",
    icon: "💧",
    unlocked: true,
    progress: 100,
  },
  {
    id: "a5",
    title: "Night Owl",
    description: "Complete a habit after midnight.",
    rarity: "Epic",
    icon: "🦉",
    unlocked: true,
    progress: 100,
  },
];
