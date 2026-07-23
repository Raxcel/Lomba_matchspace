import { Contract } from '../types';

export const contracts: Contract[] = [
  {
    id: 'ct-001',
    contractNumber: 'MS-2025-001',
    title: 'Sponsorship Agreement - Indonesia Digital Summit 2025',
    eventId: 'ev-001',
    sponsorId: 'sp-001',
    eventName: 'Indonesia Digital Summit 2025',
    sponsorName: 'Telkomsel',
    status: 'draft',
    tier: 'platinum',
    value: 'Rp 500.000.000',
    startDate: '2025-08-01',
    endDate: '2025-09-20',
    paymentMethod: 'Termin 1 (50% DP), Termin 2 (50% Pasca Acara)',
    deliverables: [
      { id: 'del-1', name: 'Logo placement di main stage backdrop & digital signage', completed: false },
      { id: 'del-2', name: 'Booth ukuran 4x4m di area expo utama', completed: false },
      { id: 'del-3', name: '3x Social media posting & Instagram Live takeover', completed: false },
      { id: 'del-4', name: 'Keynote speech slot selama 15 menit oleh Direktur Telkomsel', completed: false },
      { id: 'del-5', name: 'Penyebaran flyer promo Telkomsel di starter pack pengunjung', completed: false }
    ],
    signedByEvent: false,
    signedBySponsor: false
  },
  {
    id: 'ct-002',
    contractNumber: 'MS-2025-002',
    title: 'Sponsorship Agreement - Festival Kreasi Kampus ITB',
    eventId: 'ev-002',
    sponsorId: 'sp-004',
    eventName: 'Festival Kreasi Kampus ITB',
    sponsorName: 'Unilever Indonesia',
    status: 'active',
    tier: 'silver',
    value: 'Rp 150.000.000',
    startDate: '2025-09-10',
    endDate: '2025-10-25',
    paymentMethod: 'Full Payment di Awal',
    deliverables: [
      { id: 'del-6', name: 'Logo placement di official poster & pamphlet', completed: true },
      { id: 'del-7', name: 'Booth ukuran 2x2m di area food court', completed: true },
      { id: 'del-8', name: 'Pemberian produk sampling Unilever ke 1000 pengunjung pertama', completed: false },
      { id: 'del-9', name: 'Ad-lips MC sebanyak 5x per hari acara', completed: false }
    ],
    signedByEvent: true,
    signedBySponsor: true
  },
  {
    id: 'ct-003',
    contractNumber: 'MS-2025-003',
    title: 'Sponsorship Agreement - MICE Expo Bali 2025',
    eventId: 'ev-003',
    sponsorId: 'sp-005',
    eventName: 'MICE Expo Bali 2025',
    sponsorName: 'Pertamina',
    status: 'awaiting_signature',
    tier: 'platinum',
    value: 'Rp 800.000.000',
    startDate: '2025-10-01',
    endDate: '2025-11-10',
    paymentMethod: 'Termin 1 (70% DP), Termin 2 (30% Pasca Acara)',
    deliverables: [
      { id: 'del-10', name: 'Exclusive naming rights: "Pertamina Bali MICE Hall"', completed: false },
      { id: 'del-11', name: 'Premium booth space di hall utama', completed: false },
      { id: 'del-12', name: 'Exclusive branding di shuttle bus dari bandara ke venue', completed: false },
      { id: 'del-13', name: 'Sesi talkshow eksklusif tentang Energi Bersih', completed: false }
    ],
    signedByEvent: true,
    signedBySponsor: false
  }
];
