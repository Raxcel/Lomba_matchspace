import React from 'react';
import { Logo } from '../brand/Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-ink-light border-t border-white/5 py-12 md:py-20 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 md:pb-16 border-b border-white/5">
          
          {/* Brand Info Column */}
          <div className="md:col-span-4 space-y-6">
            <Logo />
            <p className="text-sm text-gray-300 font-inter leading-relaxed max-w-sm">
              Platform B2B berbasis kecocokan data (compatibility score) yang menyederhanakan kemitraan sponsorship antara penyelenggara acara dan sponsor korporasi di Indonesia.
            </p>
            {/* Social media links placeholders */}
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-coral hover:border-coral transition-colors" aria-label="LinkedIn">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-coral hover:border-coral transition-colors" aria-label="Twitter">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-coral hover:border-coral transition-colors" aria-label="Instagram">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeWidth="2" />
                  <path strokeWidth="2" d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            
            {/* Platform Column */}
            <div className="space-y-4">
              <h4 className="font-sora font-semibold text-sm text-white tracking-wider uppercase">Platform</h4>
              <ul className="space-y-2.5 text-xs text-gray-300">
                <li><a href="#cara-kerja" className="hover:text-coral transition-colors">Cara Kerja</a></li>
                <li><a href="#fitur" className="hover:text-coral transition-colors">Fitur Unggulan</a></li>
                <li><a href="#" className="hover:text-coral transition-colors">Keamanan Profil</a></li>
                <li><a href="#" className="hover:text-coral transition-colors">B2B Dashboard</a></li>
              </ul>
            </div>

            {/* Resources Column */}
            <div className="space-y-4">
              <h4 className="font-sora font-semibold text-sm text-white tracking-wider uppercase">Resources</h4>
              <ul className="space-y-2.5 text-xs text-gray-300">
                <li><a href="#" className="hover:text-coral transition-colors">Panduan Sponsor</a></li>
                <li><a href="#" className="hover:text-coral transition-colors">Template Kontrak</a></li>
                <li><a href="#" className="hover:text-coral transition-colors">Studi Kasus ROI</a></li>
                <li><a href="#" className="hover:text-coral transition-colors">Hubungi Bantuan</a></li>
              </ul>
            </div>

            {/* Company Column */}
            <div className="space-y-4">
              <h4 className="font-sora font-semibold text-sm text-white tracking-wider uppercase">Company</h4>
              <ul className="space-y-2.5 text-xs text-gray-300">
                <li><a href="#" className="hover:text-coral transition-colors">Tentang Kami</a></li>
                <li><a href="#" className="hover:text-coral transition-colors">Karier</a></li>
                <li><a href="#" className="hover:text-coral transition-colors">Press Kit</a></li>
                <li><a href="#" className="hover:text-coral transition-colors">Mitra Asosiasi</a></li>
              </ul>
            </div>

            {/* Legal Column */}
            <div className="space-y-4">
              <h4 className="font-sora font-semibold text-sm text-white tracking-wider uppercase">Legal</h4>
              <ul className="space-y-2.5 text-xs text-gray-300">
                <li><a href="#" className="hover:text-coral transition-colors">Syarat Ketentuan</a></li>
                <li><a href="#" className="hover:text-coral transition-colors">Kebijakan Privasi</a></li>
                <li><a href="#" className="hover:text-coral transition-colors">Lisensi Kontrak</a></li>
                <li><a href="#" className="hover:text-coral transition-colors">Kepatuhan Hukum</a></li>
              </ul>
            </div>

          </div>

        </div>

        {/* Footer Bottom copyright & info */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} MatchSpace. All rights reserved.</p>
          <p className="flex items-center gap-1.5 mt-2 sm:mt-0">
            Dibuat di Indonesia dengan 
            <svg className="w-3.5 h-3.5 text-coral fill-current animate-pulse" viewBox="0 0 20 20">
              <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
            </svg>
            untuk ekosistem MICE nasional.
          </p>
        </div>

      </div>
    </footer>
  );
};
