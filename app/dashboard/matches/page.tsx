import React from 'react';
import Link from 'next/link';
import { sponsors } from '../../../lib/mockData';
import { SponsorCard } from '../../../components/dashboard/SponsorCard';

export default function MatchesPage() {
  const sortedSponsors = [...sponsors].sort((a, b) => b.compatibilityScore - a.compatibilityScore);

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-bold text-white font-sora">Peluang Sponsor</h1>
        <p className="text-gray-400 mt-1">Semua sponsor korporat yang tersedia dan cocok dengan profil acara Anda.</p>
      </div>

      {/* Filter Tags */}
      <div className="flex flex-wrap gap-2">
        {['Semua', 'Teknologi', 'Perbankan/Fintech', 'FMCG', 'Telekomunikasi', 'Otomotif'].map((tag, idx) => (
          <button
            key={tag}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
              idx === 0
                ? 'bg-coral/10 text-coral border-coral/30'
                : 'bg-white/5 text-gray-400 border-white/10 hover:text-white hover:border-white/30'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Sponsor Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sortedSponsors.map((sponsor) => (
          <SponsorCard key={sponsor.id} sponsor={sponsor} />
        ))}
      </div>
    </div>
  );
}
