import React, { useState } from 'react';
import { Poll, Option } from '../types';
import { Button } from './Button';
import { X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface VoteModalProps {
  poll: Poll;
  onClose: () => void;
  onVote: (optionId: string) => void;
  isLoading: boolean;
}

export function VoteModal({ poll, onClose, onVote, isLoading }: VoteModalProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleVote = () => {
    if (selectedOption) {
      onVote(selectedOption);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#141414]/80 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="max-w-2xl w-full bg-[#E4E3E0] border border-[#141414] p-12 relative overflow-hidden"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-[#141414]" />
        <div className="absolute top-4 right-4">
          <button onClick={onClose} className="p-2 hover:bg-[#141414]/5 rounded-sm">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-12">
          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-[0.3em] font-mono opacity-50">Casting Vote</p>
            <h2 className="text-4xl font-serif italic leading-tight">{poll.title}</h2>
            <p className="text-sm opacity-60 font-mono leading-relaxed">{poll.description}</p>
          </div>

          <div className="space-y-3">
            {poll.options.map((option) => (
              <button
                key={option.id}
                onClick={() => setSelectedOption(option.id)}
                className={cn(
                  "w-full p-6 border flex items-center justify-between transition-all group",
                  selectedOption === option.id 
                    ? "bg-[#141414] text-[#E4E3E0] border-[#141414]" 
                    : "border-[#141414]/20 hover:border-[#141414] hover:bg-[#141414]/5"
                )}
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-6 h-6 border flex items-center justify-center rounded-full transition-colors",
                    selectedOption === option.id ? "border-[#E4E3E0]" : "border-[#141414]"
                  )}>
                    {selectedOption === option.id && <Check className="w-4 h-4" />}
                  </div>
                  <p className="text-lg font-serif italic">{option.text}</p>
                </div>
                <p className={cn(
                  "text-[10px] uppercase tracking-widest font-mono opacity-0 group-hover:opacity-100 transition-opacity",
                  selectedOption === option.id ? "text-[#E4E3E0] opacity-100" : ""
                )}>
                  Select
                </p>
              </button>
            ))}
          </div>

          <div className="flex gap-4 pt-8 border-t border-[#141414]/10">
            <Button 
              onClick={handleVote} 
              disabled={!selectedOption} 
              isLoading={isLoading}
              className="flex-grow py-4 text-sm font-bold"
            >
              Confirm Secure Vote
            </Button>
            <Button 
              variant="secondary" 
              onClick={onClose}
              className="py-4 text-sm"
            >
              Cancel
            </Button>
          </div>

          <p className="text-[10px] text-center font-mono opacity-40 italic">
            Your identity is verified. This action is immutable once confirmed.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

import { cn } from '../utils';
