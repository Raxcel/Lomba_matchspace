import React from 'react';
import { Target, Users, Coins, Tag } from '@/lib/lucide-react-stub';

export const CompatibilityBreakdown = ({ score }: { score: number }) => {
  return (
    <div className="bg-surface/50 border border-white/10 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-lg text-white font-sora">Compatibility Breakdown</h3>
        <div className="bg-coral/20 px-3 py-1 rounded-lg border border-coral/30">
          <span className="text-coral font-bold font-jetbrains">{score}% Total Match</span>
        </div>
      </div>
      
      <div className="space-y-5">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center border border-teal/20 shrink-0">
            <Users className="text-teal" size={20} />
          </div>
          <div className="flex-1">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-300">Target Audiens</span>
              <span className="text-white font-semibold">96%</span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-teal rounded-full" style={{ width: '96%' }} />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-coral/10 flex items-center justify-center border border-coral/20 shrink-0">
            <Coins className="text-coral" size={20} />
          </div>
          <div className="flex-1">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-300">Kesesuaian Anggaran</span>
              <span className="text-white font-semibold">85%</span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-coral rounded-full" style={{ width: '85%' }} />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center border border-gold/20 shrink-0">
            <Target className="text-gold" size={20} />
          </div>
          <div className="flex-1">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-300">Skala & Objektif Acara</span>
              <span className="text-white font-semibold">88%</span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-gold rounded-full" style={{ width: '88%' }} />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20 shrink-0">
            <Tag className="text-blue-500" size={20} />
          </div>
          <div className="flex-1">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-300">Kategori Industri</span>
              <span className="text-white font-semibold">80%</span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: '80%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
