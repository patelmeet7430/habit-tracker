"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Trophy, Loader2 } from "lucide-react";
import BadgeCard from "@/components/gamification/BadgeCard";
import { useAuth } from "@/context/AuthContext";
import { getUserStats, getHabitHistory, getFocusHistory, getUserHabits } from "@/lib/api";

export default function AchievementsPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        const [stats, habitHistory, focusHistory, habits] = await Promise.all([
          getUserStats(user.uid),
          getHabitHistory(user.uid),
          getFocusHistory(user.uid),
          getUserHabits(user.uid)
        ]);

        setData({ stats, habitHistory, focusHistory, habits });
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center text-gray-500 gap-4">
      <Loader2 className="animate-spin text-blue-500" size={32} />
      <span>Consulting the cosmic records...</span>
    </div>
  );

  if (!user || !data?.stats) {
    return (
      <div className="w-full min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-6">
        <h1 className="text-4xl font-display font-bold text-white">Achievements</h1>
        <p className="text-gray-400 max-w-md">Please sign in to view your trophies and cosmic medals.</p>
      </div>
    );
  }

  const { stats, habitHistory, focusHistory, habits } = data;

  // Calculate achievements
  const totalFocusMinutes = focusHistory.reduce((acc: number, curr: any) => acc + (curr.minutes || 0), 0);
  
  const earlyBirdCount = habitHistory.filter((h: any) => {
    const hour = new Date(h.timestamp).getHours();
    return hour >= 5 && hour < 8;
  }).length;

  const nightOwlCount = habitHistory.filter((h: any) => {
    const hour = new Date(h.timestamp).getHours();
    return hour >= 0 && hour < 4;
  }).length;

  const waterHabit = habits.find((h: any) => h.name.toLowerCase().includes("water"));
  const waterStreak = waterHabit?.streak || 0;

  const ACHIEVEMENTS_CONFIG = [
    {
      id: "early-bird",
      title: "Early Bird",
      description: "Complete 5 missions before 8 AM.",
      rarity: "Common",
      icon: "🌅",
      requirement: 5,
      current: earlyBirdCount
    },
    {
      id: "focus-monk",
      title: "Focus Monk",
      description: "Log 100 minutes of deep focus.",
      rarity: "Epic",
      icon: "🧘",
      requirement: 100,
      current: totalFocusMinutes
    },
    {
      id: "hydration-hero",
      title: "Hydration Hero",
      description: "Maintain a 7-day water streak.",
      rarity: "Common",
      icon: "💧",
      requirement: 7,
      current: waterStreak
    },
    {
      id: "night-owl",
      title: "Night Owl",
      description: "Complete 5 missions after midnight.",
      rarity: "Epic",
      icon: "🦉",
      requirement: 5,
      current: nightOwlCount
    },
    {
      id: "level-10",
      title: "Galaxy Master",
      description: "Reach Player Level 10.",
      rarity: "Legendary",
      icon: "👑",
      requirement: 10,
      current: stats.level
    }
  ];

  const processedAchievements = ACHIEVEMENTS_CONFIG.map(a => ({
    ...a,
    unlocked: a.current >= a.requirement,
    progress: Math.min(100, Math.floor((a.current / a.requirement) * 100))
  }));

  const unlockedCount = processedAchievements.filter(a => a.unlocked).length;

  return (
    <div className="w-full min-h-screen px-6 py-12 md:px-12 lg:px-24 max-w-7xl mx-auto space-y-12 pb-32">
      <section className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-100 flex items-center gap-3">
              <Trophy className="text-yellow-500" size={40} />
              Achievements
            </h1>
            <p className="text-gray-400 mt-2 font-medium tracking-wide">
              Your legacy in the Habit Galaxy. {unlockedCount} medals collected.
            </p>
          </div>
          <div className="glass-card px-6 py-4 rounded-xl flex flex-col items-end minimal-border">
            <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Unlocked</span>
            <div className="text-3xl font-mono font-bold text-gray-100">
              <span className="text-blue-400">{unlockedCount}</span> / {processedAchievements.length}
            </div>
          </div>
        </div>
      </section>

      <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 fill-mode-both">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {processedAchievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <BadgeCard achievement={achievement as any} />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
