import { ChevronDown, AlertCircle, RotateCcw } from 'lucide-react';
import {
  FACING_OPTIONS,
  MAX_AREA_SQFT,
  MIN_AREA_SQFT,
  YES_NO_OPTIONS,
  type AreaStats,
  type FacingOption,
  type YesNo,
} from '../lib/plotModel';

export interface FormValues {
  area_name: string;
  area_sqft_raw: string;
  facing: FacingOption;
  corner_plot: YesNo;
  wide_road_nearby: YesNo;
  shops_nearby: YesNo;
  water_supply: YesNo;
  electricity: YesNo;
  drainage: YesNo;
}

interface EstimatorFormProps {
  areas: string[];
  areaStats: Record<string, AreaStats>;
  values: FormValues;
  areaError: string | null;
  onChange: <K extends keyof FormValues>(field: K, value: FormValues[K]) => void;
  onSubmit: () => void;
  onReset: () => void;
}

interface SelectFieldProps {
  id: string;
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

function SelectField({ id, label, value, options, onChange }: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-medium text-slate-700 leading-tight">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full min-h-[44px] appearance-none rounded-xl border border-slate-300/80 bg-white/90 pl-3.5 pr-9 py-2.5 text-[14px] font-medium text-slate-900 transition-colors hover:border-emerald-700/50 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 cursor-pointer"
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export function EstimatorForm({
  areas,
  areaStats,
  values,
  areaError,
  onChange,
  onSubmit,
  onReset,
}: EstimatorFormProps) {
  const handleAreaInput = (raw: string) => {
    // Allow numbers only (strip decimals, letters, symbols, spaces)
    const digitsOnly = raw.replace(/\D/g, '');
    onChange('area_sqft_raw', digitsOnly);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      noValidate
      className="flex flex-col justify-between rounded-2xl border border-white/75 bg-white/84 p-5 sm:p-6 lg:p-7 shadow-[0_18px_45px_-20px_rgba(15,42,34,0.28)] backdrop-blur-md"
    >
      <div>
        <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-slate-200/80">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">
            Plot Details
          </h2>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-emerald-800 transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1 px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700/30 rounded"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>

        {/* Responsive 3x3 grid on desktop, 2-col on tablet/large phone, 1-col on small mobile */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-4 sm:gap-y-5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="area_name"
              className="text-[13px] font-medium text-slate-700 leading-tight"
            >
              Area Name
            </label>
            <div className="relative">
              <select
                id="area_name"
                value={values.area_name}
                onChange={(e) => onChange('area_name', e.target.value)}
                className="w-full min-h-[44px] appearance-none rounded-xl border border-slate-300/80 bg-white/90 pl-3.5 pr-9 py-2.5 text-[14px] font-medium text-slate-900 transition-colors hover:border-emerald-700/50 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 cursor-pointer"
              >
                {areas.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt} ({areaStats[opt]?.count ?? 0})
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="area_sqft"
              className="text-[13px] font-medium text-slate-700 leading-tight"
            >
              Area in sq ft
            </label>
            <input
              id="area_sqft"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="off"
              placeholder={`${MIN_AREA_SQFT}–${MAX_AREA_SQFT}`}
              value={values.area_sqft_raw}
              onChange={(e) => handleAreaInput(e.target.value)}
              aria-invalid={Boolean(areaError)}
              aria-describedby={areaError ? 'area_sqft_error' : 'area_sqft_hint'}
              className={`w-full min-h-[44px] rounded-xl border bg-white/90 px-3.5 py-2.5 text-[14px] font-mono font-medium tabular-nums text-slate-900 placeholder:font-sans placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                areaError
                  ? 'border-red-600 focus:border-red-600 focus:ring-red-600/20'
                  : 'border-slate-300/80 hover:border-emerald-700/50 focus:border-emerald-700 focus:ring-emerald-700/20'
              }`}
            />
          </div>

          <SelectField
            id="facing"
            label="Facing"
            value={values.facing}
            options={FACING_OPTIONS}
            onChange={(val) => onChange('facing', val as FacingOption)}
          />

          <SelectField
            id="corner_plot"
            label="Corner Plot"
            value={values.corner_plot}
            options={YES_NO_OPTIONS}
            onChange={(val) => onChange('corner_plot', val as YesNo)}
          />

          <SelectField
            id="wide_road_nearby"
            label="Wide Road Nearby"
            value={values.wide_road_nearby}
            options={YES_NO_OPTIONS}
            onChange={(val) => onChange('wide_road_nearby', val as YesNo)}
          />

          <SelectField
            id="shops_nearby"
            label="Shops Nearby"
            value={values.shops_nearby}
            options={YES_NO_OPTIONS}
            onChange={(val) => onChange('shops_nearby', val as YesNo)}
          />

          <SelectField
            id="water_supply"
            label="Water Supply"
            value={values.water_supply}
            options={YES_NO_OPTIONS}
            onChange={(val) => onChange('water_supply', val as YesNo)}
          />

          <SelectField
            id="electricity"
            label="Electricity"
            value={values.electricity}
            options={YES_NO_OPTIONS}
            onChange={(val) => onChange('electricity', val as YesNo)}
          />

          <SelectField
            id="drainage"
            label="Drainage"
            value={values.drainage}
            options={YES_NO_OPTIONS}
            onChange={(val) => onChange('drainage', val as YesNo)}
          />
        </div>

        {/* Inline validation error or quiet range hint */}
        <div className="mt-4 min-h-[24px]">
          {areaError ? (
            <p
              id="area_sqft_error"
              role="alert"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{areaError}</span>
            </p>
          ) : (
            <p id="area_sqft_hint" className="text-[12px] text-slate-600 tabular-nums">
              Enter a plot area between {MIN_AREA_SQFT.toLocaleString('en-IN')} and{' '}
              {MAX_AREA_SQFT.toLocaleString('en-IN')} sq ft (numbers only).
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-4">
        <span className="text-[12px] text-slate-600 hidden sm:inline">
          Updates automatically as you adjust details.
        </span>
        <button
          type="submit"
          className="w-full sm:w-auto min-h-[44px] rounded-xl bg-emerald-800 px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-emerald-900 active:bg-emerald-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700/40 focus-visible:ring-offset-2 cursor-pointer whitespace-nowrap shrink-0"
        >
          Estimate Price
        </button>
      </div>
    </form>
  );
}
