export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  verified: boolean;
  bio?: string;
  socialLinks?: SocialLink[];
  createdAt: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  isAffiliate?: boolean;
}

export interface Vehicle {
  make?: string;
  model?: string;
  year?: string;
}

export interface ListingOwnership {
  type: 'personal' | 'affiliate' | 'community-found';
  originalListingAgent: {
    id: string;
    name: string;
    email: string;
    createdAt: string;
  };
  claimStatus?: {
    isClaimed: boolean;
    claimedBy?: {
      id: string;
      name: string;
      email: string;
      verificationStatus: 'pending' | 'verified' | 'rejected';
      claimedAt: string;
    };
    claimNotes?: string;
  };
  affiliateCredit: {
    bonusTokensEarned: number;
    totalReferrals: number;
    lifetimeValue: number;
  };
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  about: string;
  location: {
    country: string;
    province?: string;
    state?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
    showOnMap: boolean;
  };
  images: string[];
  categories: string[];
  hashtags: string[];
  socialLinks: SocialLink[];
  email?: string;
  vehicle?: Vehicle;
  ownership: ListingOwnership;
  createdBy: User;
  createdAt: string;
  verified: boolean;
}

export interface SearchFilters {
  query: string;
  category: string;
  hashtags: string[];
}

export interface CategoryTheme {
  name: string;
  color: string;
  bgColor: string;
}
