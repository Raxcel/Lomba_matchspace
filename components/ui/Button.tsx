import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'teal' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-sora font-semibold transition-all duration-300 rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-ink';

  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-5 py-2.5 gap-2',
    lg: 'text-base px-6 py-3.5 gap-2.5 rounded-xl',
  };

  const variantStyles = {
    primary: 'bg-coral text-white hover:bg-coral/90 hover:shadow-[0_0_20px_rgba(255,107,74,0.4)] focus:ring-coral/50',
    secondary: 'bg-transparent text-gray-200 border border-gray-500 hover:border-white hover:text-white hover:bg-white/5 focus:ring-gray-300/30',
    ghost: 'bg-transparent text-gray-300 hover:text-white hover:bg-white/5 focus:ring-gray-300/20',
    teal: 'bg-teal text-ink hover:bg-teal/90 hover:shadow-[0_0_20px_rgba(62,217,196,0.4)] focus:ring-teal/50',
    gold: 'bg-gold text-ink hover:bg-gold/90 hover:shadow-[0_0_20px_rgba(242,193,78,0.4)] focus:ring-gold/50',
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
