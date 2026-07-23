import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { sponsors } from '../../../lib/mockData';
import { CompatibilityBreakdown } from '../../../components/sponsor/CompatibilityBreakdown';
import { VerifiedTrustProfile } from '../../../components/sponsor/VerifiedTrustProfile';
import { PostEventImpact } from '../../../components/sponsor/PostEventImpact';
import { ArrowLeft, Building2, Globe, MessageSquare } from '@/lib/lucide-react-stub';

export default async function SponsorProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sponsor = sponsors.find(s => s.id === id);
  
  if (!sponsor) {
    notFound();
  }

  return (
    <div className="bg-ink min-h-screen text-white">
      {/* Navbar Minimal */}
      <nav className="border-b border-white/10 bg-surface/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={20} />
            Kembali ke Dashboard
          </Link>
          <div className="font-sora font-bold text-xl"><span className="text-coral">Match</span>Space</div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-8 md:py-12 animate-fade-in-up">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-surface to-surface/50 border border-white/10 rounded-3xl p-8 mb-8 flex flex-col md:flex-row gap-8 items-start md:items-center relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-coral/20 rounded-full blur-[100px] pointer-events-none" />
          
          <img src={sponsor.logoUrl} alt={sponsor.name} className="w-24 h-24 md:w-32 md:h-32 rounded-2xl border-2 border-white/20 shadow-xl" />
          
          <div className="flex-1 z-10">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h1 className="text-3xl md:text-4xl font-bold font-sora">{sponsor.name}</h1>
              <span className="bg-teal/20 text-teal border border-teal/30 px-3 py-1 rounded-full text-xs font-semibold">
                Actively Sponsoring
              </span>
            </div>
            
            <p className="text-gray-400 text-lg mb-4 max-w-2xl">{sponsor.description}</p>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300">
              <span className="flex items-center gap-1.5"><Building2 size={16} className="text-gray-500" /> {sponsor.industry}</span>
              <span className="flex items-center gap-1.5"><Globe size={16} className="text-gray-500" /> Nasional</span>
            </div>
          </div>
          
          <div className="z-10 w-full md:w-auto shrink-0 flex flex-col gap-3">
            <Link href={`/negotiation/${sponsor.id}`} className="w-full md:w-auto px-8 py-3.5 bg-coral hover:bg-coral-light text-white font-semibold rounded-xl text-center shadow-lg shadow-coral/20 transition-all flex items-center justify-center gap-2">
              <MessageSquare size={18} />
              Ajukan Proposal
            </Link>
          </div>
        </div>

        {/* 3-Column Grid Layout for Data */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <CompatibilityBreakdown score={sponsor.compatibilityScore} />
          </div>
          <div className="md:col-span-1">
            <VerifiedTrustProfile trustScore={sponsor.trustScore} badges={sponsor.verifiedBadges} />
          </div>
          <div className="md:col-span-1">
            <PostEventImpact events={sponsor.recentEvents} />
          </div>
        </div>
      </main>
    </div>
  );
}
