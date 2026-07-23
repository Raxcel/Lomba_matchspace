import React from 'react';
import { Button } from '../ui/Button';
import { ScoreNode } from '../ui/ScoreNode';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-screen flex items-center bg-ink">
      
      {/* Decorative gradient glow elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-coral/5 blur-[120px] pointer-events-none animate-pulse-glow" style={{ animationDuration: '4s' }} />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-teal/5 blur-[100px] pointer-events-none animate-pulse-glow" style={{ animationDuration: '6s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column - Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6 md:space-y-8 animate-fade-in-up">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-white/5 shadow-md">
              <span className="flex h-2 w-2 rounded-full bg-coral animate-ping" />
              <span className="text-xs font-semibold font-jetbrains text-gray-300 uppercase tracking-widest">
                Platform Sponsorship B2B No.1
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
              Hubungkan Acara Anda Dengan Sponsor <span className="text-gradient-coral">Korporat Terbaik</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-gray-300 max-w-2xl font-inter leading-relaxed">
              MatchSpace mempertemukan penyelenggara event kreatif dengan brand besar secara presisi menggunakan data kecocokan audiens (compatibility score) dan kontrak digital terintegrasi.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a href="/register?role=organizer" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full sm:w-auto shadow-lg shadow-coral-dim">
                  Daftarkan Acara Anda
                </Button>
              </a>
              <a href="/register?role=sponsor" className="w-full sm:w-auto">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Saya Sponsor Korporat
                </Button>
              </a>
            </div>

            {/* Micro proof line */}
            <div className="flex items-center gap-3 text-xs text-gray-400 pt-2">
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full bg-coral/20 border border-coral text-[9px] font-bold flex items-center justify-center text-coral">EV</div>
                <div className="w-6 h-6 rounded-full bg-teal/20 border border-teal text-[9px] font-bold flex items-center justify-center text-teal">SP</div>
                <div className="w-6 h-6 rounded-full bg-gold/20 border border-gold text-[9px] font-bold flex items-center justify-center text-gold">87%</div>
              </div>
              <p>Mencocokkan <span className="text-white font-semibold">1,200+ kolaborasi sponsorship</span> secara real-time</p>
            </div>

          </div>

          {/* Right Column - Premium Visual Match Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <Card variant="glass" className="w-full max-w-[440px] p-6 border-white/10 hover:shadow-glow-coral transition-all duration-500">
              
              {/* Card Header */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-jetbrains uppercase tracking-widest text-gray-400">
                  Real-time Matching simulation
                </span>
                <Badge variant="verified">Terverifikasi</Badge>
              </div>

              {/* Central Matching Connection */}
              <div className="flex justify-center my-6">
                <ScoreNode
                  score={87}
                  size="lg"
                  animate={true}
                  leftIcon={
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  }
                  rightIcon={
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  }
                />
              </div>

              {/* Match Card Details */}
              <div className="space-y-4">
                
                {/* Event Name */}
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-sora font-semibold text-base text-white">Indonesia Digital Summit 2025</h3>
                    <p className="text-xs text-coral">Asosiasi Digital Indonesia</p>
                  </div>
                  <div className="text-right">
                    <h3 className="font-sora font-semibold text-base text-white">Telkomsel</h3>
                    <p className="text-xs text-teal">Telekomunikasi</p>
                  </div>
                </div>

                <hr className="border-white/5" />

                {/* Compatibility Checklist */}
                <div className="space-y-2.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Target Audiens:</span>
                    <span className="font-jetbrains font-medium text-white">Sangat Relevan (96%)</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Kesesuaian Anggaran:</span>
                    <span className="font-jetbrains font-medium text-white">Rp 500jt - Rp 800jt (Sesuai)</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Kategori Kampanye:</span>
                    <span className="font-jetbrains font-medium text-teal">Digital Inovasi</span>
                  </div>
                </div>

                <hr className="border-white/5" />

                {/* Simulated ROI Forecast Badge */}
                <div className="bg-white/5 p-3 rounded-lg border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    <span className="text-xs font-medium text-gray-300">Estimasi ROI Aktivasi</span>
                  </div>
                  <span className="text-xs font-bold font-jetbrains text-teal">+14.2% Brand Lift</span>
                </div>
              </div>

            </Card>
          </div>

        </div>
      </div>
    </section>
  );
};
