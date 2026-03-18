import React from 'react';
import { LogOut, Vote as VoteIcon, LayoutDashboard, User as UserIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../utils';

interface LayoutProps {
  children: React.ReactNode;
  user: any;
  onLogout: () => void;
  activeTab: 'polls' | 'admin';
  setActiveTab: (tab: 'polls' | 'admin') => void;
}

export function Layout({ children, user, onLogout, activeTab, setActiveTab }: LayoutProps) {
  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans">
      {/* Header */}
      <header className="border-b border-[#141414] p-4 flex items-center justify-between sticky top-0 bg-[#E4E3E0] z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#141414] flex items-center justify-center rounded-sm">
            <VoteIcon className="text-[#E4E3E0] w-6 h-6" />
          </div>
          <div>
            <h1 className="font-serif italic text-xl leading-none">SecureVote</h1>
            <p className="text-[10px] uppercase tracking-widest opacity-50 font-mono">Real-time Integrity</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => setActiveTab('polls')}
              className={cn(
                "text-xs uppercase tracking-widest font-mono transition-opacity",
                activeTab === 'polls' ? "opacity-100 font-bold underline underline-offset-4" : "opacity-40 hover:opacity-100"
              )}
            >
              Polls
            </button>
            {user?.role === 'admin' && (
              <button 
                onClick={() => setActiveTab('admin')}
                className={cn(
                  "text-xs uppercase tracking-widest font-mono transition-opacity",
                  activeTab === 'admin' ? "opacity-100 font-bold underline underline-offset-4" : "opacity-40 hover:opacity-100"
                )}
              >
                Admin
              </button>
            )}
          </nav>

          <div className="flex items-center gap-4 border-l border-[#141414]/20 pl-6">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold leading-none">{user?.displayName}</p>
              <p className="text-[10px] opacity-50 uppercase tracking-tighter">{user?.role}</p>
            </div>
            <img 
              src={user?.photoURL || "https://picsum.photos/seed/user/40/40"} 
              alt="Profile" 
              className="w-8 h-8 rounded-full border border-[#141414]"
              referrerPolicy="no-referrer"
            />
            <button 
              onClick={onLogout}
              className="p-2 hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors rounded-sm"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {children}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#141414] p-8 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-2">
            <p className="font-serif italic text-lg">SecureVote</p>
            <p className="text-xs opacity-50 max-w-xs font-mono">
              A decentralized-inspired voting platform built for transparency and security.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-12">
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-widest opacity-50 font-mono">Status</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <p className="text-xs font-mono">Network Live</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-widest opacity-50 font-mono">System</p>
              <p className="text-xs font-mono">v1.0.4-stable</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
