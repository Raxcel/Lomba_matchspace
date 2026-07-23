import React from 'react';

export default function MessagesPage() {
  const conversations = [
    { id: 'sp-1', name: 'TechNova Solutions', lastMessage: 'Kami tertarik mensponsori acara Anda!', time: '10:30 AM', unread: 2, avatar: 'TN', status: 'online' },
    { id: 'sp-2', name: 'Bank Nusantara', lastMessage: 'Bisa kirimkan detail paket sponsorshipnya?', time: 'Kemarin', unread: 0, avatar: 'BN', status: 'offline' },
    { id: 'sp-3', name: 'FMCG Global Indo', lastMessage: 'Draf kontrak telah dikirim. Silakan ditinjau.', time: '2 hari lalu', unread: 1, avatar: 'FG', status: 'online' },
  ];

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-bold text-white font-sora">Negosiasi</h1>
        <p className="text-gray-400 mt-1">Kelola percakapan negosiasi dengan sponsor korporat.</p>
      </div>

      <div className="space-y-3">
        {conversations.map((conv) => (
          <a
            key={conv.id}
            href={`/negotiation/${conv.id}`}
            className="flex items-center gap-4 p-4 bg-surface/50 border border-white/10 rounded-xl hover:bg-surface/80 hover:border-coral/20 transition-all group"
          >
            {/* Avatar */}
            <div className="relative shrink-0">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold text-white">
                {conv.avatar}
              </div>
              <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-surface ${conv.status === 'online' ? 'bg-green-400' : 'bg-gray-500'}`} />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-semibold text-white group-hover:text-coral transition-colors">{conv.name}</h3>
                <span className="text-xs text-gray-500">{conv.time}</span>
              </div>
              <p className="text-sm text-gray-400 truncate">{conv.lastMessage}</p>
            </div>

            {/* Unread Badge */}
            {conv.unread > 0 && (
              <div className="w-6 h-6 rounded-full bg-coral flex items-center justify-center text-xs font-bold text-white shrink-0">
                {conv.unread}
              </div>
            )}
          </a>
        ))}
      </div>
    </div>
  );
}
