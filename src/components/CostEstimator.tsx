import { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';

type VehicleClass = 'economy' | 'suv' | 'luxury';
type MileageBand = 'low' | 'mid' | 'high';
type TierOption = 'powertrain' | 'stated' | 'exclusionary';
type DeductibleOption = '0' | '100' | '250';

const CLASS_MULTIPLIER: Record<VehicleClass, { label: string; factor: number }> = {
  economy: { label: 'Compact / Sedan (e.g., Civic, Camry)', factor: 1.0 },
  suv: { label: 'Midsize SUV / Truck (e.g., Highlander, F-150)', factor: 1.18 },
  luxury: { label: 'European / Luxury / Hybrid (e.g., X5, E-Class)', factor: 1.48 },
};

const MILEAGE_MULTIPLIER: Record<MileageBand, { label: string; factor: number; waiting: string }> = {
  low: { label: 'Under 40,000 miles', factor: 0.92, waiting: 'Often zero waiting period' },
  mid: { label: '40,000 – 85,000 miles', factor: 1.15, waiting: '30 days & 1,000 miles' },
  high: { label: '85,001 – 125,000 miles', factor: 1.38, waiting: '30–60 days & 1,000 miles' },
};

const TIER_BASE_ANNUAL: Record<TierOption, { label: string; min: number; max: number }> = {
  powertrain: { label: 'Powertrain', min: 450, max: 620 },
  stated: { label: 'Stated Component', min: 660, max: 890 },
  exclusionary: { label: 'Exclusionary', min: 880, max: 1180 },
};

const DEDUCTIBLE_DISCOUNT: Record<DeductibleOption, number> = {
  '0': 1.08,
  '100': 1.0,
  '250': 0.86,
};

function formatCurrency(value: number): string {
  return `$${Math.round(value / 10) * 10}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function CostEstimator() {
  const [vehicleClass, setVehicleClass] = useState<VehicleClass>('suv');
  const [mileageBand, setMileageBand] = useState<MileageBand>('mid');
  const [tier, setTier] = useState<TierOption>('exclusionary');
  const [deductible, setDeductible] = useState<DeductibleOption>('100');
  const [termYears, setTermYears] = useState<number>(3);

  const estimate = useMemo(() => {
    const base = TIER_BASE_ANNUAL[tier];
    const mult =
      CLASS_MULTIPLIER[vehicleClass].factor *
      MILEAGE_MULTIPLIER[mileageBand].factor *
      DEDUCTIBLE_DISCOUNT[deductible];

    const annualMin = base.min * mult;
    const annualMax = base.max * mult;
    const totalMin = annualMin * termYears;
    const totalMax = annualMax * termYears;
    const monthlyMin = annualMin / 12;
    const monthlyMax = annualMax / 12;

    return {
      annualMin: formatCurrency(annualMin),
      annualMax: formatCurrency(annualMax),
      totalMin: formatCurrency(totalMin),
      totalMax: formatCurrency(totalMax),
      monthlyMin: `$${Math.round(monthlyMin)}`,
      monthlyMax: `$${Math.round(monthlyMax)}`,
      waiting: MILEAGE_MULTIPLIER[mileageBand].waiting,
    };
  }, [vehicleClass, mileageBand, tier, deductible, termYears]);

  return (
    <section
      id="cost-estimator"
      aria-labelledby="estimator-heading"
      className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8"
    >
      <div className="flex flex-col gap-2 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 id="estimator-heading" className="flex items-center gap-2 text-lg font-bold text-slate-950 sm:text-xl">
            <Calculator className="h-5 w-5 text-blue-700" strokeWidth={1.75} aria-hidden="true" />
            Extended Car Warranty Cost Estimator
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Educational benchmark using national auto service contract rate bands. No email or phone required.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          <div className="sm:col-span-2">
            <label htmlFor="vehicle-class" className="block text-sm font-semibold text-slate-900">
              Vehicle category
            </label>
            <select
              id="vehicle-class"
              value={vehicleClass}
              onChange={(e) => setVehicleClass(e.target.value as VehicleClass)}
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
            >
              {Object.entries(CLASS_MULTIPLIER).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="mileage-band" className="block text-sm font-semibold text-slate-900">
              Current odometer
            </label>
            <select
              id="mileage-band"
              value={mileageBand}
              onChange={(e) => setMileageBand(e.target.value as MileageBand)}
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
            >
              {Object.entries(MILEAGE_MULTIPLIER).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="coverage-tier" className="block text-sm font-semibold text-slate-900">
              Coverage tier
            </label>
            <select
              id="coverage-tier"
              value={tier}
              onChange={(e) => setTier(e.target.value as TierOption)}
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
            >
              {Object.entries(TIER_BASE_ANNUAL).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-sm font-semibold text-slate-900">Deductible per visit</span>
            <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-md bg-slate-100 p-1">
              {(['0', '100', '250'] as DeductibleOption[]).map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => setDeductible(amount)}
                  className={`min-h-[40px] rounded text-sm font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                    deductible === amount
                      ? 'bg-white text-slate-950 ring-1 ring-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  ${amount}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-sm font-semibold text-slate-900">Contract length</span>
            <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-md bg-slate-100 p-1">
              {[2, 3, 5].map((years) => (
                <button
                  key={years}
                  type="button"
                  onClick={() => setTermYears(years)}
                  className={`min-h-[40px] rounded text-sm font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                    termYears === years
                      ? 'bg-white text-slate-950 ring-1 ring-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {years} yr
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-md bg-slate-50 p-6 lg:col-span-5">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Estimated annual range ({termYears}-year plan)
            </p>
            <p className="mt-2 font-mono text-2xl font-medium tabular-nums text-slate-950 sm:text-3xl">
              {estimate.annualMin} – {estimate.annualMax}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Roughly <span className="font-mono tabular-nums font-medium text-slate-900">{estimate.monthlyMin} – {estimate.monthlyMax}</span> per month before sales tax or financing fees.
            </p>
          </div>

          <dl className="mt-6 space-y-3 border-t border-slate-200 pt-4 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-slate-600">Total contract range</dt>
              <dd className="font-mono font-medium tabular-nums text-slate-950">
                {estimate.totalMin} – {estimate.totalMax}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-slate-600">Typical waiting period</dt>
              <dd className="text-right font-medium text-slate-900">{estimate.waiting}</dd>
            </div>
          </dl>

          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            Actual quotes vary by model reliability, state regulations, VIN history, and dealer markup.
          </p>
        </div>
      </div>
    </section>
  );
}
