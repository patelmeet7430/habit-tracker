export type Habit = {
  id: string;
  name: string;
  category: string;
  streak: number;
  completedToday?: boolean;
  lastCompleted?: string;
  frequency?: string;
  level: number;
  color: string;
  size: number;
  position: { x: string; y: string }; // Position in the galaxy
};

export const MOCK_HABITS: Habit[] = [
  {
    id: "1",
    name: "Meditation",
    category: "Mental Health",
    streak: 45,
    level: 5,
    color: "var(--color-neon-purple)",
    size: 120,
    position: { x: "20%", y: "30%" },
  },
  {
    id: "2",
    name: "Workout",
    category: "Fitness",
    streak: 12,
    level: 2,
    color: "#FF3366", // Neon Red/Pink
    size: 80,
    position: { x: "70%", y: "40%" },
  },
  {
    id: "3",
    name: "Read 20 pages",
    category: "Learning",
    streak: 100,
    level: 10,
    color: "var(--color-neon-cyan)",
    size: 180,
    position: { x: "50%", y: "60%" },
  },
  {
    id: "4",
    name: "Drink Water",
    category: "Fitness",
    streak: 5,
    level: 1,
    color: "#3399FF", // Light Blue
    size: 60,
    position: { x: "80%", y: "80%" },
  },
];
