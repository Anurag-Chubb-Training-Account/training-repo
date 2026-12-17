import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { CompanyInfo, Policy } from '../models/policy.model';

/**
 * Provides static (in-memory) data to the components.
 * Methods return Observables so the app can later swap in
 * an HttpClient call without changing any component.
 */
@Injectable({ providedIn: 'root' })
export class PolicyService {
  private readonly policies: Policy[] = [
    {
      id: 1,
      name: 'Family Health Shield',
      category: 'Health',
      tagline: 'Hospital and day-care cover for the whole family.',
      description:
        'Covers hospitalisation, day-care procedures, maternity and annual health check-ups for you, your spouse and up to three children under one floater sum.',
      monthlyPremium: 1450,
      coverAmount: 1000000,
      termYears: 1,
      features: [
        'Cashless treatment at 5,000+ network hospitals',
        'Pre- and post-hospitalisation costs covered',
        'Free annual health check-up',
        'No-claim bonus of 10% every year'
      ],
      eligibility: 'Adults aged 18 to 65; children from 91 days to 25 years.',
      exclusions: ['Cosmetic surgery', 'Treatment outside India', 'First 30 days (except accidents)']
    },
    {
      id: 2,
      name: 'Secure Term Life',
      category: 'Life',
      tagline: 'Pure protection that keeps your family financially safe.',
      description:
        'A level-premium term plan that pays a lump sum to your nominee if you pass away during the policy term, with optional critical illness rider.',
      monthlyPremium: 850,
      coverAmount: 10000000,
      termYears: 30,
      features: [
        'Premiums stay fixed for the full term',
        'Choose lump sum or monthly payout',
        'Optional critical illness rider',
        'Tax benefits on premiums paid'
      ],
      eligibility: 'Ages 18 to 60. Medical screening may be needed above Rs 1 crore cover.',
      exclusions: ['Suicide within the first 12 months', 'Death from undeclared hazardous activities']
    },
    {
      id: 3,
      name: 'DriveSure Comprehensive',
      category: 'Motor',
      tagline: 'Complete cover for your car, from dents to theft.',
      description:
        'Own-damage and third-party liability cover with roadside assistance and an optional zero-depreciation add-on.',
      monthlyPremium: 1100,
      coverAmount: 800000,
      termYears: 1,
      features: [
        '24x7 roadside assistance',
        'Cashless repairs at 4,000+ garages',
        'Zero-depreciation add-on available',
        'Personal accident cover for the owner-driver'
      ],
      eligibility: 'Private cars up to 15 years old with a valid registration and licence.',
      exclusions: ['Driving under the influence', 'Wear and tear', 'Consequential loss']
    },
    {
      id: 4,
      name: 'HomeGuard Plus',
      category: 'Home',
      tagline: 'Protect your home and belongings against the unexpected.',
      description:
        'Covers the structure and contents of your home against fire, flood, theft and natural calamities, with temporary rent support if you must move out.',
      monthlyPremium: 620,
      coverAmount: 5000000,
      termYears: 5,
      features: [
        'Structure and contents covered',
        'Covers fire, flood, storm and burglary',
        'Alternate accommodation allowance',
        'Optional cover for jewellery and electronics'
      ],
      eligibility: 'Owners and tenants of residential property.',
      exclusions: ['War and nuclear risks', 'Deliberate damage', 'Mechanical breakdown']
    },
    {
      id: 5,
      name: 'Globetrotter Travel',
      category: 'Travel',
      tagline: 'Medical and trip protection wherever you fly.',
      description:
        'Single-trip and multi-trip cover for medical emergencies, lost baggage, flight delays and trip cancellations.',
      monthlyPremium: 300,
      coverAmount: 2500000,
      termYears: 1,
      features: [
        'Emergency medical evacuation',
        'Lost baggage and passport cover',
        'Flight delay compensation',
        '24x7 multilingual helpline'
      ],
      eligibility: 'Travellers aged 6 months to 70 years.',
      exclusions: ['Pre-existing conditions (unless declared)', 'Travel to sanctioned regions', 'Adventure sports (unless added)']
    },
    {
      id: 6,
      name: 'Senior Care Health',
      category: 'Health',
      tagline: 'Health cover designed for ages 60 and above.',
      description:
        'Cover for senior citizens with lower waiting periods for pre-existing conditions, domiciliary care and regular check-ups.',
      monthlyPremium: 2400,
      coverAmount: 500000,
      termYears: 1,
      features: [
        'Pre-existing conditions covered after 2 years',
        'Home treatment cover',
        'Ayush treatment cover',
        'Lifetime renewability'
      ],
      eligibility: 'Ages 60 to 80 at entry.',
      exclusions: ['Dental and vision (unless due to accident)', 'Experimental treatments']
    }
  ];

  private readonly company: CompanyInfo = {
    name: 'SafeHarbor Insurance',
    founded: 1998,
    mission: 'Make insurance simple to understand, easy to buy and fair to claim.',
    story:
      'SafeHarbor began as a small neighbourhood agency in Bhubaneswar. Over twenty-five years we have grown into a nationwide insurer, but we still settle claims the way we started: by listening first and paying promptly.',
    stats: [
      { label: 'Customers', value: '2.4 million' },
      { label: 'Claims settled', value: '96%' },
      { label: 'Branches', value: '180+' },
      { label: 'Years in business', value: '25+' }
    ],
    values: [
      { title: 'Plain language', text: 'Every policy comes with a one-page summary written for people, not lawyers.' },
      { title: 'Fast claims', text: 'Most approved claims are paid within seven working days.' },
      { title: 'Fair pricing', text: 'We show you the full premium upfront, with no hidden charges.' }
    ],
    contact: {
      email: 'support@safeharbor.example',
      phone: '1800-000-1234',
      address: '12 Station Road, Bhubaneswar, Odisha 751001'
    }
  };

  getPolicies(): Observable<Policy[]> {
    return of(this.policies);
  }

  getPolicyById(id: number): Observable<Policy | undefined> {
    return this.getPolicies().pipe(map((list) => list.find((p) => p.id === id)));
  }

  getCompanyInfo(): Observable<CompanyInfo> {
    return of(this.company);
  }
}
