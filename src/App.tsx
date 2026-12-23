import { useMemo, useState } from 'react';
import { DatasetExplorer } from './components/DatasetExplorer';
import { EstimatorForm, type FormValues } from './components/EstimatorForm';
import { ResultCard } from './components/ResultCard';
import { ScenicBackground } from './components/ScenicBackground';
import {
  MAX_AREA_SQFT,
  MIN_AREA_SQFT,
  trainPlotPriceModel,
  type PlotRecord,
} from './lib/plotModel';

function validateAreaSqft(raw: string): { value: number | null; error: string | null } {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return {
      value: null,
      error: `Please enter a plot area between ${MIN_AREA_SQFT} and ${MAX_AREA_SQFT} sq ft.`,
    };
  }
  if (!/^\d+$/.test(trimmed)) {
    return {
      value: null,
      error: 'Area in sq ft must contain numbers only.',
    };
  }
  const numeric = Number(trimmed);
  if (!Number.isFinite(numeric) || numeric < MIN_AREA_SQFT || numeric > MAX_AREA_SQFT) {
    return {
      value: null,
      error: `Area must be between ${MIN_AREA_SQFT.toLocaleString('en-IN')} and ${MAX_AREA_SQFT.toLocaleString('en-IN')} sq ft.`,
    };
  }
  return { value: numeric, error: null };
}

export default function App() {
  // Parse all 500 CSV rows and fit multiple linear regression directly in code once on boot
  const model = useMemo(() => trainPlotPriceModel(), []);

  const defaultValues: FormValues = useMemo(
    () => ({
      area_name: model.areas[0] ?? 'Ganesh Colony',
      area_sqft_raw: '1200',
      facing: 'East',
      corner_plot: 'No',
      wide_road_nearby: 'Yes',
      shops_nearby: 'Yes',
      water_supply: 'Yes',
      electricity: 'Yes',
      drainage: 'Yes',
    }),
    [model.areas],
  );

  const [values, setValues] = useState<FormValues>(defaultValues);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const validation = useMemo(
    () => validateAreaSqft(values.area_sqft_raw),
    [values.area_sqft_raw],
  );

  const estimate = useMemo(() => {
    if (validation.value === null) return null;
    return model.predict({
      area_name: values.area_name,
      area_sqft: validation.value,
      facing: values.facing,
      corner_plot: values.corner_plot,
      wide_road_nearby: values.wide_road_nearby,
      shops_nearby: values.shops_nearby,
      water_supply: values.water_supply,
      electricity: values.electricity,
      drainage: values.drainage,
    });
  }, [model, values, validation.value]);

  const handleFieldChange = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    setHasSubmitted(true);
    if (validation.error) {
      document.getElementById('area_sqft')?.focus();
    }
  };

  const handleReset = () => {
    setValues(defaultValues);
    setHasSubmitted(false);
  };

  const handleSelectPlot = (plot: PlotRecord) => {
    setValues({
      area_name: plot.area_name,
      area_sqft_raw: String(plot.area_sqft),
      facing: plot.facing,
      corner_plot: plot.corner_plot,
      wide_road_nearby: plot.wide_road_nearby,
      shops_nearby: plot.shops_nearby,
      water_supply: plot.water_supply,
      electricity: plot.electricity,
      drainage: plot.drainage,
    });
    setHasSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Show validation error immediately as user types invalid/empty values or submits
  const visibleError =
    hasSubmitted || values.area_sqft_raw !== defaultValues.area_sqft_raw
      ? validation.error
      : null;

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      <ScenicBackground />

      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-12">
        {/* Clean editorial header */}
        <header className="mb-6 sm:mb-8">
          <h1 className="text-[clamp(1.6rem,3.6vw,2.6rem)] font-bold tracking-tight text-slate-900 leading-tight [text-wrap:balance] drop-shadow-[0_1px_0_rgba(255,255,255,0.65)]">
            Sai Nagar Plot Price Estimator
          </h1>
          <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] sm:text-[14px] text-slate-800/90 tabular-nums drop-shadow-[0_1px_0_rgba(255,255,255,0.55)]">
            <span>{model.rowCount} rows loaded</span>
            <span aria-hidden="true" className="text-slate-600/70">
              ·
            </span>
            <span>{model.areas.length} localities</span>
            <span aria-hidden="true" className="text-slate-600/70">
              ·
            </span>
            <span>Linear regression pricing</span>
          </p>
        </header>

        {/* Responsive layout: stacks on mobile, balanced 2-col on tablet & laptop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.18fr_0.82fr] gap-5 sm:gap-6 items-stretch">
          <EstimatorForm
            areas={model.areas}
            areaStats={model.areaStats}
            values={values}
            areaError={visibleError}
            onChange={handleFieldChange}
            onSubmit={handleSubmit}
            onReset={handleReset}
          />

          <ResultCard
            estimate={estimate}
            error={visibleError}
            areaStats={model.areaStats[values.area_name]}
            rowCount={model.rowCount}
            rSquared={model.rSquared}
          />
        </div>

        {/* All 500 records explorer */}
        <DatasetExplorer
          rows={model.rows}
          areas={model.areas}
          areaStats={model.areaStats}
          onSelectPlot={handleSelectPlot}
        />
      </main>
    </div>
  );
}
