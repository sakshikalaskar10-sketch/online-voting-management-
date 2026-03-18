import React from 'react';
import { Poll } from '../types';
import { PollResults } from './PollResults';
import { X, Share2, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './Button';

interface ResultsModalProps {
  poll: Poll;
  onClose: () => void;
}

export function ResultsModal({ poll, onClose }: ResultsModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#141414]/80 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="max-w-4xl w-full bg-[#E4E3E0] border border-[#141414] p-12 relative overflow-hidden max-h-[90vh] overflow-y-auto"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-[#141414]" />
        <div className="absolute top-4 right-4">
          <button onClick={onClose} className="p-2 hover:bg-[#141414]/5 rounded-sm">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.3em] font-mono opacity-50">Live Results Dashboard</p>
              <h2 className="text-4xl font-serif italic leading-tight">{poll.title}</h2>
              <p className="text-sm opacity-60 font-mono leading-relaxed max-w-xl">{poll.description}</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" size="sm">
                <Share2 className="w-3 h-3 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-3 h-3 mr-2" />
                Export
              </Button>
            </div>
          </div>

          <div className="border-y border-[#141414]/10 py-12">
            <PollResults poll={poll} />
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-4">
            <div className="flex gap-12">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest font-mono opacity-50">Total Participation</p>
                <p className="text-2xl font-mono font-bold">{poll.totalVotes}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest font-mono opacity-50">Status</p>
                <p className={cn(
                  "text-xs font-mono font-bold uppercase",
                  poll.active ? "text-emerald-600" : "text-red-600"
                )}>
                  {poll.active ? 'Open for Voting' : 'Final Results'}
                </p>
              </div>
            </div>
            
            <p className="text-[10px] font-mono opacity-40 italic max-w-xs text-center md:text-right">
              Data is synchronized in real-time with the secure ledger. 
              Last updated: {new Date().toLocaleTimeString()}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

import { cn } from '../utils';
