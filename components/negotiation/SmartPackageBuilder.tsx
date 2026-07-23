"use client";

import React, { useState } from 'react';
import { sponsorshipPackages } from '../../lib/mockData';
import { Check, Plus } from '@/lib/lucide-react-stub';

export const SmartPackageBuilder = ({ onTotalChange }: { onTotalChange: (total: number) => void }) => {
  const [selectedPackages, setSelectedPackages] = useState<string[]>([]);

  const togglePackage = (id: string, price: number) => {
    let newSelected;
    if (selectedPackages.includes(id)) {
      newSelected = selectedPackages.filter(pId => pId !== id);
    } else {
      newSelected = [...selectedPackages, id];
    }
    
    setSelectedPackages(newSelected);
    
    // Calculate new total
    const newTotal = sponsorshipPackages
      .filter(pkg => newSelected.includes(pkg.id))
      .reduce((sum, pkg) => sum + pkg.price, 0);
      
    onTotalChange(newTotal);
  };

  const total = sponsorshipPackages
      .filter(pkg => selectedPackages.includes(pkg.id))
      .reduce((sum, pkg) => sum + pkg.price, 0);

  return (
    <div className="bg-surface/50 border border-white/10 rounded-2xl p-6 flex flex-col h-full">
      <div className="mb-6">
        <h3 className="font-semibold text-lg text-white font-sora">Smart Package Builder</h3>
        <p className="text-sm text-gray-400 mt-1">Pilih modul sponsorship sesuai kebutuhan dan anggaran Anda.</p>
      </div>

      <div className="space-y-4 flex-1 overflow-y-auto pr-2">
        {sponsorshipPackages.map(pkg => {
          const isSelected = selectedPackages.includes(pkg.id);
          return (
            <div 
              key={pkg.id}
              onClick={() => togglePackage(pkg.id, pkg.price)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                isSelected 
                  ? 'bg-coral/10 border-coral/50 shadow-glow-coral' 
                  : 'bg-white/5 border-white/10 hover:border-white/30'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded flex items-center justify-center ${isSelected ? 'bg-coral' : 'bg-white/10'}`}>
                    {isSelected && <Check size={14} className="text-white" />}
                  </div>
                  <h4 className={`font-semibold ${isSelected ? 'text-white' : 'text-gray-200'}`}>{pkg.name}</h4>
                </div>
                <span className="font-jetbrains text-sm text-teal font-medium">
                  Rp {(pkg.price / 1000000).toFixed(1)} Juta
                </span>
              </div>
              <ul className="pl-7 space-y-1">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="text-xs text-gray-400 flex items-center gap-1.5">
                    <Plus size={10} className="text-gray-500" /> {feature}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-white/10 flex items-end justify-between">
        <div>
          <p className="text-sm text-gray-400 mb-1">Total Nilai Sponsorship</p>
          <p className="text-2xl font-bold text-white font-jetbrains">
            Rp {(total / 1000000).toFixed(1)} <span className="text-lg text-gray-400 font-normal">Juta</span>
          </p>
        </div>
      </div>
    </div>
  );
};
