export type Sponsor = {
  id: string;
  name: string;
  industry: string;
  logoUrl: string;
  description: string;
  compatibilityScore: number;
  trustScore: number;
  budgetRange: { min: number; max: number };
  targetAudience: string[];
  verifiedBadges: string[];
  recentEvents: { name: string; roi: string }[];
};

export const sponsors: Sponsor[] = [
  {
    id: "sp-1",
    name: "TechNova Solutions",
    industry: "Teknologi",
    logoUrl: "https://ui-avatars.com/api/?name=TechNova&background=0D8ABC&color=fff",
    description: "Perusahaan solusi IT terkemuka yang berfokus pada inovasi digital dan transformasi bisnis.",
    compatibilityScore: 92,
    trustScore: 4.8,
    budgetRange: { min: 10000000, max: 50000000 },
    targetAudience: ["Mahasiswa", "Profesional IT", "Startup"],
    verifiedBadges: ["Verified Corporate", "Top Sponsor 2025"],
    recentEvents: [
      { name: "Tech Summit UI 2025", roi: "120%" },
      { name: "Hackathon Nasional", roi: "150%" }
    ]
  },
  {
    id: "sp-2",
    name: "Bank Nusantara",
    industry: "Perbankan/Fintech",
    logoUrl: "https://ui-avatars.com/api/?name=Bank+Nusantara&background=F59E0B&color=fff",
    description: "Lembaga perbankan nasional yang mendukung literasi keuangan dan kewirausahaan generasi muda.",
    compatibilityScore: 85,
    trustScore: 4.9,
    budgetRange: { min: 20000000, max: 100000000 },
    targetAudience: ["Mahasiswa", "UMKM", "Masyarakat Umum"],
    verifiedBadges: ["Verified Corporate", "High Impact Partner"],
    recentEvents: [
      { name: "Festival Ekonomi Kreatif", roi: "110%" },
      { name: "Seminar Nasional Bisnis", roi: "135%" }
    ]
  },
  {
    id: "sp-3",
    name: "FMCG Global Indo",
    industry: "FMCG",
    logoUrl: "https://ui-avatars.com/api/?name=FMCG+Indo&background=10B981&color=fff",
    description: "Distributor produk kebutuhan sehari-hari yang aktif mensponsori acara kampus dan komunitas.",
    compatibilityScore: 78,
    trustScore: 4.5,
    budgetRange: { min: 5000000, max: 25000000 },
    targetAudience: ["Keluarga", "Remaja", "Mahasiswa"],
    verifiedBadges: ["Verified Corporate"],
    recentEvents: [
      { name: "Pensi SMA Jakarta", roi: "180%" },
      { name: "Bazaar Kampus", roi: "140%" }
    ]
  }
];

export type PackageOption = {
  id: string;
  name: string;
  price: number;
  features: string[];
};

export const sponsorshipPackages: PackageOption[] = [
  {
    id: "pkg-1",
    name: "Logo Placement",
    price: 3000000,
    features: ["Logo di Poster", "Penyebutan oleh MC", "Logo di Layar Panggung"]
  },
  {
    id: "pkg-2",
    name: "Physical Booth",
    price: 5000000,
    features: ["Stand 2x2m", "Listrik 450VA", "Akses 2 Orang SPG"]
  },
  {
    id: "pkg-3",
    name: "Social Media Activation",
    price: 2500000,
    features: ["3x Instagram Feed", "5x Instagram Story", "1x TikTok Video"]
  },
  {
    id: "pkg-4",
    name: "Naming Rights",
    price: 15000000,
    features: ["Nama Brand pada Acara Utama", "Slot Presentasi 15 Menit", "Eksklusivitas Industri"]
  }
];
