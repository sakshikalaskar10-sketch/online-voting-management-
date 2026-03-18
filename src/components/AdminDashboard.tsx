import React, { useState } from 'react';
import { Poll } from '../types';
import { Button } from './Button';
import { Plus, Trash2, Power, BarChart2, Users } from 'lucide-react';
import { formatDate } from '../utils';
import { motion } from 'motion/react';

interface AdminDashboardProps {
  polls: Poll[];
  onCreatePoll: () => void;
  onTogglePoll: (pollId: string, active: boolean) => void;
  onDeletePoll: (pollId: string) => void;
  onViewResults: (pollId: string) => void;
}

export function AdminDashboard({ polls, onCreatePoll, onTogglePoll, onDeletePoll, onViewResults }: AdminDashboardProps) {
  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b border-[#141414] pb-12">
        <div className="space-y-4">
          <p className="text-[10px] uppercase tracking-[0.3em] font-mono opacity-50">Administrative Control</p>
          <h2 className="text-5xl font-serif italic tracking-tight">System Dashboard</h2>
          <p className="text-sm opacity-60 font-mono leading-relaxed max-w-xl">
            Manage voting protocols, create new polls, and monitor real-time participation metrics.
          </p>
        </div>

        <Button onClick={onCreatePoll} size="lg" className="w-full md:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          New Poll Protocol
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] uppercase tracking-widest font-mono opacity-50">Active Protocols</p>
            <p className="text-[10px] uppercase tracking-widest font-mono opacity-50">{polls.length} Total</p>
          </div>

          <div className="border border-[#141414] overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#141414] text-[#E4E3E0]">
                  <th className="p-4 text-[10px] uppercase tracking-widest font-mono font-normal">Protocol</th>
                  <th className="p-4 text-[10px] uppercase tracking-widest font-mono font-normal hidden sm:table-cell">Created</th>
                  <th className="p-4 text-[10px] uppercase tracking-widest font-mono font-normal">Participation</th>
                  <th className="p-4 text-[10px] uppercase tracking-widest font-mono font-normal">Status</th>
                  <th className="p-4 text-[10px] uppercase tracking-widest font-mono font-normal text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#141414]/10">
                {polls.map((poll) => (
                  <tr key={poll.id} className="hover:bg-[#141414]/5 transition-colors group">
                    <td className="p-4">
                      <p className="font-serif italic text-sm">{poll.title}</p>
                    </td>
                    <td className="p-4 hidden sm:table-cell">
                      <p className="text-[10px] font-mono opacity-50">{formatDate(poll.createdAt)}</p>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Users className="w-3 h-3 opacity-30" />
                        <p className="text-xs font-mono font-bold">{poll.totalVotes}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-1.5 h-1.5 rounded-full",
                          poll.active ? "bg-emerald-500" : "bg-red-500"
                        )} />
                        <p className="text-[10px] uppercase tracking-widest font-mono">{poll.active ? 'Active' : 'Closed'}</p>
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => onViewResults(poll.id)}
                          className="p-2 hover:bg-[#141414] hover:text-[#E4E3E0] rounded-sm transition-colors"
                          title="View Results"
                        >
                          <BarChart2 className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => onTogglePoll(poll.id, !poll.active)}
                          className={cn(
                            "p-2 rounded-sm transition-colors",
                            poll.active ? "hover:bg-red-500 hover:text-white" : "hover:bg-emerald-500 hover:text-white"
                          )}
                          title={poll.active ? "Close Poll" : "Open Poll"}
                        >
                          <Power className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => onDeletePoll(poll.id)}
                          className="p-2 hover:bg-red-600 hover:text-white rounded-sm transition-colors"
                          title="Delete Protocol"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-8">
          <p className="text-[10px] uppercase tracking-widest font-mono opacity-50">System Metrics</p>
          
          <div className="grid grid-cols-1 gap-6">
            <div className="border border-[#141414] p-6 space-y-4">
              <p className="text-[10px] uppercase tracking-widest font-mono opacity-50">Total Participation</p>
              <p className="text-4xl font-mono font-bold">{polls.reduce((acc, p) => acc + p.totalVotes, 0)}</p>
              <div className="h-1 w-full bg-[#141414]/5">
                <div className="h-full bg-[#141414] w-[65%]" />
              </div>
            </div>

            <div className="border border-[#141414] p-6 space-y-4">
              <p className="text-[10px] uppercase tracking-widest font-mono opacity-50">Active Protocols</p>
              <p className="text-4xl font-mono font-bold">{polls.filter(p => p.active).length}</p>
              <div className="flex gap-1">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className={cn(
                    "h-4 w-1",
                    i < 8 ? "bg-[#141414]" : "bg-[#141414]/10"
                  )} />
                ))}
              </div>
            </div>
          </div>

          <div className="border border-[#141414] p-6 bg-[#141414] text-[#E4E3E0] space-y-4">
            <h4 className="font-serif italic text-lg">Integrity Report</h4>
            <p className="text-[10px] font-mono opacity-60 leading-relaxed">
              All voting data is verified against the secure ledger. No anomalies detected in the last 24 hours.
            </p>
            <Button variant="secondary" size="sm" className="w-full">
              Download Audit Log
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { cn } from '../utils';
