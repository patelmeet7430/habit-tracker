"use client";

import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import HabitCard from "@/components/habits/HabitCard";
import PlayerStats from "@/components/gamification/PlayerStats";
import CreateHabitModal from "@/components/habits/CreateHabitModal";
import { useAuth } from "@/context/AuthContext";
import { getUserHabits, getUserStats, initializeUserStats, UserStats, completeHabit, addXp, syncUserProfile } from "@/lib/api";
import { Habit } from "@/data/mockHabits";

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const fetchData = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      const userHabits = await getUserHabits(user.uid);
      let userStats = await getUserStats(user.uid);
      
      if (!userStats) {
        await initializeUserStats(user.uid, user.displayName || "New Explorer", user.photoURL || "👨‍🚀");
        userStats = await getUserStats(user.uid);
      } else {
        // Sync profile info in case it changed
        await syncUserProfile(user.uid, user.displayName || userStats.name, user.photoURL || userStats.avatar);
      }

      setHabits(userHabits);
      setStats(userStats);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading) {
      fetchData();
    }
  }, [user, authLoading]);

  const handleCompleteHabit = async (id: string) => {
    if (!user || !stats) return;
    
    const habit = habits.find(h => h.id === id);
    if (habit) {
      const xpGained = 50 * stats.streakMulti;
      await addXp(user.uid, xpGained, stats);
      
      try {
        await completeHabit(user.uid, id, habit.name, habit.streak);
      } catch (e) {
        console.warn("Could not save to DB");
      }
      
      fetchData(); // Refresh data to get new streak and stats
    }
  };

  if (loading || authLoading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading your cosmic journey...</div>;
  }

  if (!user) {
    return (
      <div className="w-full min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-6">
        <h1 className="text-4xl font-display font-bold text-white">Welcome to Habit Galaxy</h1>
        <p className="text-gray-400 max-w-md">Please sign in using the user icon in the bottom navigation bar to begin tracking your habits and leveling up.</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen px-6 py-12 md:px-12 lg:px-24 max-w-7xl mx-auto space-y-12 pb-32">
      
      <section className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl md:text-5xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">
            Daily Missions
          </h1>
          <p className="text-blue-400 font-medium tracking-wide">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </p>
        </div>
        
        {stats && (
          <PlayerStats level={stats.level} xp={stats.xp} maxXp={stats.maxXp} streakMulti={stats.streakMulti} />
        )}
      </section>

      <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 fill-mode-both">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-display font-bold text-white/90">Active Quests</h2>
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center gap-2 text-sm bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl transition-colors shadow-lg shadow-blue-500/20 font-bold"
          >
            <Plus size={16} /> Add Quest
          </button>
        </div>

        {habits.length === 0 ? (
          <div className="glass-card p-12 text-center text-gray-400 rounded-2xl minimal-border flex flex-col items-center justify-center">
            <p className="mb-4">You don't have any active quests.</p>
            <button 
              onClick={() => setIsCreateModalOpen(true)}
              className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-colors font-medium text-white border border-white/10"
            >
              Create your first habit
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {habits.map((habit) => (
              <HabitCard 
                key={habit.id} 
                habit={habit} 
                onComplete={handleCompleteHabit} 
              />
            ))}
          </div>
        )}
      </section>

      {isCreateModalOpen && (
        <CreateHabitModal 
          onClose={() => setIsCreateModalOpen(false)} 
          onSuccess={fetchData} 
        />
      )}
    </div>
  );
}
