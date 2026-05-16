"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, Plus, Swords, X } from "lucide-react";
import HabitBattleCard from "@/components/social/HabitBattleCard";
import Leaderboard from "@/components/social/Leaderboard";
import { useAuth } from "@/context/AuthContext";
import { getUserBattles, getOpenBattles, createBattle, joinBattle, Battle } from "@/lib/api";

export default function BattlesPage() {
  const { user } = useAuth();
  const [activeBattles, setActiveBattles] = useState<Battle[]>([]);
  const [openBattles, setOpenBattles] = useState<Battle[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchBattles = async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    try {
      const active = await getUserBattles(user.uid);
      const open = await getOpenBattles();
      setActiveBattles(active);
      // Filter out battles where I'm already a participant
      setOpenBattles(open.filter(b => !b.participants.some(p => p.userId === user.uid)));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBattles();
  }, [user]);

  const handleJoin = async (battleId: string) => {
    if (!user) return;
    try {
      await joinBattle(battleId, user.uid, user.displayName || "Explorer", user.photoURL || "👨‍🚀");
      fetchBattles();
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Scanning the sector for rivals...</div>;

  if (!user) {
    return (
      <div className="w-full min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-6">
        <h1 className="text-4xl font-display font-bold text-white">Habit Battles</h1>
        <p className="text-gray-400 max-w-md">Please sign in to challenge friends and build habits together.</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen px-6 py-12 md:px-12 lg:px-24 max-w-7xl mx-auto space-y-12 pb-32">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-blue-400 font-bold uppercase tracking-[0.2em] text-[10px]">
            <Swords size={14} /> Cosmic Arena
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight">
            Habit <span className="text-blue-500">Battles</span>
          </h1>
          <p className="text-gray-400 max-w-md text-sm leading-relaxed">
            Challenge your friends to cosmic showdowns. The first to reach the target wins the XP bounty.
          </p>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl transition-all shadow-xl shadow-blue-500/20 font-bold flex items-center gap-3 active:scale-95"
        >
          <Plus size={20} /> Initialize New Battle
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="text-2xl font-display font-bold text-white/90 mb-6 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              Active Showdowns
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeBattles.length === 0 ? (
                <div className="col-span-full glass-card p-12 text-center text-gray-500 rounded-3xl border border-white/5 bg-white/2">
                  <Users size={32} className="mx-auto mb-4 opacity-20" />
                  <p>You have no active battles. Start one to begin your climb!</p>
                </div>
              ) : (
                activeBattles.map((battle) => (
                  <HabitBattleCard key={battle.id} battle={battle} />
                ))
              )}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-white/90 mb-6 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Open Challenges
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {openBattles.length === 0 ? (
                <div className="col-span-full glass-card p-12 text-center text-gray-500 rounded-3xl border border-white/5 bg-white/2">
                  <p className="text-sm italic">No open challenges in your sector. Create one!</p>
                </div>
              ) : (
                openBattles.map((battle) => (
                  <div key={battle.id} className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col justify-between hover:bg-white/5 transition-colors group">
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-bold text-gray-100">{battle.habitName}</h3>
                        <span className="text-[10px] uppercase font-bold text-blue-400 bg-blue-500/10 px-2 py-1 rounded">
                          {battle.targetDays} Days
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mb-6">
                        <div className="w-6 h-6 rounded-full bg-black/40 flex items-center justify-center text-xs overflow-hidden border border-white/10">
                          {battle.participants[0]?.avatar?.startsWith('http') ? 
                            <img src={battle.participants[0].avatar} className="w-full h-full object-cover" /> : 
                            (battle.participants[0]?.avatar || "👨‍🚀")
                          }
                        </div>
                        <span className="text-xs text-gray-400">Challenged by <span className="text-gray-200 font-medium">{battle.participants[0]?.name || "Rival"}</span></span>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleJoin(battle.id)}
                      className="w-full py-3 bg-white/5 group-hover:bg-blue-600 text-gray-300 group-hover:text-white rounded-xl text-sm font-bold transition-all border border-white/5 group-hover:border-blue-500 shadow-xl shadow-transparent group-hover:shadow-blue-500/20"
                    >
                      Accept Challenge
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-6">
            <Leaderboard />
          </div>
        </div>
      </div>

      {isModalOpen && (
        <CreateBattleModal 
          onClose={() => setIsModalOpen(false)} 
          onSuccess={fetchBattles} 
        />
      )}
    </div>
  );
}

function CreateBattleModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const { user } = useAuth();
  const [habitName, setHabitName] = useState("");
  const [days, setDays] = useState(7);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !habitName) return;

    setLoading(true);
    try {
      await createBattle(user.uid, user.displayName || "Explorer", user.photoURL || "👨‍🚀", habitName, days);
      onSuccess();
      onClose();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="glass-card w-full max-w-md p-8 rounded-3xl border border-white/10 relative shadow-2xl"
      >
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors">
          <X size={20} />
        </button>
        
        <div className="mb-8">
          <h2 className="text-2xl font-display font-bold text-white mb-2">Initialize Battle</h2>
          <p className="text-gray-500 text-sm">Issue a public challenge to the galaxy.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Habit to Master</label>
            <input 
              required
              value={habitName}
              onChange={(e) => setHabitName(e.target.value)}
              placeholder="e.g. Morning Meditation"
              className="w-full bg-black/40 border border-white/10 rounded-2xl px-4 py-4 text-gray-100 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest text-center block mb-4">Battle Duration: {days} Days</label>
            <input 
              type="range" min="1" max="30" step="1"
              value={days}
              onChange={(e) => setDays(parseInt(e.target.value))}
              className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-blue-500"
            />
            <div className="flex justify-between text-[10px] text-gray-600 font-bold uppercase mt-2">
              <span>Quick Skirmish</span>
              <span>Long Campaign</span>
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold transition-all shadow-xl shadow-blue-500/20 disabled:opacity-50"
          >
            {loading ? "Transmitting..." : "Broadcast Challenge"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
