"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Rocket, LayoutDashboard, Swords, User, Trophy, BrainCircuit, Timer, LogOut } from "lucide-react";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import AuthModal from "@/components/auth/AuthModal";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Focus", href: "/focus", icon: Timer },
  { name: "Battles", href: "/battles", icon: Swords },
  { name: "Coach", href: "/coach", icon: BrainCircuit },
  { name: "Galaxy", href: "/galaxy", icon: Rocket },
  { name: "Badges", href: "/achievements", icon: Trophy },
];

export default function Navigation() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <>
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 glass-card px-4 py-2 rounded-full flex items-center gap-6 shadow-xl border border-white/5">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={clsx(
                "relative flex flex-col items-center justify-center w-12 h-12 transition-colors duration-300",
                isActive ? "text-blue-400" : "text-gray-500 hover:text-gray-300"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-blue-500/10 rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <Icon size={22} className="relative z-10" />
              <span className="text-[10px] font-medium mt-1 relative z-10 hidden md:block opacity-0 md:opacity-100 transition-opacity">
                {item.name}
              </span>
            </Link>
          );
        })}
        
        {/* User Profile Hook */}
        <div className="w-px h-6 bg-white/10 mx-1" />
        
        {user ? (
          <div className="relative group">
            <button className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-500/20 minimal-border overflow-hidden cursor-default">
              {user.photoURL ? (
                <img src={user.photoURL} alt="User Avatar" className="w-full h-full object-cover" />
              ) : (
                <span className="text-blue-400 font-bold text-sm">{user.email?.charAt(0).toUpperCase()}</span>
              )}
            </button>
            <button 
              onClick={() => signOut()}
              className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-red-500/20 text-red-400 hover:bg-red-500/30 p-2 rounded-full minimal-border border-red-500/20"
              title="Sign Out"
            >
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <button 
            onClick={() => setIsAuthModalOpen(true)}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-colors minimal-border"
          >
            <User size={18} />
          </button>
        )}
      </nav>

      <AnimatePresence>
        {isAuthModalOpen && <AuthModal onClose={() => setIsAuthModalOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
