"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Target, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { createHabit } from "@/lib/api";

interface CreateHabitModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function CreateHabitModal({ onClose, onSuccess }: CreateHabitModalProps) {
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Productivity");
  const [frequency, setFrequency] = useState("Daily");
  const [loading, setLoading] = useState(false);

  const categories = ["Productivity", "Health", "Fitness", "Learning", "Mindfulness"];
  const frequencies = ["Daily", "Weekly"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !name.trim()) return;

    setLoading(true);
    try {
      await createHabit(user.uid, {
        name: name.trim(),
        category,
        streak: 0,
        completedToday: false,
        lastCompleted: "",
        frequency,
        level: 1,
        color: "var(--color-neon-blue)",
        size: 80,
        position: { x: `${Math.random() * 80 + 10}%`, y: `${Math.random() * 80 + 10}%` }
      });
      onSuccess();
      onClose();
    } catch (error) {
      console.error("Failed to create habit", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="glass-card w-full max-w-md p-8 rounded-3xl minimal-border relative"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/20">
            <Target size={20} className="text-blue-400" />
          </div>
          <h2 className="text-xl font-display font-bold text-gray-100">Create New Quest</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Habit Name</label>
            <input 
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Read 10 pages"
              className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500/50 transition-colors"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Category</label>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    category === c 
                      ? "bg-blue-500/20 border-blue-500/50 text-blue-400" 
                      : "bg-black/20 border-white/5 text-gray-400 hover:text-gray-200"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Frequency */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Frequency</label>
            <div className="flex gap-2">
              {frequencies.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFrequency(f)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-colors ${
                    frequency === f 
                      ? "bg-blue-500/20 border-blue-500/50 text-blue-400" 
                      : "bg-black/20 border-white/5 text-gray-400 hover:text-gray-200"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading || !name.trim()}
            className="w-full mt-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/20"
          >
            {loading ? "Creating..." : "Start Quest"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
