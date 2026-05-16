"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Smile, Meh, Frown, BatteryCharging, BatteryWarning, Zap } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { logCheckin } from "@/lib/api";
import clsx from "clsx";

export default function MoodTracker() {
  const { user } = useAuth();
  const [mood, setMood] = useState<number | null>(null);
  const [energy, setEnergy] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const moods = [
    { value: 1, icon: Frown, color: "text-red-400 hover:bg-red-400/10 hover:border-red-400/30" },
    { value: 2, icon: Meh, color: "text-yellow-400 hover:bg-yellow-400/10 hover:border-yellow-400/30" },
    { value: 3, icon: Smile, color: "text-green-400 hover:bg-green-400/10 hover:border-green-400/30" },
  ];

  const energies = [
    { value: 1, icon: BatteryWarning, label: "Low", color: "text-red-400 hover:bg-red-400/10 hover:border-red-400/30" },
    { value: 2, icon: BatteryCharging, label: "Medium", color: "text-blue-400 hover:bg-blue-400/10 hover:border-blue-400/30" },
    { value: 3, icon: Zap, label: "High", color: "text-yellow-400 hover:bg-yellow-400/10 hover:border-yellow-400/30" },
  ];

  const handleSubmit = async () => {
    if (!user || !mood || !energy) return;
    setLoading(true);
    try {
      await logCheckin(user.uid, mood, energy);
      setSubmitted(true);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="glass-card p-12 rounded-2xl minimal-border text-center">
        <h2 className="text-xl font-display font-bold text-gray-100 mb-2">Check-in Logged!</h2>
        <p className="text-sm text-gray-400">Your AI coach is analyzing your data.</p>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 rounded-2xl minimal-border">
      <h2 className="text-xl font-display font-bold text-gray-100 mb-6">Daily Check-in</h2>

      <div className="space-y-6">
        {/* Mood Selection */}
        <div>
          <p className="text-sm text-gray-400 mb-3">How are you feeling today?</p>
          <div className="flex gap-4">
            {moods.map((m) => {
              const Icon = m.icon;
              const isSelected = mood === m.value;
              return (
                <button
                  key={m.value}
                  onClick={() => setMood(m.value)}
                  className={clsx(
                    "flex-1 flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-300",
                    isSelected ? m.color.replace('hover:', '') : "bg-black/20 border-white/5 text-gray-500",
                    !isSelected && m.color
                  )}
                >
                  <Icon size={24} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Energy Selection */}
        <div>
          <p className="text-sm text-gray-400 mb-3">Energy Level</p>
          <div className="flex gap-4">
            {energies.map((e) => {
              const Icon = e.icon;
              const isSelected = energy === e.value;
              return (
                <button
                  key={e.value}
                  onClick={() => setEnergy(e.value)}
                  className={clsx(
                    "flex-1 flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-300 gap-1",
                    isSelected ? e.color.replace('hover:', '') : "bg-black/20 border-white/5 text-gray-500",
                    !isSelected && e.color
                  )}
                >
                  <Icon size={20} />
                  <span className="text-[10px] uppercase tracking-wider font-bold">{e.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSubmit}
          disabled={!mood || !energy || loading}
          className="w-full mt-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Logging..." : "Log Check-in"}
        </motion.button>
      </div>
    </div>
  );
}
