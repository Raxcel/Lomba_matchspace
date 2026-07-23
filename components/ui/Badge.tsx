import React from 'react';

interface BadgeProps {
  variant?: 'verified' | 'new' | 'platinum' | 'gold' | 'silver' | 'in-kind' | 'status' | 'default';
  statusType?: 'draft' | 'approved' | 'awaiting_signature' | 'active' | 'completed' | 'cancelled';
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  statusType,
  children,
  className = '',
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-jetbrains font-semibold tracking-wider uppercase text-[10px] px-2.5 py-0.5 rounded-full border';

  const variantStyles = {
    default: 'bg-white/5 border-white/10 text-gray-300',
    verified: 'bg-teal/10 border-teal/20 text-teal shadow-[0_0_12px_rgba(62,217,196,0.1)]',
    new: 'bg-gold/10 border-gold/20 text-gold shadow-[0_0_12px_rgba(242,193,78,0.1)]',
    platinum: 'bg-slate-300/10 border-slate-300/30 text-slate-200',
    gold: 'bg-gold/10 border-gold/20 text-gold',
    silver: 'bg-zinc-400/10 border-zinc-400/20 text-zinc-300',
    'in-kind': 'bg-coral/10 border-coral/20 text-coral',
    status: '',
  };

  // Status mapping logic
  let statusStyle = '';
  if (variant === 'status' && statusType) {
    switch (statusType) {
      case 'active':
        statusStyle = 'bg-teal/10 border-teal/20 text-teal';
        break;
      case 'approved':
        statusStyle = 'bg-blue-500/10 border-blue-500/20 text-blue-400';
        break;
      case 'awaiting_signature':
        statusStyle = 'bg-gold/10 border-gold/20 text-gold animate-pulse';
        break;
      case 'draft':
        statusStyle = 'bg-white/5 border-white/10 text-gray-400';
        break;
      case 'completed':
        statusStyle = 'bg-teal/20 border-teal/40 text-teal-300';
        break;
      case 'cancelled':
        statusStyle = 'bg-red-500/10 border-red-500/20 text-red-400';
        break;
    }
  }

  const finalStyle = variant === 'status' ? statusStyle : variantStyles[variant];

  return (
    <span className={`${baseStyles} ${finalStyle} ${className}`}>
      {children}
    </span>
  );
};
