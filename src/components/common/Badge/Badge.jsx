import React from 'react';
import './Badge.css';

export const Badge = ({
  children,
  variant = 'cyan', // 'cyan', 'purple', 'pink', 'outline'
  size = 'md',
  className = '',
}) => {
  const variants = {
    cyan: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25',
    purple: 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/25',
    pink: 'bg-teal-500/10 text-teal-300 border border-teal-500/25',
    outline: 'bg-slate-800/50 text-slate-300 border border-slate-700',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-xs font-medium',
    lg: 'px-4 py-1.5 text-sm font-semibold',
  };

  return (
    <span className={`badge-common ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
};
