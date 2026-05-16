"use client";

import { motion } from "framer-motion";
import { Achievement } from "@/data/mockAchievements";
import clsx from "clsx";

interface BadgeCardProps {
  achievement: Achievement;
}

export default function BadgeCard({ achievement }: BadgeCardProps) {
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Legendary": return "text-yellow-500 bg-yellow-500/10 border-yellow-500/20";
      case "Epic": return "text-purple-400 bg-purple-500/10 border-purple-500/20";
      default: return "text-blue-400 bg-blue-500/10 border-blue-500/20";
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={clsx(
        "relative p-6 rounded-2xl border transition-all duration-300 flex flex-col items-center text-center",
        achievement.unlocked 
          ? "bg-white/5 border-white/10 shadow-sm" 
          : "bg-black/20 border-white/5 opacity-60 grayscale-[0.8]"
      )}
    >
      {/* Icon */}
      <div className={clsx(
        "w-20 h-20 rounded-full flex items-center justify-center text-4xl mb-4 border",
        achievement.unlocked ? getRarityColor(achievement.rarity) : "bg-black border-white/10 text-gray-500"
      )}>
        {achievement.icon}
      </div>

      <h3 className="text-lg font-display font-bold text-gray-100 mb-1">{achievement.title}</h3>
      <p className="text-xs text-gray-400 mb-4 h-8">{achievement.description}</p>

      {/* Rarity Label */}
      <span className={clsx(
        "text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md mb-4",
        achievement.unlocked ? getRarityColor(achievement.rarity).replace('bg-', 'bg-').replace('border-', '') : "text-gray-500 bg-black/50"
      )}>
        {achievement.rarity}
      </span>

      {/* Progress Bar (if locked) */}
      {!achievement.unlocked && (
        <div className="w-full mt-auto">
          <div className="flex justify-between text-[10px] text-gray-500 mb-1 font-mono">
            <span>Progress</span>
            <span>{achievement.progress}%</span>
          </div>
          <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gray-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${achievement.progress}%` }}
              transition={{ duration: 1 }}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
}
