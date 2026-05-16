"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Flame, Star, Droplets, BookOpen, Brain, Activity } from "lucide-react";
import clsx from "clsx";
import { Habit } from "@/data/mockHabits";

// Map category to icon
const CategoryIcon = ({ category, className }: { category: string, className?: string }) => {
  switch (category) {
    case "Fitness": return <Activity className={className} />;
    case "Learning": return <BookOpen className={className} />;
    case "Mental Health": return <Brain className={className} />;
    default: return <Star className={className} />;
  }
};

interface HabitCardProps {
  habit: Habit;
  onComplete: (id: string) => void;
}

export default function HabitCard({ habit, onComplete }: HabitCardProps) {
  const [isCompleted, setIsCompleted] = useState(false);
  const [showParticles, setShowParticles] = useState(false);

  const handleComplete = () => {
    if (isCompleted) return;
    
    setIsCompleted(true);
    setShowParticles(true);
    
    setTimeout(() => setShowParticles(false), 2000);
    onComplete(habit.id);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
      className={clsx(
        "relative w-full glass-card p-5 overflow-hidden transition-all duration-300",
        isCompleted ? "border-blue-500/30 bg-blue-900/10" : "hover:border-white/10"
      )}
    >
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Icon Container */}
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center bg-white/5 border border-white/10"
          >
            <CategoryIcon category={habit.category} className="w-5 h-5 text-gray-300" />
          </div>

          <div>
            <h3 className="text-lg font-display font-medium text-gray-100 mb-1">
              {habit.name}
            </h3>
            <div className="flex items-center gap-3 text-[10px] text-gray-500 uppercase tracking-wider font-semibold">
              <span className="flex items-center gap-1">
                <Flame size={12} className={habit.streak > 0 ? "text-orange-400" : "text-gray-600"} /> 
                {habit.streak} Day
              </span>
              <span className="flex items-center gap-1">
                <Star size={12} className="text-gray-600" />
                Lvl {habit.level}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={handleComplete}
          disabled={isCompleted}
          className={clsx(
            "relative flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300",
            isCompleted 
              ? "bg-blue-500 text-white" 
              : "bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10"
          )}
        >
          {isCompleted ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Check size={20} />
            </motion.div>
          ) : (
            <div className="w-2 h-2 rounded-full bg-gray-600" />
          )}

          {/* Minimal Particles Effect */}
          <AnimatePresence>
            {showParticles && (
              <div className="absolute inset-0 pointer-events-none">
                {Array.from({ length: 6 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute top-1/2 left-1/2 w-1 h-1 rounded-full bg-blue-400"
                    initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                    animate={{
                      x: (Math.random() - 0.5) * 60,
                      y: (Math.random() - 0.5) * 60,
                      scale: 0,
                      opacity: 0,
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Floating XP Text */}
          <AnimatePresence>
            {showParticles && (
              <motion.div
                initial={{ opacity: 0, y: 0, scale: 0.8 }}
                animate={{ opacity: 1, y: -30, scale: 1 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.8 }}
                className="absolute text-blue-400 font-bold text-sm"
              >
                +50
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.div>
  );
}
