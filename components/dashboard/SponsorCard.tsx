import React from 'react';
import Link from 'next/link';
import { Sponsor } from '../../lib/mockData';
import { ShieldCheck, TrendingUp, Building2, ChevronRight } from '@/lib/lucide-react-stub';

export const SponsorCard = ({ sponsor }: { sponsor: Sponsor }) => {
  return (
    <div className="bg-surface/50 border border-white/10 rounded-2xl p-6 hover:bg-surface/80 transition-all hover:shadow-glow-coral group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <img src={sponsor.logoUrl} alt={sponsor.name} className="w-14 h-14 rounded-xl border border-white/20" />
          <div>
            <h3 className="font-sora font-semibold text-lg text-white">{sponsor.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-gray-400 flex items-center gap-1">
                <Building2 size={12} /> {sponsor.industry}
              </span>
              <span className="w-1 h-1 bg-gray-600 rounded-full" />
              <span className="text-xs text-coral flex items-center gap-1 font-medium">
                <ShieldCheck size={14} /> Terverifikasi
              </span>
            </div>
          </div>
        </div>
        
        {/* Compatibility Badge */}
        <div className="bg-coral/10 border border-coral/30 px-3 py-1.5 rounded-full flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-coral animate-pulse" />
          <span className="text-sm font-bold text-coral">{sponsor.compatibilityScore}% Match</span>
        </div>
      </div>
      
      <p className="text-sm text-gray-400 mb-6 line-clamp-2">
        {sponsor.description}
      </p>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white/5 p-3 rounded-lg border border-white/5">
          <p className="text-xs text-gray-500 mb-1">Anggaran Tersedia</p>
          <p className="text-sm font-medium text-white">
            Rp {(sponsor.budgetRange.min / 1000000).toFixed(0)}Jt - Rp {(sponsor.budgetRange.max / 1000000).toFixed(0)}Jt
          </p>
        </div>
        <div className="bg-white/5 p-3 rounded-lg border border-white/5">
          <p className="text-xs text-gray-500 mb-1">Reputasi / Trust Score</p>
          <div className="flex items-center gap-1">
            <span className="text-sm font-medium text-white">{sponsor.trustScore}/5.0</span>
            <span className="text-gold">★</span>
          </div>
        </div>
      </div>
      
      <Link href={`/sponsor/${sponsor.id}`} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-coral/20 text-white font-medium transition-colors border border-white/10 hover:border-coral/30">
        Lihat Detail & Mulai Pendekatan
        <ChevronRight size={16} />
      </Link>
    </div>
  );
};
