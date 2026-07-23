import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Buat Profil & Kebutuhan',
      description: 'Lengkapi data audiens, kategori industri, budget sponsorship, dan deliverables modular yang Anda cari atau tawarkan.',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      color: 'border-coral/30 text-coral bg-coral-dim',
    },
    {
      number: '02',
      title: 'Lihat Rekomendasi Kecocokan',
      description: 'Algoritma cerdas kami menghitung compatibility score secara instan berdasarkan data relevansi target pasar kedua pihak.',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      color: 'border-teal/30 text-teal bg-teal-dim',
    },
    {
      number: '03',
      title: 'Negosiasi & Kontrak Digital',
      description: 'Sepakati deliverables modular langsung di platform dan tanda tangani kontrak digital resmi yang aman dan berkekuatan hukum.',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      color: 'border-gold/30 text-gold bg-gold-dim',
    },
  ];

  return (
    <section id="cara-kerja" className="relative py-20 md:py-28 bg-ink overflow-hidden border-t border-white/5">
      
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-full -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-teal/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24 space-y-4">
          <Badge variant="verified">Alur Proses</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Bagaimana MatchSpace Bekerja?
          </h2>
          <p className="text-base text-gray-300">
            Hanya butuh 3 langkah mudah untuk mengamankan kemitraan sponsorship yang bernilai tinggi dan tepat sasaran.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative">
          
          {/* Decorative connector lines for large displays */}
          <div className="hidden md:block absolute top-1/4 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-coral/20 via-teal/20 to-gold/20 z-0" />

          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
              
              {/* Step Icon & Number */}
              <div className="mb-6 relative">
                
                {/* Circle Number Badge */}
                <span className="absolute -top-2 -right-2 flex items-center justify-center w-6 h-6 rounded-full bg-ink border border-white/10 text-[10px] font-bold font-jetbrains text-white shadow-md">
                  {step.number}
                </span>

                {/* Main Icon Circle */}
                <div className={`w-16 h-16 rounded-full flex items-center justify-center border transition-all duration-500 group-hover:scale-110 ${step.color} shadow-lg`}>
                  {step.icon}
                </div>

              </div>

              {/* Card Container for Text */}
              <Card variant="default" className="p-6 md:p-8 flex flex-col flex-1 min-h-[220px] justify-between border-white/5 hover:border-white/10 transition-all duration-300">
                <div className="space-y-3">
                  <h3 className="font-sora font-semibold text-lg text-white group-hover:text-coral transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed font-inter">
                    {step.description}
                  </p>
                </div>
              </Card>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};
