"use client";

import { motion } from "framer-motion";
import PomodoroTimer from "@/components/focus/PomodoroTimer";
import { Timer } from "lucide-react";

export default function FocusPage() {
  return (
    <div className="w-full min-h-screen px-6 py-12 md:px-12 lg:px-24 max-w-5xl mx-auto space-y-12 pb-32">
      
      {/* Header section */}
      <section className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 text-center max-w-2xl mx-auto">
        <div className="flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/20">
            <Timer className="text-blue-400" size={32} />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-100">
            Co-op Focus Room
          </h1>
          <p className="text-gray-400 mt-4 font-medium tracking-wide">
            Join your friends in a synchronized Pomodoro session. Stay accountable and build habits together.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 fill-mode-both">
        <PomodoroTimer />
      </section>
    </div>
  );
}
