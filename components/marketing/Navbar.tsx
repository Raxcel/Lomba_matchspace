'use strict';
'use client';

import React, { useState, useEffect } from 'react';
import { Logo } from '../brand/Logo';
import { Button } from '../ui/Button';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-ink/80 backdrop-blur-md border-b border-border py-4 shadow-lg' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Logo />

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#penyelenggara" className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200">
              Untuk Penyelenggara
            </a>
            <a href="#sponsor" className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200">
              Untuk Sponsor
            </a>
            <a href="#cara-kerja" className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200">
              Cara Kerja
            </a>
            <a href="#harga" className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200">
              Harga
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a href="/login" className="text-sm font-semibold text-gray-300 hover:text-white transition-colors duration-200">
              Masuk
            </a>
            <a href="/register">
              <Button variant="primary" size="sm">
                Mulai gratis
              </Button>
            </a>
          </div>

          {/* Mobile hamburger button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-ink-light border-b border-border px-4 pt-4 pb-6 space-y-4 shadow-2xl animate-scale-in">
          <nav className="flex flex-col gap-4">
            <a
              href="#penyelenggara"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-medium text-gray-300 hover:text-white py-2 border-b border-white/5"
            >
              Untuk Penyelenggara
            </a>
            <a
              href="#sponsor"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-medium text-gray-300 hover:text-white py-2 border-b border-white/5"
            >
              Untuk Sponsor
            </a>
            <a
              href="#cara-kerja"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-medium text-gray-300 hover:text-white py-2 border-b border-white/5"
            >
              Cara Kerja
            </a>
            <a
              href="#harga"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-medium text-gray-300 hover:text-white py-2 border-b border-white/5"
            >
              Harga
            </a>
          </nav>
          <div className="flex flex-col gap-3 pt-2">
            <a
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-center text-sm font-semibold text-gray-300 hover:text-white py-2"
            >
              Masuk
            </a>
            <a href="/register" onClick={() => setIsMobileMenuOpen(false)}>
              <Button variant="primary" className="w-full">
                Mulai gratis
              </Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
