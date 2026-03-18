import React from 'react';
import { Vote as VoteIcon, ShieldCheck, Lock, Globe } from 'lucide-react';
import { Button } from './Button';
import { motion } from 'motion/react';

interface AuthScreenProps {
  onLogin: () => void;
  isLoading: boolean;
}

export function AuthScreen({ onLogin, isLoading }: AuthScreenProps) {
  return (
    <div className="min-h-screen bg-[#E4E3E0] flex flex-col items-center justify-center p-6 text-[#141414]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full border border-[#141414] p-12 space-y-12 bg-[#E4E3E0] relative"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#141414]" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#141414]" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#141414]" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#141414]" />

        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#141414] rounded-sm mb-4">
            <VoteIcon className="text-[#E4E3E0] w-8 h-8" />
          </div>
          <h1 className="text-4xl font-serif italic tracking-tight">SecureVote</h1>
          <p className="text-xs uppercase tracking-[0.3em] font-mono opacity-60">Authentication Required</p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-4 border-y border-[#141414]/10 py-8">
            <div className="text-center space-y-2">
              <ShieldCheck className="w-4 h-4 mx-auto opacity-40" />
              <p className="text-[8px] uppercase tracking-widest font-mono">Encrypted</p>
            </div>
            <div className="text-center space-y-2">
              <Lock className="w-4 h-4 mx-auto opacity-40" />
              <p className="text-[8px] uppercase tracking-widest font-mono">Immutable</p>
            </div>
            <div className="text-center space-y-2">
              <Globe className="w-4 h-4 mx-auto opacity-40" />
              <p className="text-[8px] uppercase tracking-widest font-mono">Verified</p>
            </div>
          </div>

          <Button 
            onClick={onLogin} 
            isLoading={isLoading}
            className="w-full py-4 text-sm font-bold"
          >
            Sign in with Google
          </Button>
          
          <p className="text-[10px] text-center font-mono opacity-40 leading-relaxed">
            By signing in, you agree to our terms of service and privacy policy. 
            One account is limited to one vote per poll.
          </p>
        </div>
      </motion.div>

      <div className="mt-12 text-center space-y-2">
        <p className="text-[10px] uppercase tracking-widest font-mono opacity-30">System Status</p>
        <p className="text-xs font-mono opacity-50">Operational • Secure Protocol v1.0</p>
      </div>
    </div>
  );
}
