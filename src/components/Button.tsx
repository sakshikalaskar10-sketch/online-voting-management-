import React from 'react';
import { cn } from '../utils';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  children?: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export function Button({ 
  children, 
  className, 
  variant = 'primary', 
  size = 'md', 
  isLoading, 
  disabled,
  type = 'button',
  onClick,
  ...props 
}: ButtonProps) {
  const variants = {
    primary: 'bg-[#141414] text-[#E4E3E0] hover:bg-[#2a2a2a]',
    secondary: 'bg-[#E4E3E0] text-[#141414] border border-[#141414] hover:bg-[#d4d3d0]',
    outline: 'border border-[#141414] text-[#141414] hover:bg-[#141414] hover:text-[#E4E3E0]',
    ghost: 'text-[#141414] hover:bg-[#141414]/5',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-[10px] uppercase tracking-widest font-mono',
    md: 'px-6 py-2.5 text-xs uppercase tracking-widest font-mono',
    lg: 'px-8 py-3.5 text-sm uppercase tracking-widest font-mono font-bold',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={cn(
        'inline-flex items-center justify-center transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none rounded-sm',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
      ) : null}
      {children}
    </button>
  );
}
