import { useMemo, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Search, ArrowUpRight, X } from 'lucide-react';
import {
  FACING_OPTIONS,
  formatLakh,
  formatRupees,
  type AreaStats,
  type PlotRecord,
} from '../lib/plotModel';

interface DatasetExplorerProps {
  rows: PlotRecord[];
  areas: string[];
  areaStats: Record<string, AreaStats>;
  onSelectPlot: (plot: PlotRecord) => void;
}

type PageSizeOption = 25 | 50 | 100 | 500;
const PAGE_SIZE_OPTIONS: PageSizeOption[] = [25, 50, 100, 500];

function summarizeAmenities(row: PlotRecord): string {
  const active: string[] = [];
  if (row.corner_plot === 'Yes') active.push('Corner');
  if (row.wide_road_nearby === 'Yes') active.push('Wide Road');
  if (row.shops_nearby === 'Yes') active.push('Shops');
  if (row.water_supply === 'Yes') active.push('Water');
  if (row.electricity === 'Yes') active.push('Power');
  if (row.drainage === 'Yes') active.push('Drainage');
  return active.length > 0 ? active.join(' · ') : 'None';
}

export function DatasetExplorer({
  rows,
  areas,
  areaStats,
  onSelectPlot,
}: DatasetExplorerProps) {
  const [selectedArea, setSelectedArea] = useState<string>('ALL');
  const [selectedFacing, setSelectedFacing] = useState<string>('ALL');
  const [query, setQuery] = useState<string>('');
  const [pageSize, setPageSize] = useState<PageSizeOption>(25);
  const [page, setPage] = useState<number>(1);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (selectedArea !== 'ALL' && row.area_name !== selectedArea) return false;
      if (selectedFacing !== 'ALL' && row.facing !== selectedFacing) return false;
      if (q) {
        const hay = `${row.plot_id} ${row.area_name} ${row.facing} ${row.area_sqft}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [rows, selectedArea, selectedFacing, query]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const visibleRows = filteredRows.slice(startIdx, startIdx + pageSize);

  const handleAreaChange = (area: string) => {
    setSelectedArea(area);
    setPage(1);
  };

  const handleFacingChange = (facing: string) => {
    setSelectedFacing(facing);
    setPage(1);
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    setPage(1);
  };

  const handlePageSizeChange = (size: PageSizeOption) => {
    setPageSize(size);
    setPage(1);
  };

  const clearFilters = () => {
    setSelectedArea('ALL');
    setSelectedFacing('ALL');
    setQuery('');
    setPage(1);
  };

  const hasFilters = selectedArea !== 'ALL' || selectedFacing !== 'ALL' || query.trim() !== '';

  return (
    <section
      aria-labelledby="dataset-heading"
      className="mt-6 sm:mt-8 rounded-2xl border border-white/75 bg-white/86 p-4 sm:p-6 lg:p-7 shadow-[0_18px_45px_-20px_rgba(15,42,34,0.24)] backdrop-blur-md"
    >
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-slate-200/80">
        <div>
          <h2
            id="dataset-heading"
            className="text-lg sm:text-xl font-semibold tracking-tight text-slate-900"
          >
            All {rows.length} Plot Records
          </h2>
          <p className="mt-1 text-[13px] text-slate-600 tabular-nums">
            Showing {filteredRows.length === 0 ? 0 : startIdx + 1}–
            {Math.min(startIdx + pageSize, filteredRows.length)} of {filteredRows.length} matching
            records across {areas.length} localities.
          </p>
        </div>
        {hasFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="self-start sm:self-auto inline-flex items-center gap-1 text-xs font-medium text-emerald-800 hover:text-emerald-950 transition-colors cursor-pointer py-1 px-1 whitespace-nowrap shrink-0"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear filters
          </button>
        )}
      </div>

      {/* Interactive Area Name filter bar with exact counts */}
      <div
        role="tablist"
        aria-label="Filter plots by area name"
        className="mt-4 flex flex-wrap items-center gap-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedArea === 'ALL'}
          onClick={() => handleAreaChange('ALL')}
          className={`min-h-[38px] rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
            selectedArea === 'ALL'
              ? 'bg-emerald-800 text-white'
              : 'bg-slate-100/90 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900'
          }`}
        >
          All Areas ({rows.length})
        </button>

        {areas.map((area) => {
          const isActive = selectedArea === area;
          const count = areaStats[area]?.count ?? 0;
          return (
            <button
              key={area}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleAreaChange(area)}
              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                isActive
                  ? 'bg-emerald-800 text-white'
                  : 'bg-slate-100/90 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900'
              }`}
            >
              {area} ({count})
            </button>
          );
        })}
      </div>

      {/* Search, Facing filter, and Rows-per-page controls */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search by plot ID (e.g. SN0125), area, or sq ft"
            aria-label="Search plot records"
            className="w-full min-h-[42px] rounded-xl border border-slate-300/80 bg-white/95 pl-10 pr-3.5 py-2 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
          />
        </div>

        <div className="relative">
          <select
            value={selectedFacing}
            onChange={(e) => handleFacingChange(e.target.value)}
            aria-label="Filter by facing"
            className="w-full sm:w-auto min-w-[140px] min-h-[42px] appearance-none rounded-xl border border-slate-300/80 bg-white/95 pl-3.5 pr-9 py-2 text-[14px] font-medium text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 cursor-pointer"
          >
            <option value="ALL">All Facings</option>
            {FACING_OPTIONS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500"
            aria-hidden="true"
          />
        </div>

        <div className="relative">
          <select
            value={pageSize}
            onChange={(e) => handlePageSizeChange(Number(e.target.value) as PageSizeOption)}
            aria-label="Rows per page"
            className="w-full sm:w-auto min-w-[138px] min-h-[42px] appearance-none rounded-xl border border-slate-300/80 bg-white/95 pl-3.5 pr-9 py-2 text-[14px] font-medium text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20 cursor-pointer"
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size === 500 ? 'Show all 500' : `${size} per page`}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Empty state */}
      {visibleRows.length === 0 ? (
        <div className="mt-6 py-10 text-center">
          <p className="text-sm font-medium text-slate-700">No plots match your filters.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-3 min-h-[40px] rounded-lg bg-emerald-800 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-900 transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          {/* Tablet & Desktop data table */}
          <div className="mt-5 hidden md:block overflow-x-auto max-h-[520px] overflow-y-auto rounded-xl border border-slate-200/90 bg-white/90">
            <table className="w-full border-collapse text-left text-[13px]">
              <thead className="sticky top-0 z-10 bg-slate-50/95 backdrop-blur-sm border-b border-slate-200 text-slate-700 font-semibold">
                <tr>
                  <th className="py-3 pl-4 pr-3 whitespace-nowrap">Plot ID</th>
                  <th className="py-3 px-3 whitespace-nowrap">Area Name</th>
                  <th className="py-3 px-3 text-right whitespace-nowrap">Sq Ft</th>
                  <th className="py-3 px-3 whitespace-nowrap">Facing</th>
                  <th className="py-3 px-3 hidden lg:table-cell">Features</th>
                  <th className="py-3 px-3 text-right whitespace-nowrap">Price / sq ft</th>
                  <th className="py-3 px-3 text-right whitespace-nowrap">Total Price</th>
                  <th className="py-3 pl-3 pr-4 text-right whitespace-nowrap">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70">
                {visibleRows.map((row) => (
                  <tr
                    key={row.plot_id}
                    className="hover:bg-emerald-50/70 transition-colors"
                  >
                    <td className="py-2.5 pl-4 pr-3 font-mono text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap">
                      {row.plot_id}
                    </td>
                    <td className="py-2.5 px-3 font-medium text-slate-900 whitespace-nowrap">
                      {row.area_name}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-800 whitespace-nowrap">
                      {row.area_sqft.toLocaleString('en-IN')}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700 whitespace-nowrap">{row.facing}</td>
                    <td className="py-2.5 px-3 text-xs text-slate-600 hidden lg:table-cell max-w-[260px] truncate">
                      {summarizeAmenities(row)}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-900 whitespace-nowrap">
                      {formatRupees(row.price_per_sqft)}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700 whitespace-nowrap">
                      {formatLakh(row.total_price_inr / 100000)}
                    </td>
                    <td className="py-2.5 pl-3 pr-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onSelectPlot(row)}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100/90 transition-colors cursor-pointer"
                      >
                        Use
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile stacked list */}
          <div className="mt-4 md:hidden divide-y divide-slate-200/80 rounded-xl border border-slate-200/90 bg-white/92 max-h-[540px] overflow-y-auto">
            {visibleRows.map((row) => (
              <div key={row.plot_id} className="p-3.5 flex flex-col gap-1.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[14px] font-semibold text-slate-900 leading-snug">
                      {row.area_name}
                    </p>
                    <p className="text-[12px] text-slate-600 tabular-nums mt-0.5">
                      <span className="font-mono">{row.plot_id}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{row.area_sqft.toLocaleString('en-IN')} sq ft</span>
                      <span aria-hidden="true"> · </span>
                      <span>{row.facing}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectPlot(row)}
                    className="min-h-[36px] inline-flex items-center gap-1 rounded-lg bg-emerald-800/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-800/20 transition-colors cursor-pointer shrink-0"
                  >
                    Use
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-baseline justify-between gap-2 pt-1">
                  <p className="text-[12px] text-slate-500 truncate pr-2">
                    {summarizeAmenities(row)}
                  </p>
                  <p className="font-mono text-[13px] font-semibold text-slate-900 tabular-nums whitespace-nowrap shrink-0">
                    {formatRupees(row.price_per_sqft)}/sq ft
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination controls */}
          {totalPages > 1 && (
            <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-200/70">
              <p className="text-[12px] text-slate-600 tabular-nums">
                Page {safePage} of {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="min-h-[40px] inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Previous
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="min-h-[40px] inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  Next
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
