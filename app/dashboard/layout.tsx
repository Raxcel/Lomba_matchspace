import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, Target, MessageSquare, Settings, LogOut } from '@/lib/lucide-react-stub';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ink flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-surface/50 backdrop-blur-xl hidden md:flex flex-col">
        <div className="p-6">
          <Link href="/" className="text-xl font-bold font-sora text-white flex items-center gap-2">
            <span className="text-coral">Match</span>Space
          </Link>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-coral/10 text-coral font-medium border border-coral/20">
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
          <Link href="/dashboard/matches" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
            <Target size={20} />
            Peluang Sponsor
          </Link>
          <Link href="/dashboard/messages" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
            <MessageSquare size={20} />
            Negosiasi
          </Link>
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
            <Settings size={20} />
            Pengaturan
          </Link>
        </nav>
        
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-white">EO</div>
            <div>
              <p className="text-sm font-medium text-white">BEM Universitas</p>
              <p className="text-xs text-gray-400">Event Organizer</p>
            </div>
          </div>
          <button className="flex items-center gap-3 w-full px-3 py-2 text-sm text-gray-400 hover:text-red-400 transition-colors">
            <LogOut size={16} />
            Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 md:p-8 max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
