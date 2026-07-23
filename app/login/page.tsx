"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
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
          <h1 className="text-3xl font-bold font-sora mb-3">Login Berhasil!</h1>
          <p className="text-gray-400 mb-8">Selamat datang kembali. Mengarahkan ke dashboard...</p>
          <Link href="/dashboard" className="inline-block px-8 py-3 bg-coral text-white font-semibold rounded-xl hover:bg-coral-light transition-colors shadow-lg shadow-coral/20">
            Masuk ke Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-ink min-h-screen flex items-center justify-center text-white px-4 py-16">
      <div className="max-w-md w-full animate-fade-in-up">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/" className="font-sora font-bold text-3xl inline-block"><span className="text-coral">Match</span>Space</Link>
          <p className="text-gray-400 mt-2">Masuk ke akun Anda untuk melanjutkan.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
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
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Kata Sandi</label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-coral/50 transition-colors"
              placeholder="Masukkan kata sandi"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-400 cursor-pointer">
              <input type="checkbox" className="rounded bg-white/10 border-white/20" />
              Ingat saya
            </label>
            <a href="#" className="text-coral hover:underline">Lupa kata sandi?</a>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl font-semibold text-white bg-coral hover:bg-coral-light shadow-lg shadow-coral/20 transition-all"
          >
            Masuk
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-6">
          Belum punya akun? <Link href="/register" className="text-coral hover:underline font-medium">Daftar sekarang</Link>
        </p>
      </div>
    </div>
  );
}
