import React from 'react';
import { ShieldCheck, Star } from '@/lib/lucide-react-stub';

export const VerifiedTrustProfile = ({ trustScore, badges }: { trustScore: number, badges: string[] }) => {
  return (
    <div className="bg-surface/50 border border-white/10 rounded-2xl p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-lg text-white font-sora">Verified Trust Profile</h3>
        <ShieldCheck className="text-coral" size={24} />
      </div>
      
      <div className="flex items-center gap-4 mb-6">
        <div className="text-5xl font-bold text-white font-jetbrains">{trustScore}</div>
        <div>
          <div className="flex gap-1 mb-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={18} className={star <= Math.floor(trustScore) ? 'text-gold fill-gold' : 'text-gray-600'} />
            ))}
          </div>
          <p className="text-sm text-gray-400">Berdasarkan 45+ penilaian EO</p>
        </div>
      </div>
      
      <hr className="border-white/10 mb-6" />
      
      <div>
        <h4 className="text-sm font-medium text-gray-300 mb-3">Lencana Kredibilitas</h4>
        <div className="flex flex-wrap gap-2">
          {badges.map((badge, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-2">
              <ShieldCheck size={14} className="text-teal" />
              <span className="text-xs font-medium text-white">{badge}</span>
            </div>
          ))}
          <div className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-2">
            <span className="text-xs font-medium text-gray-400">Identity Verified (KTP/NIB)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
