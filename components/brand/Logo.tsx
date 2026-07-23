import React from 'react';
import Link from 'next/link';
import { ScoreNode } from '../ui/ScoreNode';

interface LogoProps {
  variant?: 'full' | 'mark' | 'wordmark';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  className = '',
}) => {
  const logoMark = (
    <div className="flex items-center">
      {/* Icon size: small ScoreNode without float animation for logo stability */}
      <ScoreNode
        score={88}
        size="sm"
        animate={false}
        className="scale-90"
        leftIcon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        }
        rightIcon={
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
      />
    </div>
  );

  const wordmark = (
    <span className="font-sora font-extrabold text-xl tracking-tight text-white select-none">
      Match<span className="text-coral">Space</span>
    </span>
  );

  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 hover:opacity-95 transition-opacity ${className}`}>
      {variant !== 'wordmark' && logoMark}
      {variant !== 'mark' && wordmark}
    </Link>
  );
};
