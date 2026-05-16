"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BrainCircuit, TrendingUp, AlertTriangle, Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getUserHabits, getUserCheckins } from "@/lib/api";

export default function SmartInsights() {
  const { user } = useAuth();
  const [habitCount, setHabitCount] = useState(0);
  const [checkinCount, setCheckinCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      try {
        const habits = await getUserHabits(user.uid);
        const checkins = await getUserCheckins(user.uid);
        setHabitCount(habits.length);
        setCheckinCount(checkins.length);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  if (loading) return <div className="text-gray-500 text-sm italic">Analyzing your trajectory...</div>;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-display font-bold text-gray-100 flex items-center gap-2 mb-6">
        <BrainCircuit className="text-purple-400" />
        AI Habit Coach
      </h2>

      {habitCount === 0 ? (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card p-6 rounded-2xl minimal-border border-blue-500/30 text-center"
        >
          <Sparkles className="text-blue-400 mx-auto mb-3" size={24} />
          <p className="text-sm text-gray-300">Your journey is just beginning. Create your first quest to unlock AI behavioral analysis.</p>
        </motion.div>
      ) : (
        <>
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="glass-card p-5 rounded-2xl minimal-border relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-green-500" />
            <div className="flex items-start gap-4 pl-2">
              <div className="p-2 bg-green-500/10 rounded-lg text-green-400">
                <TrendingUp size={20} />
              </div>
              <div>
                <h4 className="font-bold text-gray-200 text-sm mb-1">Active Trajectory</h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  You are currently managing <span className="text-blue-400 font-semibold">{habitCount}</span> active quests. Your consistency is being tracked for pattern discovery.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="glass-card p-5 rounded-2xl minimal-border relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-blue-500" />
            <div className="flex items-start gap-4 pl-2">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                <BrainCircuit size={20} />
              </div>
              <div>
                <h4 className="font-bold text-gray-200 text-sm mb-1">Self-Awareness Progress</h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  You have logged <span className="text-blue-400 font-semibold">{checkinCount}</span> check-ins. {checkinCount < 3 ? "Log more moods to unlock correlation insights." : "I'm starting to see patterns in your energy levels."}
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}

      {/* Persistence message */}
      <p className="text-[10px] text-gray-600 italic text-center mt-6">
        Insights update in real-time as your habits evolve.
      </p>
    </div>
  );
}
