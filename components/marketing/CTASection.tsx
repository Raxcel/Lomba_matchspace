import React from 'react';
import { Button } from '../ui/Button';

export const CTASection: React.FC = () => {
  return (
    <section className="relative py-20 md:py-28 bg-ink overflow-hidden border-t border-white/5">
      
      {/* Decorative colored glow circles */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-coral/10 blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-teal/10 blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Main CTA Container Card with dynamic gradient border */}
        <div className="relative rounded-2xl p-8 md:p-16 overflow-hidden bg-gradient-to-br from-surface to-ink-light border border-white/10 shadow-2xl">
          
          {/* Subtle Grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6 md:space-y-8">
            
            {/* Title */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight font-sora">
              Siap Menemukan <span className="text-gradient-coral">Match</span> Sponsorship Anda?
            </h2>

            {/* Description */}
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto font-inter">
              Bergabunglah dengan ribuan penyelenggara acara dan brand korporat terkemuka yang telah menyederhanakan proses sponsorship mereka bersama MatchSpace.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2">
              <a href="/register?role=organizer" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full sm:w-auto shadow-lg shadow-coral-dim">
                  Daftarkan Acara (Penyelenggara)
                </Button>
              </a>
              <a href="/register?role=sponsor" className="w-full sm:w-auto">
                <Button variant="teal" size="lg" className="w-full sm:w-auto shadow-lg shadow-teal-dim">
                  Cari Acara (Sponsor Korporat)
                </Button>
              </a>
            </div>

            {/* Highlighted text at footer */}
            <p className="text-xs text-gray-400 font-jetbrains tracking-wider uppercase">
              Tanpa biaya pendaftaran • Mulai dalam 5 menit
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};
