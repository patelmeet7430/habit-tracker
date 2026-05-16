export type UserProfile = {
  id: string;
  name: string;
  avatar: string;
  level: number;
  score: number;
  isCurrentUser?: boolean;
};

export type HabitBattle = {
  id: string;
  title: string;
  category: "Fitness" | "Learning" | "Productivity" | "Mental Health";
  durationDays: number;
  daysRemaining: number;
  participants: {
    user: UserProfile;
    progress: number; // percentage 0-100
    streak: number;
  }[];
};

export const MOCK_LEADERBOARD: UserProfile[] = [
  { id: "u1", name: "Alex Chen", avatar: "👨‍🚀", level: 15, score: 14500 },
  { id: "u2", name: "Cosmic Explorer (You)", avatar: "🧑‍🚀", level: 12, score: 12450, isCurrentUser: true },
  { id: "u3", name: "Sarah J.", avatar: "👩‍🚀", level: 11, score: 11200 },
  { id: "u4", name: "David M.", avatar: "👨‍🔬", level: 9, score: 9800 },
  { id: "u5", name: "Emma W.", avatar: "🥷", level: 8, score: 8500 },
];

export const MOCK_BATTLES: HabitBattle[] = [
  {
    id: "b1",
    title: "7-Day Workout Battle",
    category: "Fitness",
    durationDays: 7,
    daysRemaining: 3,
    participants: [
      {
        user: MOCK_LEADERBOARD[1], // You
        progress: 60,
        streak: 4,
      },
      {
        user: MOCK_LEADERBOARD[0], // Alex
        progress: 80,
        streak: 5,
      }
    ]
  },
  {
    id: "b2",
    title: "Read 30 pages daily",
    category: "Learning",
    durationDays: 14,
    daysRemaining: 12,
    participants: [
      {
        user: MOCK_LEADERBOARD[1], // You
        progress: 100, // Today
        streak: 2,
      },
      {
        user: MOCK_LEADERBOARD[2], // Sarah
        progress: 0,
        streak: 0,
      }
    ]
  }
];
