import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Poll } from '../types';

interface PollResultsProps {
  poll: Poll;
}

export function PollResults({ poll }: PollResultsProps) {
  const data = poll.options.map(opt => ({
    name: opt.text,
    votes: opt.votes,
    percentage: poll.totalVotes > 0 ? Math.round((opt.votes / poll.totalVotes) * 100) : 0
  }));

  const COLORS = ['#141414', '#3a3a3a', '#5a5a5a', '#7a7a7a', '#9a9a9a'];

  return (
    <div className="space-y-6">
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 20, right: 20, top: 10, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#14141420" />
            <XAxis type="number" hide />
            <YAxis 
              dataKey="name" 
              type="category" 
              width={100} 
              tick={{ fontSize: 10, fontFamily: 'monospace', fill: '#141414' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              cursor={{ fill: '#14141405' }}
              contentStyle={{ 
                backgroundColor: '#E4E3E0', 
                border: '1px solid #141414',
                borderRadius: '0px',
                fontSize: '10px',
                fontFamily: 'monospace'
              }}
            />
            <Bar dataKey="votes" radius={[0, 2, 2, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {data.map((item, idx) => (
          <div key={idx} className="border border-[#141414] p-4 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <p className="text-[10px] uppercase tracking-widest font-mono opacity-50">Option {idx + 1}</p>
              <p className="text-xl font-mono font-bold">{item.percentage}%</p>
            </div>
            <p className="font-serif italic text-lg">{item.name}</p>
            <p className="text-[10px] font-mono mt-2">{item.votes} votes</p>
          </div>
        ))}
      </div>
    </div>
  );
}
