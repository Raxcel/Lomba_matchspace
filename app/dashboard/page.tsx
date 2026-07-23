import React from 'react';
import { sponsors } from '../../lib/mockData';
import { SponsorCard } from '../../components/dashboard/SponsorCard';
import { Sparkles, Search, Filter } from '@/lib/lucide-react-stub';

export default function DashboardPage() {
  // Sort sponsors by compatibility score for the dashboard
  const sortedSponsors = [...sponsors].sort((a, b) => b.compatibilityScore - a.compatibilityScore);

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white font-sora">Dashboard Peluang</h1>
          <p className="text-gray-400 mt-1">Temukan sponsor korporat yang paling cocok dengan acara Anda.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Cari sponsor..." 
              className="bg-surface/50 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-coral/50 w-full md:w-64"
            />
          </div>
          <button className="p-2.5 rounded-lg bg-surface/50 border border-white/10 text-gray-400 hover:text-white transition-colors">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* Top Match Highlight */}
      <div className="bg-gradient-to-r from-coral/20 to-teal/10 border border-coral/20 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-coral/10 rounded-full blur-[80px]" />
        
        <div className="w-16 h-16 rounded-full bg-coral/20 flex items-center justify-center shrink-0 border border-coral/30">
          <Sparkles className="text-coral" size={28} />
        </div>
        
        <div className="flex-1 z-10">
          <h2 className="text-xl font-bold text-white mb-2">Rekomendasi Tertinggi: {sortedSponsors[0]?.name}</h2>
          <p className="text-sm text-gray-300">
            Sponsor ini memiliki kecocokan audiens 96% dengan profil acara Anda. Mereka sering mensponsori acara sejenis dan memiliki riwayat respon cepat.
          </p>
        </div>
        
        <div className="z-10 w-full md:w-auto">
          <a href={`/sponsor/${sortedSponsors[0]?.id}`} className="block text-center w-full md:w-auto px-6 py-3 rounded-xl bg-coral text-white font-semibold hover:bg-coral-light transition-colors shadow-lg shadow-coral/30">
            Lihat Detail
          </a>
        </div>
      </div>

      {/* Sponsors Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white">Semua Rekomendasi (Diurutkan berdasarkan Match)</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {sortedSponsors.map((sponsor) => (
            <SponsorCard key={sponsor.id} sponsor={sponsor} />
          ))}
        </div>
      </div>
    </div>
  );
}
