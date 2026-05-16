"use client";

import { motion } from "framer-motion";
import MoodTracker from "@/components/wellness/MoodTracker";
import SmartInsights from "@/components/ai/SmartInsights";
import { BrainCircuit } from "lucide-react";

export default function CoachPage() {
  return (
    <div className="w-full min-h-screen px-6 py-12 md:px-12 lg:px-24 max-w-5xl mx-auto space-y-12 pb-32">
      
      {/* Header section */}
      <section className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-100 flex items-center gap-3">
            <BrainCircuit className="text-purple-500" size={40} />
            Wellness & AI Coach
          </h1>
          <p className="text-gray-400 mt-2 font-medium tracking-wide">
            Track your mood and receive AI-driven insights to optimize your routines.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 fill-mode-both">
          <MoodTracker />
        </section>

        <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-both">
          <SmartInsights />
        </section>
      </div>
    </div>
  );
}
