import React from 'react';

export const StatsStrip: React.FC = () => {
  const stats = [
    {
      value: 'Rp11,82 T',
      label: 'Perputaran Ekonomi MICE 2025',
      desc: 'Potensi pasar industri event nasional.',
    },
    {
      value: '87%',
      label: 'Cari Sponsor Lebih Cepat',
      desc: 'Penyelenggara menghemat waktu matching.',
    },
    {
      value: '15+',
      label: 'Asosiasi Industri Mitra',
      desc: 'Terhubung dengan jaringan MICE resmi.',
    },
  ];

  return (
    <section className="relative py-12 md:py-16 bg-surface border-y border-white/5 overflow-hidden">
      
      {/* Decorative ambient elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(255,107,74,0.02),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 items-center">
          
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left px-6 md:border-r last:border-0 border-white/10">
              
              {/* Stat Number */}
              <span className="font-jetbrains font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-none mb-3 bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                {stat.value}
              </span>

              {/* Stat Label */}
              <span className="font-sora font-semibold text-sm sm:text-base text-coral tracking-wide mb-1">
                {stat.label}
              </span>

              {/* Stat Description */}
              <span className="text-xs text-gray-400 font-inter">
                {stat.desc}
              </span>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};
