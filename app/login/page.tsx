"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const DUMMY_CREDENTIALS = {
  username: 'doni',
  password: '123',
};

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // If already logged in (via sessionStorage or cookie), skip to dashboard
    if (typeof window !== 'undefined') {
      const ssAuth = sessionStorage.getItem('ms_auth') === 'true';
      const cookieAuth = document.cookie.split(';').some((c) => c.trim() === 'ms_auth=true');
      if (ssAuth || cookieAuth) {
        router.replace('/dashboard');
      }
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate a brief async delay for realistic feel
    await new Promise((r) => setTimeout(r, 800));

    if (
      formData.username === DUMMY_CREDENTIALS.username &&
      formData.password === DUMMY_CREDENTIALS.password
    ) {
      sessionStorage.setItem('ms_auth', 'true');
      // Set cookie so the middleware can protect routes server-side
      document.cookie = 'ms_auth=true; path=/; samesite=lax';
      router.push('/dashboard');
    } else {
      setIsLoading(false);
      setError('Username atau password salah. Silakan coba lagi.');
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16 relative overflow-hidden" style={{ background: 'var(--color-ink)' }}>
      {/* Ambient background blobs */}
      <div
        style={{
          position: 'absolute', top: '-80px', left: '-80px',
          width: '400px', height: '400px',
          background: 'radial-gradient(circle, rgba(255,107,74,0.18) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute', bottom: '-80px', right: '-80px',
          width: '400px', height: '400px',
          background: 'radial-gradient(circle, rgba(62,217,196,0.14) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        className="animate-fade-in-up"
        style={{
          width: '100%',
          maxWidth: '440px',
          background: 'rgba(22, 27, 46, 0.80)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.10)',
          borderRadius: '24px',
          padding: '40px 36px',
          boxShadow: '0 32px 64px rgba(0,0,0,0.5)',
          position: 'relative',
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div
            style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              width: '56px', height: '56px', borderRadius: '16px',
              background: 'linear-gradient(135deg, var(--color-coral), #FF9A76)',
              marginBottom: '16px',
              boxShadow: '0 8px 24px rgba(255,107,74,0.35)',
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <h1 style={{ fontFamily: 'var(--font-sora)', fontSize: '26px', fontWeight: 700, color: '#fff', margin: '0 0 6px' }}>
            Selamat Datang
          </h1>
          <p style={{ color: 'var(--color-gray-400)', fontSize: '14px', margin: 0 }}>
            Masuk ke akun <span style={{ color: 'var(--color-coral)', fontWeight: 600 }}>MatchSpace</span> Anda
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div
            style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              background: 'rgba(255, 107, 74, 0.12)',
              border: '1px solid rgba(255, 107, 74, 0.35)',
              borderRadius: '12px',
              padding: '12px 16px',
              marginBottom: '24px',
              animation: 'fade-in-up 0.3s ease both',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-coral)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span style={{ color: 'var(--color-coral)', fontSize: '13.5px', fontWeight: 500 }}>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Username */}
          <div>
            <label
              htmlFor="username"
              style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: 'var(--color-gray-300)', marginBottom: '8px' }}
            >
              Username
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
                color: 'var(--color-gray-400)',
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              <input
                id="username"
                type="text"
                required
                autoComplete="username"
                value={formData.username}
                onChange={(e) => { setFormData({ ...formData, username: e.target.value }); setError(''); }}
                placeholder="Masukkan username"
                style={{
                  width: '100%',
                  paddingLeft: '42px', paddingRight: '16px',
                  paddingTop: '12px', paddingBottom: '12px',
                  background: 'rgba(255,255,255,0.05)',
                  border: error ? '1px solid rgba(255,107,74,0.5)' : '1px solid rgba(255,255,255,0.10)',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '14.5px',
                  outline: 'none',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  boxSizing: 'border-box',
                }}
                onFocus={(e) => { e.target.style.borderColor = 'rgba(255,107,74,0.6)'; e.target.style.boxShadow = '0 0 0 3px rgba(255,107,74,0.1)'; }}
                onBlur={(e) => { e.target.style.borderColor = error ? 'rgba(255,107,74,0.5)' : 'rgba(255,255,255,0.10)'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: 'var(--color-gray-300)', marginBottom: '8px' }}
            >
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
                color: 'var(--color-gray-400)',
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </span>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={formData.password}
                onChange={(e) => { setFormData({ ...formData, password: e.target.value }); setError(''); }}
                placeholder="Masukkan password"
                style={{
                  width: '100%',
                  paddingLeft: '42px', paddingRight: '48px',
                  paddingTop: '12px', paddingBottom: '12px',
                  background: 'rgba(255,255,255,0.05)',
                  border: error ? '1px solid rgba(255,107,74,0.5)' : '1px solid rgba(255,255,255,0.10)',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '14.5px',
                  outline: 'none',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  boxSizing: 'border-box',
                }}
                onFocus={(e) => { e.target.style.borderColor = 'rgba(255,107,74,0.6)'; e.target.style.boxShadow = '0 0 0 3px rgba(255,107,74,0.1)'; }}
                onBlur={(e) => { e.target.style.borderColor = error ? 'rgba(255,107,74,0.5)' : 'rgba(255,255,255,0.10)'; e.target.style.boxShadow = 'none'; }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'var(--color-gray-400)', padding: '4px',
                  display: 'flex', alignItems: 'center',
                }}
              >
                {showPassword ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            id="login-submit"
            type="submit"
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '14px',
              borderRadius: '14px',
              fontFamily: 'var(--font-sora)',
              fontSize: '15px',
              fontWeight: 600,
              color: '#fff',
              background: isLoading
                ? 'rgba(255,107,74,0.5)'
                : 'linear-gradient(135deg, var(--color-coral) 0%, #FF9A76 100%)',
              border: 'none',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              boxShadow: isLoading ? 'none' : '0 8px 24px rgba(255,107,74,0.35)',
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              marginTop: '4px',
            }}
          >
            {isLoading ? (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ animation: 'spin 0.8s linear infinite' }}>
                  <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                </svg>
                Memverifikasi...
              </>
            ) : (
              <>
                Masuk
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </>
            )}
          </button>
        </form>

        {/* Hint */}
        <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--color-gray-500)', marginTop: '24px' }}>
          Gunakan akun demo:{' '}
          <span style={{ color: 'var(--color-teal)', fontFamily: 'var(--font-jetbrains)', fontWeight: 600 }}>doni</span>
          {' / '}
          <span style={{ color: 'var(--color-teal)', fontFamily: 'var(--font-jetbrains)', fontWeight: 600 }}>123</span>
        </p>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
