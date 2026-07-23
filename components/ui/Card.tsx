import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'outlined';
  hoverEffect?: boolean;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  hoverEffect = true,
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'rounded-xl transition-all duration-300 relative overflow-hidden border border-border';
  
  const variantStyles = {
    default: 'bg-surface shadow-card',
    glass: 'glass shadow-card',
    outlined: 'bg-transparent border border-gray-500/20',
  };

  const hoverStyles = hoverEffect 
    ? 'hover:-translate-y-1 hover:border-border-light hover:shadow-[0_12px_30px_rgba(0,0,0,0.3)] hover:after:opacity-100 after:content-[""] after:absolute after:inset-0 after:rounded-xl after:bg-[radial-gradient(400px_circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(255,255,255,0.06),transparent_40%)] after:opacity-0 after:pointer-events-none after:transition-opacity after:duration-300' 
    : '';

  // Optional mouse move logic for card light glow can be added here or handled globally if needed, 
  // but we can make standard hover effects.

  return (
    <div
      className={`${baseStyles} ${variantStyles[variant]} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
