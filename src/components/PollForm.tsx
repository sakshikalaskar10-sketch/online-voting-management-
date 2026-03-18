import React, { useState } from 'react';
import { Button } from './Button';
import { Plus, Trash2, X } from 'lucide-react';

interface PollFormProps {
  onSubmit: (data: { title: string; description: string; options: string[] }) => void;
  onCancel: () => void;
  isLoading: boolean;
}

export function PollForm({ onSubmit, onCancel, isLoading }: PollFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [options, setOptions] = useState(['', '']);

  const handleAddOption = () => {
    setOptions([...options, '']);
  };

  const handleRemoveOption = (index: number) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && description && options.every(opt => opt.trim())) {
      onSubmit({ title, description, options });
    }
  };

  return (
    <div className="border border-[#141414] p-8 bg-[#E4E3E0] relative">
      <div className="absolute top-4 right-4">
        <button onClick={onCancel} className="p-2 hover:bg-[#141414]/5 rounded-sm">
          <X className="w-4 h-4" />
        </button>
      </div>

      <h2 className="text-3xl font-serif italic mb-8">Create New Poll</h2>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest font-mono opacity-50">Poll Title</label>
          <input 
            type="text" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter poll title..."
            className="w-full bg-transparent border-b border-[#141414] py-2 text-xl font-serif italic focus:outline-none focus:border-b-2 transition-all"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest font-mono opacity-50">Description</label>
          <textarea 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Explain the purpose of this poll..."
            className="w-full bg-transparent border border-[#141414] p-4 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-[#141414] transition-all min-h-[100px]"
            required
          />
        </div>

        <div className="space-y-4">
          <label className="text-[10px] uppercase tracking-widest font-mono opacity-50">Options</label>
          <div className="space-y-3">
            {options.map((option, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-8 h-8 flex items-center justify-center border border-[#141414] text-[10px] font-mono">
                  {index + 1}
                </div>
                <input 
                  type="text" 
                  value={option}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  placeholder={`Option ${index + 1}`}
                  className="flex-grow bg-transparent border-b border-[#141414]/20 py-2 text-sm font-mono focus:outline-none focus:border-b-[#141414] transition-all"
                  required
                />
                {options.length > 2 && (
                  <button 
                    type="button"
                    onClick={() => handleRemoveOption(index)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-sm"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
          <Button 
            type="button" 
            variant="ghost" 
            size="sm" 
            onClick={handleAddOption}
            className="mt-2"
          >
            <Plus className="w-3 h-3 mr-2" />
            Add Option
          </Button>
        </div>

        <div className="flex gap-4 pt-4">
          <Button type="submit" isLoading={isLoading} className="flex-grow">
            Create Poll
          </Button>
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
