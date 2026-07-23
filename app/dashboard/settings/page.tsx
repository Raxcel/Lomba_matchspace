"use client";

import React, { useState } from 'react';

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState({
    orgName: 'BEM Universitas Bakrie',
    email: 'bem@bakrie.ac.id',
    phone: '081234567890',
    category: 'Panitia Kampus',
    description: 'Badan Eksekutif Mahasiswa Universitas Bakrie yang aktif menyelenggarakan berbagai acara kampus dan komunitas.',
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-bold text-white font-sora">Pengaturan</h1>
        <p className="text-gray-400 mt-1">Kelola profil dan preferensi akun Anda.</p>
      </div>

      {/* Success Banner */}
      {saved && (
        <div className="bg-teal/10 border border-teal/30 p-4 rounded-xl text-teal text-sm font-medium flex items-center gap-2 animate-fade-in-up">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
          Perubahan berhasil disimpan!
        </div>
      )}

      {/* Profile Settings */}
      <div className="bg-surface/50 border border-white/10 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-6">Profil Organisasi</h2>
        
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Nama Organisasi</label>
              <input
                type="text"
                value={profile.orgName}
                onChange={(e) => setProfile({ ...profile, orgName: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-coral/50 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Kategori</label>
              <select
                value={profile.category}
                onChange={(e) => setProfile({ ...profile, category: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-coral/50 transition-colors appearance-none"
              >
                <option value="Panitia Kampus">Panitia Kampus</option>
                <option value="Event Organizer">Event Organizer</option>
                <option value="Komunitas">Komunitas</option>
                <option value="Asosiasi">Asosiasi</option>
                <option value="Lembaga MICE">Lembaga MICE</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-coral/50 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Nomor Telepon</label>
              <input
                type="tel"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-coral/50 transition-colors"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Deskripsi Organisasi</label>
            <textarea
              value={profile.description}
              onChange={(e) => setProfile({ ...profile, description: e.target.value })}
              rows={3}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-coral/50 transition-colors resize-none"
            />
          </div>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="bg-surface/50 border border-white/10 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-6">Notifikasi</h2>
        <div className="space-y-4">
          {[
            { label: 'Email notifikasi match baru', desc: 'Dikirim setiap ada sponsor yang cocok dengan acara Anda' },
            { label: 'Notifikasi pesan masuk', desc: 'Pemberitahuan ketika ada pesan dari sponsor' },
            { label: 'Laporan mingguan', desc: 'Ringkasan aktivitas dan performa acara Anda' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
              <div>
                <p className="text-sm font-medium text-white">{item.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked={idx < 2} />
                <div className="w-11 h-6 bg-white/10 rounded-full peer-checked:bg-coral peer-focus:outline-none transition-colors after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="px-8 py-3 bg-coral text-white font-semibold rounded-xl hover:bg-coral-light transition-colors shadow-lg shadow-coral/20"
        >
          Simpan Perubahan
        </button>
      </div>
    </div>
  );
}
