import { AlertTriangle, Info } from 'lucide-react';
import {
  formatLakh,
  formatRupees,
  type AreaStats,
  type PriceEstimate,
} from '../lib/plotModel';

interface ResultCardProps {
  estimate: PriceEstimate | null;
  error: string | null;
  areaStats: AreaStats | undefined;
  rowCount: number;
  rSquared: number;
}

export function ResultCard({
  estimate,
  error,
  areaStats,
  rowCount,
  rSquared,
}: ResultCardProps) {
  return (
    <section
      aria-live="polite"
      className="flex flex-col justify-between rounded-2xl border border-emerald-200/25 bg-[#0f2e24]/88 p-5 sm:p-6 lg:p-7 text-white shadow-[0_22px_50px_-18px_rgba(8,31,23,0.45)] backdrop-blur-md"
    >
      <div>
        <p className="text-[13px] font-medium text-emerald-200/90">
          Estimated Price Range
        </p>

        {error || !estimate ? (
          <div className="mt-6 py-8">
            <div className="inline-flex items-center gap-2 text-amber-300 text-sm font-medium">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Invalid plot area</span>
            </div>
            <p className="mt-2.5 text-xl sm:text-2xl font-semibold tracking-tight text-white/95">
              Enter a valid area to calculate
            </p>
            <p className="mt-2 text-sm text-emerald-100/80 leading-relaxed max-w-sm">
              {error ?? 'Provide a plot size between 600 and 3,000 sq ft to view the estimated price range.'}
            </p>
          </div>
        ) : (
          <div className="mt-3">
            <h2 className="text-[clamp(1.4rem,2.6vw,1.9rem)] font-bold tracking-tight text-white [text-wrap:balance]">
              {estimate.areaName}
            </h2>
            <p className="mt-1 text-sm text-emerald-100/75 tabular-nums">
              For {estimate.areaSqft.toLocaleString('en-IN')} sq ft
            </p>

            {/* Primary Per sq ft Range */}
            <div className="mt-6 pt-5 border-t border-white/15">
              <p className="text-[13px] font-medium text-emerald-200/85">
                Price per sq ft
              </p>
              <p className="mt-1.5 font-mono text-[clamp(1.35rem,2.3vw,1.875rem)] font-semibold tracking-tight tabular-nums text-white leading-tight break-words">
                {formatRupees(estimate.minPerSqft)} – {formatRupees(estimate.maxPerSqft)}
              </p>
            </div>

            {/* Primary Total Price Range in Lakh */}
            <div className="mt-5 pt-5 border-t border-white/15">
              <p className="text-[13px] font-medium text-emerald-200/85">
                Total price range
              </p>
              <p className="mt-1.5 font-mono text-[clamp(1.25rem,2.2vw,1.8rem)] font-semibold tracking-tight tabular-nums text-amber-200 leading-tight break-words">
                {formatLakh(estimate.minTotalLakh)} – {formatLakh(estimate.maxTotalLakh)}
              </p>
              <p className="mt-1.5 font-mono text-xs text-emerald-100/70 tabular-nums">
                {formatRupees(estimate.minTotalInr)} – {formatRupees(estimate.maxTotalInr)}
              </p>
            </div>

            {/* Quiet dataset context (unboxed, hairline separated) */}
            {areaStats && (
              <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-emerald-100/80 tabular-nums">
                <span>
                  {areaStats.count} plots in {estimate.areaName}
                </span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span>Avg {formatRupees(areaStats.avgPricePerSqft)}/sq ft</span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span>R² {rSquared.toFixed(2)}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Required disclaimer + confirmed dataset row count */}
      <div className="mt-7 pt-4 border-t border-white/15 space-y-2">
        <p className="flex items-start gap-2 text-[13px] leading-snug text-emerald-50/90">
          <Info className="h-4 w-4 shrink-0 mt-0.5 text-emerald-200" aria-hidden="true" />
          <span>Estimate based on sample data, not a market valuation.</span>
        </p>
        <p className="text-[12px] text-emerald-200/75 tabular-nums pl-6">
          Trained locally on {rowCount} records (SN0001–SN0500).
        </p>
      </div>
    </section>
  );
}
