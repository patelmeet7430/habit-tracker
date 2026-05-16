"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, Users, Sparkles } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { joinFocusRoom, leaveFocusRoom, awardFocusXP, logFocusSession } from "@/lib/api";
import clsx from "clsx";

export default function PomodoroTimer() {
  const { user } = useAuth();
  const WORK_TIME = 25 * 60;
  const [timeLeft, setTimeLeft] = useState(WORK_TIME);
  const [isActive, setIsActive] = useState(false);
  const [roomParticipants, setRoomParticipants] = useState<any[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  // Sync presence
  useEffect(() => {
    if (!user) return;
    
    joinFocusRoom(user.uid, user.displayName || "Explorer");
    
    const unsubscribe = onSnapshot(collection(db, "focus_room"), (snapshot) => {
      const participants = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setRoomParticipants(participants);
    });

    const handleBeforeUnload = () => {
      leaveFocusRoom(user.uid);
    };
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      unsubscribe();
      leaveFocusRoom(user.uid);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [user]);

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      handleComplete();
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  const handleComplete = async () => {
    if (user) {
      await awardFocusXP(user.uid, 25);
      await logFocusSession(user.uid, 25);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
    }
  };

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(WORK_TIME);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = ((WORK_TIME - timeLeft) / WORK_TIME) * 100;

  if (!user) {
    return (
      <div className="glass-card p-12 text-center rounded-3xl minimal-border">
        <p className="text-gray-400">Sign in to join the focus room.</p>
      </div>
    );
  }

  return (
    <div className="glass-card p-8 rounded-3xl flex flex-col items-center minimal-border max-w-md mx-auto relative overflow-hidden">
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute top-4 z-50 bg-green-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-xl flex items-center gap-2"
          >
            <Sparkles size={14} /> Focus Session Complete! +50 XP
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background active glow */}
      {isActive && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          className="absolute inset-0 bg-blue-500 pointer-events-none"
        />
      )}

      {/* Header */}
      <div className="w-full flex justify-between items-center mb-8 relative z-10">
        <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Focus Session</span>
        <div className="flex items-center gap-2 bg-black/30 px-3 py-1.5 rounded-full border border-white/5">
          <Users size={14} className="text-blue-400" />
          <span className="text-xs text-gray-300 font-medium">{roomParticipants.length} in room</span>
        </div>
      </div>

      {/* Timer Circle */}
      <div className="relative w-64 h-64 flex items-center justify-center mb-10 z-10">
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle 
            cx="50" cy="50" r="45" 
            fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" 
          />
          <motion.circle 
            cx="50" cy="50" r="45" 
            fill="none" stroke="currentColor" strokeWidth="4" 
            className="text-blue-500 transition-colors"
            strokeDasharray="283"
            strokeDashoffset={283 - (283 * progress) / 100}
            strokeLinecap="round"
          />
        </svg>
        <div className="text-6xl font-mono font-bold text-gray-100 tabular-nums tracking-tighter">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6 z-10">
        <button 
          onClick={resetTimer}
          className="w-12 h-12 flex items-center justify-center rounded-full bg-black/20 text-gray-400 hover:text-white hover:bg-white/10 transition-colors border border-white/5"
        >
          <RotateCcw size={20} />
        </button>
        
        <button 
          onClick={toggleTimer}
          className={clsx(
            "w-16 h-16 flex items-center justify-center rounded-full text-white shadow-lg transition-all",
            isActive ? "bg-red-500 hover:bg-red-400 shadow-red-500/20" : "bg-blue-600 hover:bg-blue-500 shadow-blue-500/20"
          )}
        >
          {isActive ? <Pause size={28} fill="currentColor" /> : <Play size={28} className="ml-1" fill="currentColor" />}
        </button>
      </div>

      {/* Friends list dynamic */}
      <div className="w-full mt-10 pt-6 border-t border-white/5 z-10">
        <p className="text-xs text-gray-500 mb-3 uppercase tracking-widest font-bold">Focusing with you</p>
        <div className="flex flex-wrap gap-2">
          {roomParticipants.filter(p => p.id !== user.uid).map((p, i) => (
            <div key={i} className="px-3 py-1 bg-black/20 rounded-lg text-xs text-gray-300 border border-white/5 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              {p.name}
            </div>
          ))}
          {roomParticipants.length <= 1 && (
            <p className="text-[10px] text-gray-600 italic">No one else is in the room. Be the first to focus!</p>
          )}
        </div>
      </div>
    </div>
  );
}
