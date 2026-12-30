import { useState } from 'react';
import { Check, Minus } from 'lucide-react';
import { COVERAGE_TIERS, type CoverageTier } from '../data/guideData';

export function CoverageExplorer() {
  const [activeId, setActiveId] = useState<CoverageTier['id']>('exclusionary');
  const activeTier = COVERAGE_TIERS.find((tier) => tier.id === activeId) ?? COVERAGE_TIERS[0];

  return (
    <div className="rounded-lg border border-slate-200 bg-white">
      <div
        role="tablist"
        aria-label="Car warranty coverage tiers"
        className="flex flex-wrap gap-1 border-b border-slate-200 bg-slate-50 p-2 sm:flex-nowrap"
      >
        {COVERAGE_TIERS.map((tier) => {
          const isSelected = tier.id === activeId;
          return (
            <button
              key={tier.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${tier.id}`}
              id={`tab-${tier.id}`}
              onClick={() => setActiveId(tier.id)}
              className={`min-h-[44px] flex-1 rounded-md px-3 py-2 text-left text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 sm:text-center ${
                isSelected
                  ? 'bg-white text-blue-800 ring-1 ring-slate-200'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {tier.id === 'powertrain'
                ? 'Powertrain'
                : tier.id === 'stated'
                  ? 'Stated Component'
                  : 'Exclusionary'}
            </button>
          );
        })}
      </div>

      <div
        id={`panel-${activeTier.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTier.id}`}
        className="p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-slate-500">
              {activeTier.label}
              <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
              {activeTier.bestFor}
            </p>
            <h3 className="mt-1.5 text-xl font-bold text-slate-950 sm:text-2xl">
              {activeTier.name}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-slate-600">{activeTier.summary}</p>
          </div>
          <div className="shrink-0 text-left md:text-right">
            <p className="text-xs text-slate-500">Typical annual price</p>
            <p className="font-mono text-lg font-medium tabular-nums text-slate-950">
              {activeTier.annualRange}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <div>
            <h4 className="text-sm font-semibold text-slate-900">Commonly covered components</h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
              {activeTier.covered.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900">Typical contract exclusions</h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
              {activeTier.excluded.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Minus
                    className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-slate-100 pt-4 text-sm text-slate-600 sm:flex-row sm:items-center">
          <span>
            Example out-of-pocket repair:{' '}
            <strong className="font-semibold text-slate-900">{activeTier.sampleRepair.component}</strong>
          </span>
          <span className="font-mono font-medium tabular-nums text-slate-900">
            {activeTier.sampleRepair.typicalBill}
          </span>
        </div>
      </div>
    </div>
  );
}
