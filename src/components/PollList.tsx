import React from 'react';
import { Poll } from '../types';
import { PollCard } from './PollCard';
import { motion } from 'motion/react';
import { Search, Filter, Vote as VoteIcon } from 'lucide-react';

interface PollListProps {
  polls: Poll[];
  onVote: (pollId: string) => void;
  onViewResults: (pollId: string) => void;
  userVotes: string[];
}

export function PollList({ polls, onVote, onViewResults, userVotes }: PollListProps) {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [filter, setFilter] = React.useState<'all' | 'active' | 'closed'>('all');

  const filteredPolls = polls.filter(poll => {
    const matchesSearch = poll.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         poll.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' ? true : (filter === 'active' ? poll.active : !poll.active);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b border-[#141414] pb-12">
        <div className="space-y-4">
          <p className="text-[10px] uppercase tracking-[0.3em] font-mono opacity-50">Public Ledger</p>
          <h2 className="text-5xl font-serif italic tracking-tight">Available Polls</h2>
          <p className="text-sm opacity-60 font-mono leading-relaxed max-w-xl">
            Browse and participate in active polls. Your identity is verified to ensure one vote per person.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-30 group-focus-within:opacity-100 transition-opacity" />
            <input 
              type="text" 
              placeholder="Search polls..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 bg-transparent border border-[#141414] text-xs font-mono focus:outline-none focus:ring-1 focus:ring-[#141414] transition-all w-full sm:w-64"
            />
          </div>
          <div className="flex border border-[#141414]">
            {(['all', 'active', 'closed'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "px-4 py-3 text-[10px] uppercase tracking-widest font-mono transition-all",
                  filter === f ? "bg-[#141414] text-[#E4E3E0]" : "hover:bg-[#141414]/5"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredPolls.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPolls.map((poll, idx) => (
            <motion.div
              key={poll.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <PollCard 
                poll={poll} 
                onVote={onVote} 
                onViewResults={onViewResults}
                hasVoted={userVotes.includes(poll.id)}
              />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="py-24 text-center space-y-6 border border-dashed border-[#141414]/20">
          <div className="w-16 h-16 bg-[#141414]/5 flex items-center justify-center rounded-full mx-auto">
            <VoteIcon className="w-8 h-8 opacity-20" />
          </div>
          <div className="space-y-2">
            <p className="text-xl font-serif italic">No polls found</p>
            <p className="text-xs font-mono opacity-40">Try adjusting your search or filter criteria.</p>
          </div>
        </div>
      )}
    </div>
  );
}

import { cn } from '../utils';
