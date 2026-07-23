"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { sponsors } from '../../../lib/mockData';
import { SmartPackageBuilder } from '../../../components/negotiation/SmartPackageBuilder';
import { NegotiationChat } from '../../../components/negotiation/NegotiationChat';
import { ArrowLeft, CheckCircle } from '@/lib/lucide-react-stub';

export default function NegotiationPage() {
  const params = useParams();
  const id = typeof params?.id === 'string' ? params.id : '';
  const sponsor = sponsors.find(s => s.id === id);
  const [totalValue, setTotalValue] = useState(0);

  if (!sponsor) {
    return <div>Sponsor not found</div>;
  }

  return (
    <div className="bg-ink min-h-screen text-white">
      {/* Navbar Minimal */}
      <nav className="border-b border-white/10 bg-surface/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href={`/sponsor/${id}`} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={20} />
            Kembali ke Profil {sponsor.name}
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400 hidden md:block">Negosiasi Kemitraan:</span>
            <div className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-full flex items-center gap-2">
              <img src={sponsor.logoUrl} alt="" className="w-5 h-5 rounded-full" />
              <span className="text-sm font-semibold">{sponsor.name}</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8 animate-fade-in-up">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-sora text-white mb-2">Smart Sponsorship & Negosiasi</h1>
          <p className="text-gray-400">Pilih modul yang sesuai dan ajukan penawaran langsung ke perwakilan brand.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          
          {/* Left Column: Smart Package Builder */}
          <div className="lg:col-span-5 h-[600px]">
            <SmartPackageBuilder onTotalChange={setTotalValue} />
          </div>

          {/* Right Column: Negotiation Chat */}
          <div className="lg:col-span-7">
            <NegotiationChat currentTotal={totalValue} />
          </div>
          
        </div>
      </main>
    </div>
  );
}
