"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Habit } from "@/data/mockHabits";
import { Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getUserHabits } from "@/lib/api";

const Planet = ({ habit, onClick }: { habit: Habit; onClick: () => void }) => {
  // Compute some visual properties that were hardcoded in mock data
  const baseColor = habit.color || (
    habit.category === "Productivity" ? "#f59e0b" : 
    habit.category === "Fitness" ? "#3b82f6" :
    habit.category === "Learning" ? "#8b5cf6" : "#10b981"
  );
  
  const size = habit.size || Math.min(150, 60 + (habit.streak * 2));
  const level = habit.level || Math.floor(habit.streak / 3) + 1;
  const x = habit.position?.x || `${15 + Math.random() * 70}%`;
  const y = habit.position?.y || `${15 + Math.random() * 70}%`;

  return (
    <motion.div
      className="absolute flex flex-col items-center justify-center cursor-pointer group"
      style={{ left: x, top: y }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: Math.random() * 0.5 }}
      whileHover={{ scale: 1.05, zIndex: 10 }}
      onClick={onClick}
    >
      <motion.div
        className="absolute rounded-full opacity-10 mix-blend-screen group-hover:opacity-30 transition-opacity duration-500 blur-xl"
        style={{ width: size * 1.2, height: size * 1.2, backgroundColor: baseColor }}
      />
      
      <div
        className="relative rounded-full shadow-inner overflow-hidden border border-white/5"
        style={{
          width: size, height: size,
          background: `radial-gradient(circle at 30% 30%, ${baseColor}aa, #000 90%)`,
        }}
      >
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '10px 10px' }} />
      </div>

      {level > 3 && (
        <motion.div
          className="absolute rounded-full border border-white/10"
          style={{ width: size * 1.5, height: size * 0.4, transform: 'rotateX(70deg)' }}
          animate={{ rotateZ: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
      )}

      <div className="absolute top-full mt-3 text-center w-max opacity-60 group-hover:opacity-100 transition-opacity">
        <h3 className="text-gray-200 font-display text-sm tracking-wide">{habit.name}</h3>
        <p className="text-[9px] uppercase tracking-wider text-gray-500 flex items-center justify-center gap-1 mt-0.5">
          Streak: {habit.streak}
        </p>
      </div>
    </motion.div>
  );
};

const Starfield = () => {
  const [stars, setStars] = useState<{ id: number; x: number; y: number; size: number; duration: number }[]>([]);

  useEffect(() => {
    const newStars = Array.from({ length: 60 }).map((_, i) => ({
      id: i, x: Math.random() * 100, y: Math.random() * 100,
      size: Math.random() * 1.5 + 0.5, duration: Math.random() * 4 + 3,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((star) => (
        <motion.div
          key={star.id} className="absolute bg-white rounded-full"
          style={{ left: `${star.x}%`, top: `${star.y}%`, width: star.size, height: star.size }}
          animate={{ opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: star.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
};

export default function GalaxyPage() {
  const { user } = useAuth();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHabits = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        const userHabits = await getUserHabits(user.uid);
        // Add random positions to habits if they don't have one
        const positionedHabits = userHabits.map((h, i) => ({
          ...h,
          position: h.position || { 
            x: `${15 + (i * 20) % 70}%`, 
            y: `${15 + (i * 25) % 70}%` 
          }
        }));
        setHabits(positionedHabits);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchHabits();
  }, [user]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading your galaxy...</div>;

  if (!user) {
    return (
      <div className="w-full min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-6">
        <h1 className="text-4xl font-display font-bold text-white">Habit Galaxy</h1>
        <p className="text-gray-400 max-w-md">Please sign in to view your personal habit universe.</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-[var(--background)]">
      <Starfield />

      {habits.length === 0 ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 z-10">
          <p className="mb-4">Your universe is empty.</p>
          <p className="text-sm">Create a quest on the dashboard to spawn a planet!</p>
        </div>
      ) : (
        <div className="relative w-full max-w-7xl h-full">
          {habits.map((habit) => (
            <Planet key={habit.id} habit={habit} onClick={() => setSelectedHabit(habit)} />
          ))}
        </div>
      )}

      {selectedHabit && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-8 right-8 w-80 glass-card p-6 z-50 minimal-border shadow-xl"
        >
          <button 
            className="absolute top-4 right-4 text-gray-500 hover:text-white"
            onClick={() => setSelectedHabit(null)}
          >✕</button>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-black/20 minimal-border">
              <Sparkles size={18} className="text-blue-400" />
            </div>
            <div>
              <h2 className="text-lg font-display font-medium text-gray-100">{selectedHabit.name}</h2>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">{selectedHabit.category}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-black/20 rounded-lg p-4 minimal-border">
              <p className="text-xs text-gray-400 mb-1">Current Streak</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-blue-400">{selectedHabit.streak}</span>
                <span className="text-xs text-gray-500">days</span>
              </div>
            </div>
            
            <div className="bg-black/20 rounded-lg p-4 minimal-border">
              <p className="text-xs text-gray-400 mb-2">Evolution (Level {selectedHabit.level || Math.floor(selectedHabit.streak / 3) + 1})</p>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full rounded-full bg-blue-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${(selectedHabit.streak % 30) / 30 * 100}%` }}
                  transition={{ duration: 1, delay: 0.2 }}
                />
              </div>
              <p className="text-[9px] text-right mt-1 text-gray-500">{30 - (selectedHabit.streak % 30)} days to next</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
