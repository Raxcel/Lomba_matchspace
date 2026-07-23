"use client";

import React, { useState } from 'react';
import { Send, FileText, CheckCircle2 } from '@/lib/lucide-react-stub';

export const NegotiationChat = ({ currentTotal }: { currentTotal: number }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Halo! Kami sangat tertarik dengan profil acara Anda.", sender: 'sponsor', time: '10:00 AM' },
    { id: 2, text: "Terima kasih! Kami melihat ada kecocokan tinggi dengan target audiens Anda. Apakah ada modul spesifik yang ingin difokuskan?", sender: 'eo', time: '10:15 AM' }
  ]);
  const [input, setInput] = useState('');
  const [contractGenerated, setContractGenerated] = useState(false);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), text: input, sender: 'eo', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }]);
    setInput('');
  };

  return (
    <div className="bg-surface/50 border border-white/10 rounded-2xl flex flex-col h-[600px] overflow-hidden">
      <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
        <div>
          <h3 className="font-semibold text-white">Negosiasi Langsung</h3>
          <p className="text-xs text-green-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span> Online
          </p>
        </div>
        {currentTotal > 0 && (
          <button 
            onClick={() => setContractGenerated(true)}
            className="px-4 py-2 bg-coral text-white text-sm font-semibold rounded-lg hover:bg-coral-light transition-colors"
          >
            Ajukan Kontrak (Rp {(currentTotal / 1000000).toFixed(1)} Juta)
          </button>
        )}
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.sender === 'eo' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[75%] p-3 rounded-xl ${
              msg.sender === 'eo' 
                ? 'bg-coral text-white rounded-tr-sm' 
                : 'bg-white/10 text-gray-200 rounded-tl-sm'
            }`}>
              <p className="text-sm">{msg.text}</p>
              <span className={`text-[10px] mt-1 block ${msg.sender === 'eo' ? 'text-coral-200' : 'text-gray-400'}`}>
                {msg.time}
              </span>
            </div>
          </div>
        ))}
        
        {contractGenerated && (
          <div className="flex justify-center my-4 animate-fade-in-up">
            <div className="bg-teal/10 border border-teal/30 p-4 rounded-xl max-w-sm text-center">
              <div className="w-12 h-12 bg-teal/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <FileText className="text-teal" size={24} />
              </div>
              <h4 className="font-semibold text-white mb-1">Draf Kontrak Dibuat</h4>
              <p className="text-xs text-gray-300 mb-3">Nilai: Rp {(currentTotal / 1000000).toFixed(1)} Juta</p>
              <button className="w-full flex justify-center items-center gap-2 py-2 bg-teal text-white text-sm font-semibold rounded-lg hover:bg-teal-500 transition-colors">
                <CheckCircle2 size={16} /> Tinjau & Tandatangani
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-white/10 bg-black/20">
        <div className="flex items-center gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ketik pesan..." 
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-coral/50"
          />
          <button 
            onClick={sendMessage}
            className="p-3 bg-coral rounded-xl text-white hover:bg-coral-light transition-colors"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
