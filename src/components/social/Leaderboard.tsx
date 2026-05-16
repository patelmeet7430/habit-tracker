"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Crown, Trophy, Medal, Loader2 } from "lucide-react";
import { getLeaderboard } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import clsx from "clsx";

export default function Leaderboard() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const data = await getLeaderboard();
        // Sort users by score (XP + level * 1000) descending
        const sorted = data.sort((a, b) => (b.xp + b.level * 1000) - (a.xp + a.level * 1000));
        setUsers(sorted);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0: return <Crown size={20} className="text-yellow-500" />;
      case 1: return <Medal size={20} className="text-gray-400" />;
      case 2: return <Medal size={20} className="text-amber-700" />;
      default: return <span className="text-gray-600 font-bold w-5 text-center">{index + 1}</span>;
    }
  };

  if (loading) {
    return (
      <div className="glass-card rounded-2xl h-64 flex items-center justify-center">
        <Loader2 className="text-blue-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl overflow-hidden flex flex-col">
      <div className="p-6 border-b border-white/5 bg-white/5">
        <h2 className="text-xl font-display font-bold text-gray-100 flex items-center gap-2">
          <Trophy size={20} className="text-blue-400" /> 
          Global Ranking
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1 max-h-[600px]">
        {users.map((user, index) => {
          const isMe = currentUser?.uid === user.id;
          return (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={clsx(
                "flex items-center justify-between p-4 rounded-xl transition-colors duration-300",
                isMe ? "bg-blue-500/10 border border-blue-500/20" : "hover:bg-white/5"
              )}
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-8">
                  {getRankIcon(index)}
                </div>
                <div className="w-10 h-10 rounded-full bg-black/20 border border-white/10 flex items-center justify-center text-xl shadow-inner overflow-hidden">
                  {user.avatar?.startsWith('http') ? (
                    <img src={user.avatar} className="w-full h-full object-cover" />
                  ) : (
                    user.avatar || "👨‍🚀"
                  )}
                </div>
                <div>
                  <h4 className={clsx("font-bold font-display text-sm", isMe ? "text-blue-400" : "text-gray-200")}>
                    {user.name}
                  </h4>
                  <p className="text-[10px] text-gray-500 uppercase tracking-tighter">Lvl {user.level}</p>
                </div>
              </div>
              
              <div className="text-right">
                <span className="font-mono font-bold text-sm text-gray-200">
                  {user.xp.toLocaleString()}
                </span>
                <p className="text-[10px] text-blue-400 uppercase tracking-widest font-bold">XP</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
