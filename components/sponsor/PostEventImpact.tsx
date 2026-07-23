import React from 'react';
import { BarChart3, TrendingUp, Users } from '@/lib/lucide-react-stub';

export const PostEventImpact = ({ events }: { events: {name: string, roi: string}[] }) => {
  return (
    <div className="bg-surface/50 border border-white/10 rounded-2xl p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-lg text-white font-sora">Post-Event Impact</h3>
        <BarChart3 className="text-teal" size={24} />
      </div>
      
      <p className="text-sm text-gray-400 mb-6">
        Histori metrik performa aktivasi merek dari acara-acara yang disponsori sebelumnya.
      </p>
      
      <div className="space-y-4">
        {events.map((event, idx) => (
          <div key={idx} className="bg-white/5 border border-white/5 rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="font-medium text-white mb-1">{event.name}</p>
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span className="flex items-center gap-1"><Users size={12} /> 5K+ Attendees</span>
                <span className="flex items-center gap-1 text-teal"><TrendingUp size={12} /> Positive Lift</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400 mb-1">Est. ROI</p>
              <p className="font-jetbrains font-bold text-teal">{event.roi}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
