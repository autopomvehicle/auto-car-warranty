import { useState } from 'react';
import { CheckSquare, Square, RotateCcw } from 'lucide-react';
import { CHECKLIST_ITEMS } from '../data/guideData';

export function ContractChecklist() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
        <div>
          <h3 className="text-lg font-bold text-slate-950 sm:text-xl">
            6 Questions to Verify Before You Sign
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Use this editorial checklist when comparing dealership finance offers or third-party quotes.
          </p>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <span className="font-mono text-sm tabular-nums text-slate-700">
            {checkedIds.length} of {CHECKLIST_ITEMS.length} verified
          </span>
          {checkedIds.length > 0 && (
            <button
              type="button"
              onClick={() => setCheckedIds([])}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      <ul className="mt-2 divide-y divide-slate-100">
        {CHECKLIST_ITEMS.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-pressed={isChecked}
                className="flex min-h-[52px] w-full items-start gap-3 py-4 text-left transition-colors hover:bg-slate-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-700"
              >
                {isChecked ? (
                  <CheckSquare
                    className="mt-0.5 h-5 w-5 shrink-0 text-blue-700"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                ) : (
                  <Square
                    className="mt-0.5 h-5 w-5 shrink-0 text-slate-400"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                )}
                <span>
                  <span
                    className={`block text-sm font-semibold sm:text-base ${
                      isChecked ? 'text-slate-500 line-through' : 'text-slate-900'
                    }`}
                  >
                    {item.prompt}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-slate-600">
                    {item.detail}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
