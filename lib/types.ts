/* ---- Types ---- */

/* === Enums === */
export type ContractStatus = 'draft' | 'approved' | 'awaiting_signature' | 'active' | 'completed' | 'cancelled';
export type SponsorTier = 'platinum' | 'gold' | 'silver' | 'in-kind';
export type VerificationStatus = 'verified' | 'pending' | 'unverified';

/* === Core Entities === */

export interface Sponsor {
  id: string;
  name: string;
  logo: string;                  // URL or path
  industry: string;
  description: string;
  budget: string;                // e.g. "Rp 500jt - 1M"
  targetAudience: string[];
  verificationStatus: VerificationStatus;
  tier: SponsorTier;
  contactPerson: string;
  email: string;
}

export interface Event {
  id: string;
  name: string;
  organizer: string;
  description: string;
  category: string;              // e.g. "Konferensi", "Festival", "Expo"
  date: string;
  location: string;
  expectedAttendees: number;
  targetAudience: string[];
  budgetNeeded: string;
  verificationStatus: VerificationStatus;
  coverImage: string;
}

export interface MatchResult {
  id: string;
  eventId: string;
  sponsorId: string;
  eventName: string;
  sponsorName: string;
  sponsorLogo: string;
  compatibilityScore: number;    // 0-100
  matchReasons: string[];
  badges: string[];              // e.g. ["Terverifikasi", "Baru"]
  status: 'recommended' | 'contacted' | 'negotiating' | 'contracted';
}

export interface ContractDeliverable {
  id: string;
  name: string;
  completed: boolean;
}

export interface Contract {
  id: string;
  contractNumber: string;        // e.g. "MS-2025-001"
  title: string;
  eventId: string;
  sponsorId: string;
  eventName: string;
  sponsorName: string;
  status: ContractStatus;
  tier: SponsorTier;
  value: string;                 // e.g. "Rp 250.000.000"
  startDate: string;
  endDate: string;
  paymentMethod: string;
  deliverables: ContractDeliverable[];
  signedByEvent: boolean;
  signedBySponsor: boolean;
}

export interface KPIData {
  avgCompatibility: number;
  sponsorsRecommended: number;
  activeNegotiations: number;
  runningContracts: number;
}
