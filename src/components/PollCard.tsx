import React from 'react';
import { Poll } from '../types';
import { Button } from './Button';
import { motion } from 'motion/react';
import { formatDate } from '../utils';
import { Vote as VoteIcon, BarChart2 } from 'lucide-react';

interface PollCardProps {
  poll: Poll;
  onVote: (pollId: string) => void;
  onViewResults: (pollId: string) => void;
  hasVoted?: boolean;
}

export function PollCard({ poll, onVote, onViewResults, hasVoted }: PollCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="border border-[#141414] p-8 flex flex-col h-full bg-[#E4E3E0] relative group"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-[#141414] opacity-20 group-hover:opacity-100 transition-opacity" />
      
      <div className="flex justify-between items-start mb-6">
        <div className="space-y-1">
          <p className="text-[10px] uppercase tracking-widest font-mono opacity-50">{formatDate(poll.createdAt)}</p>
          <div className="flex items-center gap-2">
            <div className={cn(
              "w-2 h-2 rounded-full",
              poll.active ? "bg-emerald-500" : "bg-red-500"
            )} />
            <p className="text-[10px] uppercase tracking-widest font-mono">{poll.active ? 'Active' : 'Closed'}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-mono font-bold leading-none">{poll.totalVotes}</p>
          <p className="text-[10px] uppercase tracking-widest font-mono opacity-50">Total Votes</p>
        </div>
      </div>

      <div className="flex-grow space-y-4 mb-8">
        <h3 className="text-2xl font-serif italic leading-tight">{poll.title}</h3>
        <p className="text-xs opacity-60 font-mono leading-relaxed line-clamp-3">{poll.description}</p>
      </div>

      <div className="flex gap-4">
        {poll.active && !hasVoted ? (
          <Button 
            onClick={() => onVote(poll.id)}
            className="flex-grow"
          >
            <VoteIcon className="w-4 h-4 mr-2" />
            Vote Now
          </Button>
        ) : (
          <Button 
            variant="secondary"
            onClick={() => onViewResults(poll.id)}
            className="flex-grow"
          >
            <BarChart2 className="w-4 h-4 mr-2" />
            {hasVoted ? 'View Results' : 'Poll Closed'}
          </Button>
        )}
      </div>

      {hasVoted && (
        <div className="mt-4 text-center">
          <p className="text-[10px] uppercase tracking-widest font-mono text-emerald-600 font-bold italic">✓ Vote Recorded</p>
        </div>
      )}
    </motion.div>
  );
}

import { cn } from '../utils';
