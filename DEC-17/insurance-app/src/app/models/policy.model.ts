export type PolicyCategory = 'Health' | 'Life' | 'Motor' | 'Home' | 'Travel';

export interface Policy {
  id: number;
  name: string;
  category: PolicyCategory;
  tagline: string;
  description: string;
  monthlyPremium: number;
  coverAmount: number;
  termYears: number;
  features: string[];
  eligibility: string;
  exclusions: string[];
}

export interface CompanyInfo {
  name: string;
  founded: number;
  mission: string;
  story: string;
  stats: { label: string; value: string }[];
  values: { title: string; text: string }[];
  contact: { email: string; phone: string; address: string };
}
