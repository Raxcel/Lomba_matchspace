import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

export const FeaturesSection: React.FC = () => {
  const features = [
    {
      title: 'Data-Driven Compatibility Score',
      description: 'Algoritma pencocokan pintar menganalisis target audiens, kategori industri, budget sponsorship, dan skala acara untuk menghasilkan skor persentase akurasi tinggi.',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      badge: 'Utama',
      gridClass: 'lg:col-span-12',
      colorClass: 'text-coral border-coral/20 bg-coral-dim/10',
    },
    {
      title: 'Verified Trust Profile',
      description: 'Verifikasi multi-tahap bagi penyelenggara event dan korporasi untuk memastikan keaslian data, reputasi, dan legalitas badan usaha.',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      badge: 'Keamanan',
      gridClass: 'lg:col-span-6',
      colorClass: 'text-teal border-teal/20 bg-teal-dim/10',
    },
    {
      title: 'Smart Sponsorship Package',
      description: 'Penyusunan penawaran secara modular (Platinum, Gold, Silver, hingga in-kind) yang memudahkan sponsor memilih opsi deliverable sesuai strategi mereka.',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m-8-4V7l8 4m0 0v10" />
        </svg>
      ),
      badge: 'Fleksibel',
      gridClass: 'lg:col-span-6',
      colorClass: 'text-gold border-gold/20 bg-gold-dim/10',
    },
    {
      title: 'In-App Negotiation & Digital Contract',
      description: 'Negosiasikan poin-poin kesepakatan secara instan dan buat kontrak digital legal terenkripsi yang langsung dapat ditandatangani di platform.',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
      ),
      badge: 'Legalitas',
      gridClass: 'lg:col-span-6',
      colorClass: 'text-coral border-coral/20 bg-coral-dim/10',
    },
    {
      title: 'Post-Event Impact Dashboard',
      description: 'Analisis Return on Investment (ROI) pasca-acara yang komprehensif, mengukur jangkauan media sosial, impresi on-site, dan engagement audiens.',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      badge: 'Analitik',
      gridClass: 'lg:col-span-6',
      colorClass: 'text-teal border-teal/20 bg-teal-dim/10',
    },
  ];

  return (
    <section id="fitur" className="relative py-20 md:py-28 bg-ink overflow-hidden border-t border-white/5">
      
      {/* Ambient gradient */}
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-coral/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24 space-y-4">
          <Badge variant="verified">Fitur Unggulan</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Fitur Cerdas untuk Kolaborasi Sponsorship
          </h2>
          <p className="text-base text-gray-300">
            Didesain khusus untuk menyederhanakan siklus sponsorship dari pencarian hingga pelaporan dampak investasi.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          
          {features.map((feature, idx) => (
            <Card
              key={idx}
              variant="default"
              className={`${feature.gridClass} p-6 md:p-8 flex flex-col justify-between border-white/5 hover:border-white/10 transition-all duration-300 group`}
            >
              
              <div>
                {/* Feature Header */}
                <div className="flex justify-between items-center mb-6">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center border ${feature.colorClass} shadow-inner`}>
                    {feature.icon}
                  </div>
                  <Badge variant="default" className="bg-white/5 border-white/5 text-gray-400 font-jetbrains">
                    {feature.badge}
                  </Badge>
                </div>

                {/* Feature Info */}
                <div className="space-y-3">
                  <h3 className="font-sora font-semibold text-lg md:text-xl text-white group-hover:text-coral transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed font-inter">
                    {feature.description}
                  </p>
                </div>
              </div>

              {/* Decorative Arrow indicator at card bottom for premium feel */}
              <div className="flex items-center gap-2 mt-6 text-xs text-gray-400 group-hover:text-white transition-colors duration-300">
                <span>Pelajari lebih lanjut</span>
                <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </div>

            </Card>
          ))}

        </div>

      </div>
    </section>
  );
};
