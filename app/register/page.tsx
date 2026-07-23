"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  const [role, setRole] = useState<'organizer' | 'sponsor'>('organizer');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    phone: '',
    password: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-ink min-h-screen flex items-center justify-center text-white px-4">
        <div className="max-w-md w-full text-center animate-fade-in-up">
          <div className="w-20 h-20 rounded-full bg-teal/20 flex items-center justify-center mx-auto mb-6 border border-teal/30">
            <svg className="w-10 h-10 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
          </div>
          <h1 className="text-3xl font-bold font-sora mb-3">Pendaftaran Berhasil!</h1>
          <p className="text-gray-400 mb-8">Akun {role === 'organizer' ? 'Penyelenggara' : 'Sponsor'} Anda telah berhasil didaftarkan. Silakan mulai menjelajahi platform.</p>
          <Link href="/dashboard" className="inline-block px-8 py-3 bg-coral text-white font-semibold rounded-xl hover:bg-coral-light transition-colors shadow-lg shadow-coral/20">
            Masuk ke Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-ink min-h-screen flex items-center justify-center text-white px-4 py-16">
      <div className="max-w-lg w-full animate-fade-in-up">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/" className="font-sora font-bold text-3xl inline-block"><span className="text-coral">Match</span>Space</Link>
          <p className="text-gray-400 mt-2">Buat akun dan mulai menemukan kemitraan sponsorship.</p>
        </div>

        {/* Role Toggle */}
        <div className="bg-surface/50 border border-white/10 rounded-xl p-1.5 flex mb-8">
          <button
            onClick={() => setRole('organizer')}
            className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all ${role === 'organizer' ? 'bg-coral text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
          >
            Penyelenggara Acara
          </button>
          <button
            onClick={() => setRole('sponsor')}
            className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all ${role === 'sponsor' ? 'bg-teal text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
          >
            Sponsor Korporat
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Nama Lengkap</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-coral/50 transition-colors"
              placeholder="Masukkan nama lengkap"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-coral/50 transition-colors"
              placeholder="email@contoh.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              {role === 'organizer' ? 'Nama Organisasi / Panitia' : 'Nama Perusahaan'}
            </label>
            <input
              type="text"
              required
              value={formData.organization}
              onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
              className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-coral/50 transition-colors"
              placeholder={role === 'organizer' ? 'BEM, EO, Komunitas, dll.' : 'PT. Nama Perusahaan'}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Nomor Telepon</label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-coral/50 transition-colors"
              placeholder="08xxxxxxxxxx"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Kata Sandi</label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-coral/50 transition-colors"
              placeholder="Minimal 8 karakter"
            />
          </div>

          <button
            type="submit"
            className={`w-full py-3.5 rounded-xl font-semibold text-white shadow-lg transition-all ${
              role === 'organizer'
                ? 'bg-coral hover:bg-coral-light shadow-coral/20'
                : 'bg-teal hover:opacity-90 shadow-teal/20'
            }`}
          >
            Daftar sebagai {role === 'organizer' ? 'Penyelenggara' : 'Sponsor'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-6">
          Sudah punya akun? <Link href="/login" className="text-coral hover:underline font-medium">Masuk di sini</Link>
        </p>
      </div>
    </div>
  );
}
