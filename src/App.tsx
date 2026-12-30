/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight } from 'lucide-react';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { CoverageExplorer } from './components/CoverageExplorer';
import { CostEstimator } from './components/CostEstimator';
import { ContractChecklist } from './components/ContractChecklist';
import { FaqAccordion } from './components/FaqAccordion';
import { COST_BENCHMARKS, PROVIDER_PROFILES } from './data/guideData';

const HERO_IMAGE = '/src/assets/images/hero_auto_inspection_1798639166338.jpg';
const ENGINE_IMAGE = '/src/assets/images/engine_powertrain_detail_1798639164625.jpg';
const USED_CAR_IMAGE = '/src/assets/images/used_car_buyer_keys_1798639165753.jpg';
const REVIEWER_IMAGE = '/src/assets/images/author_tech_portrait_1798639164601.jpg';

const BENCHMARK_STATS = [
  {
    value: '$450 – $1,250',
    label: 'Typical annual price',
    note: 'Varies by mileage, class, and deductible',
  },
  {
    value: '3 yr / 36,000 mi',
    label: 'Average factory limit',
    note: 'Standard bumper-to-bumper expiration',
  },
  {
    value: '$3,400 – $5,600',
    label: 'Major repair benchmark',
    note: 'Automatic transmission replacement',
  },
  {
    value: '30 days / 1,000 mi',
    label: 'Standard waiting period',
    note: 'Applies to most out-of-warranty plans',
  },
];

const TOC_LINKS = [
  { href: '#how-it-works', label: '01. How extended coverage works' },
  { href: '#coverage', label: '02. Car warranty coverage levels' },
  { href: '#costs', label: '03. Extended car warranty cost' },
  { href: '#companies', label: '04. Car warranty companies & Fidelity' },
  { href: '#used-cars', label: '05. Used car warranty advice' },
  { href: '#checklist', label: '06. Pre-purchase checklist' },
  { href: '#faq', label: '07. Common questions' },
  { href: '#california-map', label: '08. California coverage & map' },
];

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <main>
        {/* Hero Split */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-medium text-slate-600 sm:text-sm">
                  Independent Buyer Guide
                  <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
                  Editorial Edition
                  <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
                  6 min read
                </p>

                <h1 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.125rem)] font-bold leading-[1.12] tracking-[-0.025em] text-slate-950">
                  Extended Auto Warranty: Coverage, Costs &amp; How to Choose
                </h1>

                <p className="mt-5 max-w-[56ch] text-base leading-[1.68] text-slate-600 sm:text-lg">
                  An unvarnished, technician-reviewed breakdown of how an extended car warranty works,
                  what typical auto service contracts exclude, and how leading car warranty companies
                  compare before you sign.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href="#cost-estimator"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                  >
                    Calculate Your Cost
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#companies"
                    className="inline-flex min-h-[44px] items-center px-2 text-sm font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-blue-800 hover:decoration-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                  >
                    Compare Providers
                  </a>
                </div>
              </div>

              <div className="flex flex-col lg:col-span-6">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="ASE-certified technician running a diagnostic tablet check on a late-model silver SUV in a bright inspection bay"
                  width={1280}
                  height={720}
                  aspectClassName="aspect-[16/9] lg:h-full"
                  priority
                />
              </div>
            </div>

            {/* Full-width 4-column benchmark row */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-8">
              {BENCHMARK_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-mono text-xl font-medium tabular-nums text-slate-950 sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">{stat.label}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{stat.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Main Editorial Article Layout */}
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          {/* E-E-A-T Byline Strip */}
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-slate-200">
                <img
                  src={REVIEWER_IMAGE}
                  alt="Portrait of Raymond Ortega, ASE Master Automobile Technician"
                  width={96}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="text-sm">
                <p className="font-semibold text-slate-950">
                  Written by David Halvorsen
                  <span aria-hidden="true" className="mx-2 font-normal text-slate-300">·</span>
                  <span className="font-normal text-slate-700">Reviewed by Raymond Ortega, ASE Master Tech</span>
                </p>
                <p className="text-xs text-slate-500">
                  Editorial Standards: No paid placements
                  <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
                  Contracts independently audited
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-500 sm:text-right">
              Fact-checked against current sample contracts
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Sidebar Table of Contents */}
            <aside className="lg:col-span-3" aria-label="Article contents">
              <div className="lg:sticky lg:top-24">
                <h2 className="text-xs font-semibold text-slate-500">In this guide</h2>
                <nav className="mt-3">
                  <ul className="space-y-1 border-t border-slate-200 pt-3 text-sm">
                    {TOC_LINKS.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          className="block py-1.5 text-slate-600 transition-colors hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <p className="mt-6 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500">
                  Consumer note: Plans in California are regulated as{' '}
                  <a
                    href="https://autopom.com/california-breakdown-insurance/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
                  >
                    mechanical breakdown protection
                  </a>{' '}
                  insurance rather than an auto service contract.
                </p>
              </div>
            </aside>

            {/* Primary Long-Form Editorial Column (~1,200 words) */}
            <article className="space-y-14 lg:col-span-9">
              {/* Section 01 */}
              <section id="how-it-works" className="max-w-[70ch]">
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                  01. How an Extended Car Warranty Actually Works
                </h2>
                <p className="mt-4 text-base leading-[1.72] text-slate-700">
                  When a new vehicle leaves the dealership, it carries a factory{' '}
                  <strong className="font-semibold text-slate-900">car warranty</strong> backed
                  directly by the automaker—commonly 3 years or 36,000 miles for bumper-to-bumper
                  components and 5 years or 60,000 miles for the powertrain. Once those milestones
                  pass, every mechanical or electrical breakdown becomes an out-of-pocket repair
                  bill. An{' '}
                  <strong className="font-semibold text-slate-900">extended car warranty</strong>{' '}
                  bridges that gap by agreeing to pay for covered parts and shop labor after the
                  original factory promise expires.
                </p>
                <p className="mt-4 text-base leading-[1.72] text-slate-700">
                  From a legal standpoint, only the vehicle manufacturer can issue a true warranty.
                  What most dealerships and third-party providers sell as an{' '}
                  <strong className="font-semibold text-slate-900">extended auto warranty</strong>{' '}
                  is formally known as an{' '}
                  <strong className="font-semibold text-slate-900">auto service contract</strong>{' '}
                  or a{' '}
                  <strong className="font-semibold text-slate-900">
                    mechanical protection plan
                  </strong>
                  . Regardless of the label printed on the brochure, the practical mechanism is the
                  same: you pay either a lump sum or a monthly installment, visit a licensed repair
                  facility when a failure happens, pay your chosen deductible, and let the contract
                  administrator settle the authorized repair invoice directly with the shop.
                </p>
                <p className="mt-4 text-base leading-[1.72] text-slate-700">
                  Experienced service advisors emphasize one critical habit before buying any{' '}
                  <strong className="font-semibold text-slate-900">auto warranty</strong>: read the
                  definitions of wear-and-tear, diagnostic fees, and prior authorization. An{' '}
                  <strong className="font-semibold text-slate-900">extended warranty</strong>{' '}
                  covers sudden mechanical breakdowns—never neglected maintenance or pre-existing
                  faults that were present before the waiting period ended. Keeping dated oil-change
                  and fluid-service receipts protects your claim eligibility far more than any
                  verbal promise at the finance desk.
                </p>
              </section>

              {/* Section 02: Coverage Explorer + Media Rest */}
              <section id="coverage" className="space-y-8">
                <div className="max-w-[70ch]">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                    02. Car Warranty Coverage Levels Explained
                  </h2>
                  <p className="mt-4 text-base leading-[1.72] text-slate-700">
                    Evaluating{' '}
                    <strong className="font-semibold text-slate-900">car warranty coverage</strong>{' '}
                    comes down to understanding one distinction: <em>named-component</em> contracts
                    list only what they agree to pay for, whereas <em>exclusionary</em> plans cover
                    virtually every mechanical and electrical system except a short printed list of
                    exclusions. Comparing tiered{' '}
                    <a
                      href="https://autopom.com/vehicle-protection-plan-levels/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 transition-colors hover:text-blue-900 hover:decoration-blue-700"
                    >
                      car protection plans
                    </a>{' '}
                    helps you see how modern repair costs align with each protection level.
                  </p>
                </div>

                <CoverageExplorer />

                <div className="grid items-center gap-8 border-t border-slate-200 pt-8 md:grid-cols-12">
                  <div className="md:col-span-5">
                    <ResilientImage
                      src={ENGINE_IMAGE}
                      alt="Close-up view of a modern turbocharged aluminum automotive engine bay and electrical wiring harness"
                      width={800}
                      height={600}
                      aspectClassName="aspect-[4/3]"
                    />
                  </div>
                  <div className="md:col-span-7">
                    <h3 className="font-display text-lg font-bold text-slate-950 sm:text-xl">
                      Why modern electronics shift the coverage math
                    </h3>
                    <p className="mt-2.5 text-base leading-[1.7] text-slate-700">
                      Ten years ago, most drivers bought a basic powertrain plan because engine and
                      transmission failures represented nearly every catastrophic repair bill. On
                      today&apos;s vehicles, a failing infotainment display, adaptive cruise radar
                      unit, or hybrid inverter frequently costs $1,600 to $3,200 to replace and
                      recalibrate. Even drivers researching historically dependable models—such as{' '}
                      <a
                        href="https://autopom.com/toyota-extended-warranty/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 transition-colors hover:text-blue-900 hover:decoration-blue-700"
                      >
                        toyota extended warranty coverage
                      </a>
                      —often find exclusionary protection delivers more predictable costs when
                      keeping a vehicle past five years.
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 03: Cost Table + Estimator */}
              <section id="costs" className="space-y-8">
                <div className="max-w-[70ch]">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                    03. Extended Car Warranty Cost: What You Should Expect to Pay
                  </h2>
                  <p className="mt-4 text-base leading-[1.72] text-slate-700">
                    The average{' '}
                    <a
                      href="https://autopom.com/extended-car-warranty/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 transition-colors hover:text-blue-900 hover:decoration-blue-700"
                    >
                      car warranty cost
                    </a>{' '}
                    (and overall{' '}
                    <strong className="font-semibold text-slate-900">
                      extended car warranty cost
                    </strong>
                    ) in the United States ranges between $450 and $1,250 per year, with total
                    multi-year contracts commonly landing between $1,650 and $4,200. Pricing is
                    never flat across brands: a midsize Japanese sedan with 32,000 miles costs far
                    less to insure than a twin-turbo European SUV approaching 75,000 miles. Your
                    chosen deductible ($0, $100, or $250), contract term, and whether the plan was
                    financed inside an auto loan also change the true total cost.
                  </p>
                </div>

                {/* Accessible Scrollable Pricing Table */}
                <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                  <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                    <caption className="sr-only">
                      Typical 3-year extended car warranty cost benchmarks by vehicle mileage band
                    </caption>
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                        <th scope="col" className="px-4 py-3.5 sm:px-5">Vehicle mileage</th>
                        <th scope="col" className="px-4 py-3.5 sm:px-5">Powertrain</th>
                        <th scope="col" className="px-4 py-3.5 sm:px-5">Stated mid-tier</th>
                        <th scope="col" className="px-4 py-3.5 sm:px-5">Exclusionary</th>
                        <th scope="col" className="px-4 py-3.5 sm:px-5">Waiting period</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {COST_BENCHMARKS.map((row) => (
                        <tr key={row.mileageBand} className="hover:bg-slate-50/60">
                          <th scope="row" className="px-4 py-3.5 font-semibold text-slate-900 sm:px-5">
                            {row.mileageBand}
                          </th>
                          <td className="px-4 py-3.5 font-mono tabular-nums text-slate-700 sm:px-5">
                            {row.powertrain}
                          </td>
                          <td className="px-4 py-3.5 font-mono tabular-nums text-slate-700 sm:px-5">
                            {row.midTier}
                          </td>
                          <td className="px-4 py-3.5 font-mono tabular-nums text-slate-950 sm:px-5">
                            {row.exclusionary}
                          </td>
                          <td className="px-4 py-3.5 text-slate-600 sm:px-5">{row.waitingPeriod}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="max-w-[70ch] text-sm leading-relaxed text-slate-500">
                  Table note: Ranges reflect typical 3-year contracts paid upfront for mainstream
                  non-luxury passenger vehicles with a $100 deductible. Rolling a contract into a
                  60-month auto loan at 7% APR adds roughly 18% in interest expense.
                </p>

                <CostEstimator />
              </section>

              {/* Section 04: Providers & Fidelity Car Warranty */}
              <section id="companies" className="space-y-8">
                <div className="max-w-[70ch]">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                    04. Evaluating Car Warranty Companies &amp; Fidelity Car Warranty
                  </h2>
                  <p className="mt-4 text-base leading-[1.72] text-slate-700">
                    The market for{' '}
                    <a
                      href="https://autopom.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 transition-colors hover:text-blue-900 hover:decoration-blue-700"
                    >
                      extended car warranty companies
                    </a>{' '}
                    (and broader{' '}
                    <strong className="font-semibold text-slate-900">car warranty companies</strong>
                    ) splits into three main channels: automaker-backed programs, dealership-sold
                    administrators, and direct-to-consumer providers. Finding the{' '}
                    <strong className="font-semibold text-slate-900">
                      best extended car warranty
                    </strong>{' '}
                    means comparing the financial strength of the obligor, reading the exact claim
                    denial rules, and checking whether the plan can be serviced at independent
                    shops nationwide rather than only one selling dealership.
                  </p>
                  <p className="mt-4 text-base leading-[1.72] text-slate-700">
                    One name drivers encounter frequently inside dealership finance offices is{' '}
                    <strong className="font-semibold text-slate-900">Fidelity Car Warranty</strong>{' '}
                    (formally administered by Fidelity Warranty Services). Backed by a large
                    automotive insurer, Fidelity structures its{' '}
                    <strong className="font-semibold text-slate-900">extended warranty</strong>{' '}
                    catalog around three primary tiers: Powertrain, Gold/Gold Plus, and Platinum.
                    Automotive technicians generally regard Fidelity&apos;s Platinum exclusionary
                    contract as straightforward to process during repairs. The main consumer caveat
                    is pricing consistency: because franchised dealers set retail markups
                    independently, requesting written quotes from two different dealers—or comparing
                    against a direct administrator—often saves $600 to $1,200 on the exact same
                    term.
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {PROVIDER_PROFILES.map((provider) => (
                    <div
                      key={provider.name}
                      className="flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-6"
                    >
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          {provider.model}
                          <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
                          {provider.typicalTerm}
                        </p>
                        <h3 className="mt-1.5 font-display text-lg font-bold text-slate-950">
                          {provider.name}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-700">
                          {provider.strengths}
                        </p>
                      </div>
                      <p className="mt-4 border-t border-slate-100 pt-3.5 text-sm leading-relaxed text-slate-600">
                        <strong className="font-semibold text-slate-900">What to check:</strong>{' '}
                        {provider.watchOut}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 05: Used Car Warranty */}
              <section id="used-cars" className="space-y-6">
                <div className="grid items-center gap-8 md:grid-cols-12">
                  <div className="order-2 md:order-1 md:col-span-7">
                    <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                      05. Choosing a Used Car Warranty Without Overpaying
                    </h2>
                    <p className="mt-4 text-base leading-[1.72] text-slate-700">
                      Buying a{' '}
                      <strong className="font-semibold text-slate-900">used car warranty</strong>{' '}
                      carries stricter eligibility checks than extending a brand-new vehicle. Most
                      reputable administrators require a documented maintenance history and apply a
                      waiting period—typically 30 days and 1,000 miles—before mechanical claims are
                      accepted. Always schedule an independent pre-purchase inspection first so
                      you never pay for a contract expecting it to fix an existing oil leak or worn
                      suspension bushing.
                    </p>
                    <p className="mt-4 text-base leading-[1.72] text-slate-700">
                      Before committing, compare your expected repair risk against self-insuring. If
                      you drive a historically durable compact sedan and already hold $3,000 in
                      emergency reserves, automatically transferring $80 per month into a dedicated
                      savings account preserves cash if nothing breaks. Conversely, if an unexpected
                      $3,500 transmission or air-conditioning failure would disrupt your household
                      budget, a transparent, transferable{' '}
                      <strong className="font-semibold text-slate-900">
                        auto service contract
                      </strong>{' '}
                      with prorated cancellation rights buys predictable annual cost control—and can
                      even add resale value when sold privately.
                    </p>
                  </div>
                  <div className="order-1 md:order-2 md:col-span-5">
                    <ResilientImage
                      src={USED_CAR_IMAGE}
                      alt="Used car owner inspecting a printed vehicle service history folder and key fob beside a charcoal sedan"
                      width={800}
                      height={600}
                      aspectClassName="aspect-[4/3]"
                    />
                  </div>
                </div>
              </section>

              {/* Section 06: Interactive Checklist */}
              <section id="checklist" className="space-y-6">
                <div className="max-w-[70ch]">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                    06. Pre-Purchase Contract Checklist
                  </h2>
                  <p className="mt-3 text-base leading-[1.7] text-slate-700">
                    High-pressure phone scripts and expiring &ldquo;final notice&rdquo; mailers
                    rarely represent the strongest contracts. Run through these six verification
                    steps before authorizing payment to any provider.
                  </p>
                </div>
                <ContractChecklist />
              </section>

              {/* Section 07: FAQ */}
              <section id="faq" className="space-y-6">
                <div className="max-w-[70ch]">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                    07. Frequently Asked Questions
                  </h2>
                  <p className="mt-3 text-base leading-[1.7] text-slate-600">
                    Straightforward answers to the most common billing, claims, and coverage
                    questions drivers ask before purchasing a plan.
                  </p>
                </div>
                <FaqAccordion />
              </section>

              {/* Section 08: California Coverage & Embedded Map */}
              <section id="california-map" className="space-y-6">
                <div className="max-w-[70ch]">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                    08. California Protection Plans &amp; Office Location
                  </h2>
                  <p className="mt-4 text-base leading-[1.72] text-slate-700">
                    Drivers shopping for an{' '}
                    <a
                      href="https://autopom.com/california-extended-car-warranty/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 transition-colors hover:text-blue-900 hover:decoration-blue-700"
                    >
                      extended car warranty california
                    </a>{' '}
                    plan face unique state oversight: coverage is regulated as insurance under
                    mechanical breakdown protection rules rather than a standard service contract.
                    Whether you are comparing new car warranty insurance, used car warranty
                    insurance near California, or evaluating a licensed auto insurance agency for
                    personal and commercial auto insurance California policies, always confirm the
                    underwriting carrier&apos;s license and state claim protections before signing.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    When comparing California auto insurance companies for car insurance California
                    coverage alongside an extended warranty near you, keep mechanical breakdown
                    protection separate from collision and liability policies so deductibles and
                    claims remain transparent.
                  </p>
                </div>

                <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100 aspect-[4/3] sm:aspect-[16/9]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3322.362933560701!2d-117.70245892520622!3d33.62183044033661!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dce86819efa941%3A0xb5df680669e176af!2sautopom*21!5e0!3m2!1sen!2s!4v1795547117074!5m2!1sen!2s"
                    title="Map location for autopom! in Lake Forest, California"
                    width="600"
                    height="450"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="h-full w-full border-0"
                  />
                </div>
              </section>

              {/* E-E-A-T Editorial Review Box */}
              <section
                aria-labelledby="editorial-methodology"
                className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full bg-slate-200">
                    <img
                      src={REVIEWER_IMAGE}
                      alt="Raymond Ortega, ASE Master Automobile Technician and technical reviewer"
                      width={128}
                      height={128}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 id="editorial-methodology" className="font-display text-lg font-bold text-slate-950">
                      Editorial &amp; Technical Review Standards
                    </h2>
                    <p className="mt-2 max-w-[66ch] text-sm leading-relaxed text-slate-700">
                      This guide is authored by <strong>David Halvorsen</strong>, a consumer
                      automotive researcher covering vehicle ownership costs for over a decade, and
                      technically reviewed by <strong>Raymond Ortega</strong>, an ASE-certified
                      Master Automobile Technician with 19 years of independent repair-shop
                      experience handling third-party service contract claims.
                    </p>
                    <p className="mt-2.5 max-w-[66ch] text-xs leading-relaxed text-slate-500">
                      Extended Auto Warranty is an independent educational resource. Repair cost
                      benchmarks are compiled from national shop labor averages and publicly filed
                      sample service contract schedules. Always consult the official written
                      contract and state regulatory disclosures before purchase.
                    </p>
                  </div>
                </div>
              </section>
            </article>
          </div>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <a
                href="#top"
                className="font-display text-base font-bold tracking-tight text-slate-950"
              >
                Extended Auto Warranty
              </a>
              <p className="mt-1 text-xs text-slate-500">
                Independent automotive protection guide for U.S. drivers.
              </p>
            </div>
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
              <a href="#coverage" className="hover:text-slate-950">Coverage</a>
              <a href="#costs" className="hover:text-slate-950">Costs</a>
              <a href="#companies" className="hover:text-slate-950">Companies</a>
              <a href="#used-cars" className="hover:text-slate-950">Used Cars</a>
              <a href="#faq" className="hover:text-slate-950">FAQ</a>
            </nav>
          </div>
          <div className="mt-8 border-t border-slate-100 pt-6 text-xs text-slate-500">
            <p>
              © Extended Auto Warranty. Content is provided for informational purposes only and
              does not constitute insurance underwriting, legal advice, or a binding service contract
              quote.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
