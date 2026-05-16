"use client";

import { motion } from "framer-motion";
import { User, Zap, Trophy } from "lucide-react";

interface PlayerStatsProps {
  level: number;
  xp: number;
  maxXp: number;
  streakMulti: number;
}

export default function PlayerStats({ level, xp, maxXp, streakMulti }: PlayerStatsProps) {
  const progressPercentage = (xp / maxXp) * 100;

  return (
    <div className="glass-card p-6 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
      {/* Avatar & Level */}
      <div className="relative">
        <div className="w-20 h-20 rounded-full border border-white/20 p-1 relative z-10 bg-black/20">
          <div className="w-full h-full rounded-full bg-blue-500/20 flex items-center justify-center">
             <User size={32} className="text-blue-400" />
          </div>
        </div>
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.5 }}
          className="absolute -bottom-2 -right-2 bg-blue-600 text-white font-bold text-xs px-2 py-1 rounded-md z-20 flex items-center gap-1 shadow-lg"
        >
          <Trophy size={10} /> Lvl {level}
        </motion.div>
      </div>

      {/* XP Bar & Stats */}
      <div className="flex-1 w-full space-y-3">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-xl font-display font-bold text-white tracking-wide">Cosmic Explorer</h2>
            <p className="text-sm text-gray-400">Keep completing habits to evolve.</p>
          </div>
          <div className="text-right">
            <span className="text-xl font-bold text-blue-400">{xp}</span>
            <span className="text-sm text-gray-500"> / {maxXp} XP</span>
          </div>
        </div>

        {/* Animated XP Bar */}
        <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden relative shadow-inner">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute top-0 left-0 h-full rounded-full bg-blue-500"
          />
        </div>

        {/* Multipliers */}
        <div className="flex items-center gap-4 text-xs font-semibold text-gray-400">
          <span className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-md minimal-border">
            <Zap size={14} className="text-yellow-500" />
            {streakMulti}x Streak Multiplier
          </span>
        </div>
      </div>
    </div>
  );
}
