export interface CoverageTier {
  id: 'powertrain' | 'stated' | 'exclusionary';
  name: string;
  label: string;
  annualRange: string;
  bestFor: string;
  summary: string;
  covered: string[];
  excluded: string[];
  sampleRepair: {
    component: string;
    typicalBill: string;
  };
}

export interface CostBenchmarkRow {
  mileageBand: string;
  powertrain: string;
  midTier: string;
  exclusionary: string;
  waitingPeriod: string;
}

export interface ProviderProfile {
  name: string;
  model: string;
  strengths: string;
  watchOut: string;
  typicalTerm: string;
}

export interface ChecklistItem {
  id: string;
  prompt: string;
  detail: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const COVERAGE_TIERS: CoverageTier[] = [
  {
    id: 'powertrain',
    name: 'Powertrain Protection',
    label: 'Entry tier',
    annualRange: '$450 – $680 / yr',
    bestFor: 'Higher-mileage commuter vehicles over 80,000 miles',
    summary:
      'A powertrain plan insures only the internally lubricated components that propel the vehicle. It protects against catastrophic bills without paying for minor sensors or cabin electronics.',
    covered: [
      'Engine block, cylinder heads, pistons, camshafts, and timing gears',
      'Automatic or manual transmission housing and internal clutches',
      'Drive axle, differential gears, driveshafts, and transfer case (AWD/4WD)',
      'Seals and gaskets damaged alongside a covered internal failure',
    ],
    excluded: [
      'Air conditioning compressor, evaporator, and blower motor',
      'Infotainment touchscreens, backup cameras, and safety radar',
      'Suspension struts, steering racks, and brake calipers',
      'Routine maintenance items (oil, brake pads, belts, tires)',
    ],
    sampleRepair: {
      component: 'Transmission rebuild',
      typicalBill: '$3,400 – $5,600',
    },
  },
  {
    id: 'stated',
    name: 'Stated Component (Mid-Tier)',
    label: 'Balanced tier',
    annualRange: '$680 – $980 / yr',
    bestFor: 'Daily drivers aged 4–9 years seeking major-system coverage',
    summary:
      'Often marketed as Gold or Silver tiers, stated-component auto service contracts name every covered assembly individually. If a part is not printed on the contract schedule, it is not covered.',
    covered: [
      'All internal engine, transmission, and drivetrain assemblies',
      'Air conditioning compressor, condenser, and dual-zone actuators',
      'Cooling system (radiator, water pump, thermostat) and fuel injection',
      'Electrical essentials (alternator, starter motor, window regulators)',
    ],
    excluded: [
      'Unlisted electronic control modules and ADAS camera calibration',
      'Cosmetic trim, seat upholstery, paint, and weatherstripping',
      'Exhaust catalytic converters beyond federal emissions mandates',
      'Wear-and-tear parts such as wiper blades, batteries, and rotors',
    ],
    sampleRepair: {
      component: 'A/C compressor & evaporator',
      typicalBill: '$1,450 – $2,350',
    },
  },
  {
    id: 'exclusionary',
    name: 'Exclusionary (Bumper-to-Bumper)',
    label: 'Comprehensive tier',
    annualRange: '$920 – $1,420 / yr',
    bestFor: 'Late-model vehicles and luxury trims rich in electronics',
    summary:
      'The closest equivalent to a factory new-car warranty. Rather than listing thousands of covered parts, an exclusionary mechanical protection plan covers every mechanical and electrical part except a short list of exclusions.',
    covered: [
      'Powertrain, steering, suspension, braking, and climate systems',
      'High-tech electronics, infotainment displays, and digital clusters',
      'Driver-assistance sensors, blind-spot radar, and parking cameras',
      'Roadside assistance, towing, and rental car reimbursement benefits',
    ],
    excluded: [
      'Routine maintenance, fluids, filters, alignments, and spark plugs',
      'Body panels, glass, headlamps, bumpers, and interior upholstery',
      'Pre-existing conditions present prior to the effective date',
      'Damage caused by collisions, racing, neglect, or missed oil changes',
    ],
    sampleRepair: {
      component: 'ADAS sensor & control module',
      typicalBill: '$1,800 – $3,100',
    },
  },
];

export const COST_BENCHMARKS: CostBenchmarkRow[] = [
  {
    mileageBand: 'Under 36,000 mi',
    powertrain: '$1,400 – $1,850',
    midTier: '$1,950 – $2,550',
    exclusionary: '$2,400 – $3,200',
    waitingPeriod: 'None / immediate',
  },
  {
    mileageBand: '36,001 – 60,000 mi',
    powertrain: '$1,650 – $2,200',
    midTier: '$2,250 – $2,950',
    exclusionary: '$2,900 – $3,850',
    waitingPeriod: '30 days / 1,000 mi',
  },
  {
    mileageBand: '60,001 – 95,000 mi',
    powertrain: '$1,950 – $2,600',
    midTier: '$2,650 – $3,400',
    exclusionary: '$3,450 – $4,400',
    waitingPeriod: '30 days / 1,000 mi',
  },
  {
    mileageBand: '95,001 – 130,000 mi',
    powertrain: '$2,200 – $2,950',
    midTier: '$3,050 – $3,900',
    exclusionary: 'Limited eligibility',
    waitingPeriod: '30–60 days / 1,000 mi',
  },
];

export const PROVIDER_PROFILES: ProviderProfile[] = [
  {
    name: 'Fidelity Warranty Services',
    model: 'Dealership-sold administrator',
    strengths:
      'Well-capitalized administrator widely sold through franchised dealers. Known for transparent Platinum exclusionary terms, nationwide claim handling, and rental/towing benefits.',
    watchOut:
      'Pricing varies significantly by dealer markup. Negotiating the contract price separately from vehicle financing often saves $600 to $1,200.',
    typicalTerm: 'Up to 10 yr / 150,000 mi',
  },
  {
    name: 'Manufacturer CPO & OEM Plans',
    model: 'Automaker-backed coverage',
    strengths:
      'Guarantees factory-original replacement parts and seamless service records inside dealer networks, with no waiting period when purchased under an active factory car warranty.',
    watchOut:
      'Usually requires visiting a franchised brand dealership for warranty repairs and offers fewer customization options for high-mileage used cars.',
    typicalTerm: 'Up to 10 yr / 120,000 mi',
  },
  {
    name: 'Direct Third-Party Administrators',
    model: 'Consumer-direct contracts',
    strengths:
      'Allows you to read sample contracts online, pick any ASE-certified independent mechanic, and skip dealership finance-office pressure.',
    watchOut:
      'Verify whether the company is the licensed obligor or solely a broker. Confirm A-rated insurance backing for unpaid claims.',
    typicalTerm: 'Up to 12 yr / 150,000 mi',
  },
  {
    name: 'Mechanical Breakdown Insurance (MBI)',
    model: 'State-regulated insurer (e.g., CA)',
    strengths:
      'Regulated as insurance rather than a service contract, offering strong consumer protections, predictable deductibles, and clear cancellation rights.',
    watchOut:
      'Often restricted to newer vehicles with low mileage at enrollment, and availability depends heavily on your state of residence.',
    typicalTerm: 'Up to 7 yr / 100,000 mi',
  },
];

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'sample-contract',
    prompt: 'Request the full sample contract before paying',
    detail: 'Never rely solely on a sales brochure. Read the exact exclusions section and labor-rate cap before signing.',
  },
  {
    id: 'obligor-backing',
    prompt: 'Identify the obligor and financial backing insurer',
    detail: 'Confirm the legal entity responsible for paying claims and verify its AM Best rating or state insurance registration.',
  },
  {
    id: 'shop-freedom',
    prompt: 'Verify repair shop choice and direct payment',
    detail: 'Confirm you can use your preferred ASE-certified shop and that the administrator pays by corporate card directly.',
  },
  {
    id: 'teardown-clause',
    prompt: 'Check diagnostic and teardown fee rules',
    detail: 'Ask who pays for engine teardown if an adjuster ultimately denies the failure as a non-covered wear item.',
  },
  {
    id: 'cancel-refund',
    prompt: 'Review the 30-day cancellation and prorated refund policy',
    detail: 'Reputable contracts allow a full refund within 30 days (minus paid claims) and a prorated refund afterward.',
  },
  {
    id: 'maintenance-logs',
    prompt: 'Confirm required maintenance documentation',
    detail: 'Keep dated oil-change and fluid-service receipts; missing records are the leading cause of denied claims.',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: 'Is an extended car warranty the same as an auto service contract?',
    answer:
      'Technically, only a vehicle manufacturer issues a true warranty at no extra cost with a new car. Most third-party extended car warranty plans are legally classified as an auto service contract or mechanical protection plan (and in California, Mechanical Breakdown Insurance). Both pay for qualifying repairs after breakdown, but reading the obligor name tells you who actually backs the contract.',
  },
  {
    question: 'How much does an extended car warranty cost per year?',
    answer:
      'Most drivers pay between $450 and $1,250 per year depending on vehicle make, mileage, contract tier, and deductible. Total multi-year contracts commonly range from $1,600 for basic powertrain coverage to $4,200 or more for exclusionary bumper-to-bumper coverage. Choosing a $250 deductible instead of $0 typically lowers total contract pricing by 10% to 18%.',
  },
  {
    question: 'What does Fidelity Car Warranty typically cover?',
    answer:
      'Fidelity Warranty Services offers three primary protection tiers sold primarily through franchised dealerships: Powertrain (core drivetrain), Gold and Gold Plus (stated major systems including A/C and steering), and Platinum (exclusionary coverage closest to a factory bumper-to-bumper warranty). Because dealerships set retail prices independently, shoppers should compare quotes against the manufacturer plan before signing.',
  },
  {
    question: 'Can I buy a used car warranty after the factory warranty expires?',
    answer:
      'Yes. Many car warranty companies accept used vehicles up to 10 to 15 years old or 125,000 to 150,000 miles. Contracts purchased after factory expiration usually include a mandatory waiting period—commonly 30 days and 1,000 miles—before claims are eligible, preventing coverage of pre-existing mechanical failures.',
  },
  {
    question: 'Do car warranty companies allow me to choose my own mechanic?',
    answer:
      'Reputable direct administrators and third-party auto service contract providers generally allow repairs at any ASE-certified independent shop or licensed dealership in the United States. Before work starts, the shop submits a diagnostic estimate for prior authorization and is paid directly upon approval.',
  },
  {
    question: 'Is an extended auto warranty worth it for reliable vehicles?',
    answer:
      'Drivers who own vehicles with above-average repair histories, expensive infotainment or hybrid electronics, or limited emergency savings tend to benefit most. If you drive a historically low-repair-cost sedan or compact SUV, setting aside $75 to $100 per month into a dedicated high-yield repair fund often leaves you ahead financially.',
  },
];
