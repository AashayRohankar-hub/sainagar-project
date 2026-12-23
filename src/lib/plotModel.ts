import { SAI_NAGAR_RAW_CSV } from '../data/saiNagarCsv';

export type YesNo = 'Yes' | 'No';
export type FacingOption = 'East' | 'West' | 'North' | 'South';

export const FACING_OPTIONS: FacingOption[] = ['East', 'West', 'North', 'South'];
export const YES_NO_OPTIONS: YesNo[] = ['Yes', 'No'];
export const MIN_AREA_SQFT = 600;
export const MAX_AREA_SQFT = 3000;

export interface PlotRecord {
  plot_id: string;
  area_name: string;
  area_sqft: number;
  facing: FacingOption;
  corner_plot: YesNo;
  wide_road_nearby: YesNo;
  shops_nearby: YesNo;
  water_supply: YesNo;
  electricity: YesNo;
  drainage: YesNo;
  price_per_sqft: number;
  total_price_inr: number;
}

export interface EstimatorInput {
  area_name: string;
  area_sqft: number;
  facing: FacingOption;
  corner_plot: YesNo;
  wide_road_nearby: YesNo;
  shops_nearby: YesNo;
  water_supply: YesNo;
  electricity: YesNo;
  drainage: YesNo;
}

export interface PriceEstimate {
  areaName: string;
  areaSqft: number;
  predictedPerSqft: number;
  minPerSqft: number;
  maxPerSqft: number;
  minTotalInr: number;
  maxTotalInr: number;
  minTotalLakh: number;
  maxTotalLakh: number;
}

export interface AreaStats {
  count: number;
  avgPricePerSqft: number;
  minPricePerSqft: number;
  maxPricePerSqft: number;
}

export interface LinearRegressionModel {
  rowCount: number;
  areas: string[];
  facings: FacingOption[];
  coefficients: number[];
  rSquared: number;
  rmse: number;
  areaStats: Record<string, AreaStats>;
  predict: (input: EstimatorInput) => PriceEstimate;
  rows: PlotRecord[];
}

/**
 * Parses CSV lines starting from the header line beginning with "plot_id",
 * ignoring any title or description lines above it.
 */
export function parsePlotDataset(rawCsv: string): PlotRecord[] {
  const lines = rawCsv
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const headerIndex = lines.findIndex((line) => line.startsWith('plot_id'));
  if (headerIndex === -1) {
    throw new Error('Could not locate CSV header line starting with "plot_id".');
  }

  const headers = lines[headerIndex].split(',').map((h) => h.trim());
  const colIndex = (name: string) => {
    const idx = headers.indexOf(name);
    if (idx === -1) {
      throw new Error(`Missing required column "${name}" in dataset header.`);
    }
    return idx;
  };

  const iId = colIndex('plot_id');
  const iArea = colIndex('area_name');
  const iSqft = colIndex('area_sqft');
  const iFacing = colIndex('facing');
  const iCorner = colIndex('corner_plot');
  const iWideRoad = colIndex('wide_road_nearby');
  const iShops = colIndex('shops_nearby');
  const iWater = colIndex('water_supply');
  const iElectricity = colIndex('electricity');
  const iDrainage = colIndex('drainage');
  const iPricePerSqft = colIndex('price_per_sqft');
  const iTotalPrice = colIndex('total_price_inr');

  const records: PlotRecord[] = [];
  for (let i = headerIndex + 1; i < lines.length; i++) {
    const values = lines[i].split(',').map((v) => v.trim());
    if (values.length < headers.length) continue;

    records.push({
      plot_id: values[iId],
      area_name: values[iArea],
      area_sqft: Number(values[iSqft]),
      facing: values[iFacing] as FacingOption,
      corner_plot: values[iCorner] as YesNo,
      wide_road_nearby: values[iWideRoad] as YesNo,
      shops_nearby: values[iShops] as YesNo,
      water_supply: values[iWater] as YesNo,
      electricity: values[iElectricity] as YesNo,
      drainage: values[iDrainage] as YesNo,
      price_per_sqft: Number(values[iPricePerSqft]),
      total_price_inr: Number(values[iTotalPrice]),
    });
  }

  return records;
}

/**
 * Solves a linear system Ax = b via Gaussian elimination with partial pivoting.
 */
function solveLinearSystem(matrix: number[][], rhs: number[]): number[] {
  const n = rhs.length;
  const augmented = matrix.map((row, idx) => [...row, rhs[idx]]);

  for (let col = 0; col < n; col++) {
    let pivotRow = col;
    let maxVal = Math.abs(augmented[col][col]);
    for (let r = col + 1; r < n; r++) {
      const val = Math.abs(augmented[r][col]);
      if (val > maxVal) {
        maxVal = val;
        pivotRow = r;
      }
    }

    if (maxVal < 1e-12) {
      throw new Error('Matrix is singular; cannot fit linear regression.');
    }

    if (pivotRow !== col) {
      const tmp = augmented[col];
      augmented[col] = augmented[pivotRow];
      augmented[pivotRow] = tmp;
    }

    const pivot = augmented[col][col];
    for (let c = col; c <= n; c++) {
      augmented[col][c] /= pivot;
    }

    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = augmented[r][col];
      for (let c = col; c <= n; c++) {
        augmented[r][c] -= factor * augmented[col][c];
      }
    }
  }

  return augmented.map((row) => row[n]);
}

function buildFeatureVector(
  input: EstimatorInput,
  areas: string[],
  facings: FacingOption[],
): number[] {
  // Intercept + drop-first one-hot encoding for area_name & facing avoids collinearity
  const features: number[] = [1];

  for (let i = 1; i < areas.length; i++) {
    features.push(input.area_name === areas[i] ? 1 : 0);
  }

  // Scale area_sqft by 1000 for numerical stability (mathematically identical prediction)
  features.push(input.area_sqft / 1000);

  for (let i = 1; i < facings.length; i++) {
    features.push(input.facing === facings[i] ? 1 : 0);
  }

  features.push(input.corner_plot === 'Yes' ? 1 : 0);
  features.push(input.wide_road_nearby === 'Yes' ? 1 : 0);
  features.push(input.shops_nearby === 'Yes' ? 1 : 0);
  features.push(input.water_supply === 'Yes' ? 1 : 0);
  features.push(input.electricity === 'Yes' ? 1 : 0);
  features.push(input.drainage === 'Yes' ? 1 : 0);

  return features;
}

function roundToNearest50(value: number): number {
  return Math.max(0, Math.round(value / 50) * 50);
}

export function trainPlotPriceModel(rawCsv: string = SAI_NAGAR_RAW_CSV): LinearRegressionModel {
  const rows = parsePlotDataset(rawCsv);
  const areas = Array.from(new Set(rows.map((r) => r.area_name))).sort((a, b) =>
    a.localeCompare(b),
  );
  const facings: FacingOption[] = [...FACING_OPTIONS];

  const X = rows.map((row) => buildFeatureVector(row, areas, facings));
  const y = rows.map((row) => row.price_per_sqft);

  const n = rows.length;
  const p = X[0].length;

  // Compute normal equations: (X^T X) beta = X^T y
  const xtx: number[][] = Array.from({ length: p }, () => new Array<number>(p).fill(0));
  const xty: number[] = new Array<number>(p).fill(0);

  for (let i = 0; i < n; i++) {
    const xi = X[i];
    const yi = y[i];
    for (let j = 0; j < p; j++) {
      xty[j] += xi[j] * yi;
      for (let k = 0; k < p; k++) {
        xtx[j][k] += xi[j] * xi[k];
      }
    }
  }

  const coefficients = solveLinearSystem(xtx, xty);

  // Goodness-of-fit on the 500-row dataset
  const meanY = y.reduce((sum, val) => sum + val, 0) / n;
  let ssRes = 0;
  let ssTot = 0;
  for (let i = 0; i < n; i++) {
    let pred = 0;
    for (let j = 0; j < p; j++) {
      pred += X[i][j] * coefficients[j];
    }
    ssRes += (y[i] - pred) ** 2;
    ssTot += (y[i] - meanY) ** 2;
  }
  const rSquared = ssTot > 0 ? 1 - ssRes / ssTot : 0;
  const rmse = Math.sqrt(ssRes / n);

  // Real per-area summary stats from the 500 dataset rows
  const areaStats: Record<string, AreaStats> = {};
  for (const area of areas) {
    const prices = rows.filter((r) => r.area_name === area).map((r) => r.price_per_sqft);
    const total = prices.reduce((s, v) => s + v, 0);
    areaStats[area] = {
      count: prices.length,
      avgPricePerSqft: Math.round(total / prices.length),
      minPricePerSqft: Math.min(...prices),
      maxPricePerSqft: Math.max(...prices),
    };
  }

  const predict = (input: EstimatorInput): PriceEstimate => {
    const xVec = buildFeatureVector(input, areas, facings);
    let predicted = 0;
    for (let j = 0; j < p; j++) {
      predicted += xVec[j] * coefficients[j];
    }

    const minPerSqft = roundToNearest50(predicted - 250);
    const maxPerSqft = roundToNearest50(predicted + 250);
    const minTotalInr = minPerSqft * input.area_sqft;
    const maxTotalInr = maxPerSqft * input.area_sqft;

    return {
      areaName: input.area_name,
      areaSqft: input.area_sqft,
      predictedPerSqft: Math.round(predicted),
      minPerSqft,
      maxPerSqft,
      minTotalInr,
      maxTotalInr,
      minTotalLakh: minTotalInr / 100000,
      maxTotalLakh: maxTotalInr / 100000,
    };
  };

  return {
    rowCount: n,
    areas,
    facings,
    coefficients,
    rSquared,
    rmse,
    areaStats,
    predict,
    rows,
  };
}

export function formatRupees(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function formatLakh(lakhValue: number): string {
  const formatted = lakhValue.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `₹${formatted} lakh`;
}
