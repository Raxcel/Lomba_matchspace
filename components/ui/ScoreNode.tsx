import React from 'react';

interface ScoreNodeProps {
  score: number;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  animate?: boolean;
  className?: string;
}

export const ScoreNode: React.FC<ScoreNodeProps> = ({
  score,
  leftIcon,
  rightIcon,
  size = 'md',
  animate = true,
  className = '',
}) => {
  const containerSizes = {
    sm: 'h-10 px-2 gap-3',
    md: 'h-24 px-4 gap-8',
    lg: 'h-36 px-6 gap-16',
  };

  const circleSizes = {
    sm: 'w-7 h-7 border text-[10px]',
    md: 'w-16 h-16 border-2 text-base',
    lg: 'w-24 h-24 border-3 text-2xl',
  };

  const lineHeights = {
    sm: 'w-10 h-0.5',
    md: 'w-20 h-1',
    lg: 'w-32 h-1.5',
  };

  const badgeSizes = {
    sm: 'text-[9px] px-1 py-0.5 min-w-[28px] h-4',
    md: 'text-xs px-2.5 py-1 min-w-[56px] h-7',
    lg: 'text-base px-4 py-1.5 min-w-[80px] h-10',
  };

  // Determine standard icons if none provided
  const defaultLeft = (
    <svg className="w-[50%] h-[50%]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );

  const defaultRight = (
    <svg className="w-[50%] h-[50%]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  );

  return (
    <div className={`relative flex items-center justify-center select-none ${containerSizes[size]} ${className}`}>
      {/* Left Node (Event) */}
      <div 
        className={`relative z-10 flex items-center justify-center rounded-full bg-surface border-coral text-coral shadow-[0_0_15px_rgba(255,107,74,0.15)] ${circleSizes[size]} ${
          animate ? 'animate-float' : ''
        }`}
        style={{ animationDelay: '0s' }}
      >
        {leftIcon || defaultLeft}
        
        {/* Decorative ambient pulse */}
        <span className="absolute inset-0 rounded-full bg-coral/5 animate-ping opacity-75" />
      </div>

      {/* Connecting Dotted Line with Central Score */}
      <div className="relative flex items-center justify-center">
        {/* SVG Dotted Line for precise styling & animation */}
        <svg 
          className={`absolute ${
            size === 'sm' ? 'w-10 h-3' : size === 'md' ? 'w-20 h-6' : 'w-32 h-10'
          }`}
          fill="none"
        >
          <line
            x1="0"
            y1="50%"
            x2="100%"
            y2="50%"
            stroke="url(#lineGradient)"
            strokeWidth={size === 'sm' ? 1.5 : size === 'md' ? 2.5 : 3.5}
            strokeDasharray={size === 'sm' ? '3,3' : '6,4'}
            className={animate ? 'animate-dash-flow' : ''}
            style={{ strokeDashoffset: 0 }}
          />
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-coral)" />
              <stop offset="100%" stopColor="var(--color-teal)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Central Score Badge */}
        <div 
          className={`relative z-20 flex items-center justify-center font-jetbrains font-bold rounded-full bg-ink border border-white/10 text-white shadow-lg ${
            badgeSizes[size]
          } ${
            score >= 85 
              ? 'text-teal border-teal/20 shadow-[0_0_12px_rgba(62,217,196,0.2)]' 
              : score >= 70 
              ? 'text-gold border-gold/20 shadow-[0_0_12px_rgba(242,193,78,0.2)]' 
              : 'text-gray-300 border-gray-500/20'
          }`}
        >
          {score}%
        </div>
      </div>

      {/* Right Node (Sponsor) */}
      <div 
        className={`relative z-10 flex items-center justify-center rounded-full bg-surface border-teal text-teal shadow-[0_0_15px_rgba(62,217,196,0.15)] ${circleSizes[size]} ${
          animate ? 'animate-float' : ''
        }`}
        style={{ animationDelay: '1.5s' }}
      >
        {rightIcon || defaultRight}
        
        {/* Decorative ambient pulse */}
        <span className="absolute inset-0 rounded-full bg-teal/5 animate-ping opacity-75" />
      </div>
    </div>
  );
};
