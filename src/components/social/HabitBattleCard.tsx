"use client";

import { motion } from "framer-motion";
import { Swords, Clock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import clsx from "clsx";

interface HabitBattleCardProps {
  battle: any;
}

export default function HabitBattleCard({ battle }: HabitBattleCardProps) {
  const { user } = useAuth();
  
  let playerProgress = 0;
  let opponentProgress = 0;
  let opponentName = "Rival";
  let opponentAvatar = "👨‍🚀";
  let title = battle.habitName || "Habit Battle";
  let category = battle.category || "General";
  let daysLeft = battle.daysLeft || 0;

  if (battle.participants && user) {
    const me = battle.participants.find((p: any) => p.userId === user.uid);
    const rival = battle.participants.find((p: any) => p.userId !== user.uid);
    
    playerProgress = me ? (me.progress / (battle.targetDays || 1)) * 100 : 0;
    opponentProgress = rival ? (rival.progress / (battle.targetDays || 1)) * 100 : 0;
    opponentName = rival?.name || "Rival";
    opponentAvatar = rival?.avatar || "👨‍🚀";
  }

  const isWinning = playerProgress >= opponentProgress;

  return (
    <motion.div 
      whileHover={{ scale: 1.01 }}
      className="glass-card p-6 relative overflow-hidden transition-all h-full"
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-white/5 text-gray-400 text-[10px] uppercase tracking-wider px-2 py-1 rounded-md minimal-border">
              {category}
            </span>
            <span className="flex items-center gap-1 text-[10px] text-blue-400 uppercase tracking-wider px-2 py-1 rounded-md bg-blue-500/10 minimal-border border-blue-500/20">
              <Clock size={10} /> {daysLeft} Days Left
            </span>
          </div>
          <h3 className="text-lg font-display font-bold text-gray-100">{title}</h3>
        </div>
        <div className="w-10 h-10 rounded-xl bg-white/5 minimal-border flex items-center justify-center text-gray-400">
          <Swords size={20} />
        </div>
      </div>

      <div className="space-y-4">
        {/* Player */}
        <div className="relative">
          <div className="flex justify-between items-end mb-1 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-xl">🧑‍🚀</span>
              <span className="font-medium text-blue-400">You</span>
            </div>
            <span className="font-bold text-gray-200">{Math.round(playerProgress)}%</span>
          </div>
          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${playerProgress}%` }}
              className="h-full rounded-full bg-blue-500"
            />
          </div>
        </div>

        {/* Rival */}
        <div className="relative">
          <div className="flex justify-between items-end mb-1 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-black/40 flex items-center justify-center text-xs overflow-hidden border border-white/10">
                {opponentAvatar?.startsWith('http') ? 
                  <img src={opponentAvatar} className="w-full h-full object-cover" /> : 
                  opponentAvatar
                }
              </div>
              <span className="font-medium text-gray-300">{opponentName}</span>
            </div>
            <span className="font-bold text-gray-200">{Math.round(opponentProgress)}%</span>
          </div>
          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${opponentProgress}%` }}
              className="h-full rounded-full bg-gray-500"
            />
          </div>
        </div>
      </div>
      
      <div className="mt-6 text-center text-xs font-medium tracking-wide">
        {isWinning ? (
          <span className="text-blue-400">🔥 You're leading the battle!</span>
        ) : (
          <span className="text-orange-400">⚠️ Your rival is pulling ahead!</span>
        )}
      </div>
    </motion.div>
  );
}
