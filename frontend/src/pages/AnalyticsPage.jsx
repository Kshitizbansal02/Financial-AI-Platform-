// ═══════════════════════════════════════════════
// NexusFinance — Market Analytics Page
// ═══════════════════════════════════════════════
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, Line, ComposedChart, Legend,
} from 'recharts';
import {
  BarChart3, TrendingUp, TrendingDown, Activity, Grid3X3,
  ArrowUpRight, ArrowDownRight, Volume2, ChevronDown,
} from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import AnimatedNumber from '../components/ui/AnimatedNumber';
import { GradientButton } from '../components/ui/Buttons';
import { StaggerContainer, StaggerItem } from '../components/layout/PageTransition';
import { getAllStocksData, getSectorPerformance, getStockData, SUPPORTED_STOCKS } from '../data/mockData';

// ─── Helpers ──────────────────────────────────

/** Map a change% to an rgba color for the heatmap */
function heatmapColor(changePercent) {
  const clamped = Math.max(-5, Math.min(5, changePercent));
  const intensity = Math.abs(clamped) / 5;
  if (clamped >= 0) {
    // green spectrum
    const r = Math.round(10 + (16 - 10) * intensity);
    const g = Math.round(80 + (185 - 80) * intensity);
    const b = Math.round(60 + (129 - 60) * intensity);
    return `rgba(${r}, ${g}, ${b}, ${0.25 + intensity * 0.55})`;
  }
  // red spectrum
  const r = Math.round(180 + (239 - 180) * intensity);
  const g = Math.round(50 + (68 - 50) * (1 - intensity));
  const b = Math.round(50 + (68 - 50) * (1 - intensity));
  return `rgba(${r}, ${g}, ${b}, ${0.25 + intensity * 0.55})`;
}

/** Compute the cell size class based on volume rank */
function volumeSizeClass(volume, maxVolume) {
  const ratio = volume / maxVolume;
  if (ratio > 0.75) return 'col-span-2 row-span-2';
  if (ratio > 0.5) return 'col-span-2';
  return '';
}

/** Parse "42M" -> 42000000 etc */
function parseVolume(volStr) {
  const num = parseFloat(volStr);
  if (volStr.includes('B')) return num * 1e9;
  if (volStr.includes('M')) return num * 1e6;
  if (volStr.includes('K')) return num * 1e3;
  return num;
}

/** Generate a pseudo-correlation value from two symbols */
function pseudoCorrelation(sym1, sym2) {
  if (sym1 === sym2) return 1.0;
  // Deterministic hash-based pseudo random
  const hash = (sym1 + sym2).split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const val = ((Math.sin(hash) * 10000) % 1 + 1) % 1; // 0-1
  return +(val * 0.6 + 0.2).toFixed(2); // range 0.20 — 0.80
}

// ─── Custom Tooltip Components ────────────────

function VolumeTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card p-3 min-w-[180px] !rounded-lg shadow-2xl border border-border-default">
      <p className="text-xs text-text-tertiary mb-1.5">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center justify-between gap-4 mb-0.5">
          <span className="text-xs flex items-center gap-1.5" style={{ color: entry.color }}>
            <span className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
            {entry.name}
          </span>
          <span className="text-sm font-mono font-semibold text-text-primary">
            {entry.value >= 1e6 ? `${(entry.value / 1e6).toFixed(1)}M` : entry.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

function SectorTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  return (
    <div className="glass-card p-3 min-w-[160px] !rounded-lg shadow-2xl border border-border-default">
      <p className="text-sm font-semibold text-text-primary mb-1">{d?.sector}</p>
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs text-text-tertiary">Change</span>
        <span className={`text-sm font-mono font-semibold ${d?.change >= 0 ? 'text-success' : 'text-danger'}`}>
          {d?.change >= 0 ? '+' : ''}{d?.change}%
        </span>
      </div>
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs text-text-tertiary">Volume</span>
        <span className="text-sm font-mono text-text-secondary">{d?.volume}</span>
      </div>
    </div>
  );
}

// ─── Section: Stock Heatmap ───────────────────

function StockHeatmap() {
  const stocks = useMemo(() => getAllStocksData(), []);
  const maxVol = useMemo(() => Math.max(...stocks.map(s => parseVolume(s.volume))), [stocks]);

  return (
    <motion.section
      id="stock-heatmap-section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    >
      <GlassCard hover={false} className="overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-accent-purple/10 border border-accent-purple/20">
            <Grid3X3 className="w-5 h-5 text-accent-purple" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-text-primary">Stock Heatmap</h2>
            <p className="text-xs text-text-tertiary">Size by volume · Color by change %</p>
          </div>
          <span className="ml-auto flex items-center gap-1.5 text-xs text-text-muted">
            <span className="w-2 h-2 rounded-full bg-success pulse-live" />
            Live
          </span>
        </div>

        {/* Heatmap Grid */}
        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2 auto-rows-[minmax(80px,auto)]">
          {stocks.map((stock) => {
            const vol = parseVolume(stock.volume);
            const sizeClass = volumeSizeClass(vol, maxVol);
            const isPositive = stock.changePercent >= 0;

            return (
              <motion.div
                key={stock.symbol}
                id={`heatmap-cell-${stock.symbol}`}
                className={`
                  relative rounded-xl p-3 flex flex-col justify-between cursor-pointer
                  border border-white/5 overflow-hidden group
                  ${sizeClass}
                `}
                style={{ background: heatmapColor(stock.changePercent) }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at center, ${isPositive ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'}, transparent 70%)`,
                  }}
                />

                <div className="relative z-10">
                  <span className="text-xs font-mono font-bold text-text-primary">{stock.symbol}</span>
                  <p className="text-[10px] text-white/50 truncate mt-0.5 hidden sm:block">{stock.name}</p>
                </div>

                <div className="relative z-10 mt-auto">
                  <span className="text-sm font-mono font-semibold text-text-primary block">
                    ${stock.price.toFixed(2)}
                  </span>
                  <span className={`text-xs font-mono flex items-center gap-0.5 ${isPositive ? 'text-success' : 'text-danger'}`}>
                    {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {isPositive ? '+' : ''}{stock.changePercent}%
                  </span>
                </div>

                {/* Hover detail overlay */}
                <motion.div
                  className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 z-20"
                >
                  <span className="text-xs text-text-tertiary mb-1">{stock.sector}</span>
                  <span className="text-base font-mono font-bold text-text-primary">${stock.price.toFixed(2)}</span>
                  <span className={`text-sm font-mono ${isPositive ? 'text-success' : 'text-danger'}`}>
                    {isPositive ? '+' : ''}{stock.change.toFixed(2)} ({isPositive ? '+' : ''}{stock.changePercent}%)
                  </span>
                  <span className="text-xs text-text-muted mt-1">Vol: {stock.volume}</span>
                  <span className="text-xs text-text-muted">MCap: {stock.marketCap}</span>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mt-5 pt-4 border-t border-border-subtle">
          <div className="flex items-center gap-2 text-xs text-text-tertiary">
            <div className="h-3 w-16 rounded-full" style={{
              background: 'linear-gradient(to right, rgba(239,68,68,0.7), rgba(239,68,68,0.2), rgba(255,255,255,0.05), rgba(16,185,129,0.2), rgba(16,185,129,0.7))',
            }} />
            <span>−5%</span>
          </div>
          <span className="text-xs text-text-muted">Change %</span>
          <div className="flex items-center gap-2 text-xs text-text-tertiary">
            <span>+5%</span>
          </div>
        </div>
      </GlassCard>
    </motion.section>
  );
}

// ─── Section: Sector Performance ──────────────

function SectorPerformance() {
  const sectors = useMemo(() => getSectorPerformance(), []);
  const chartData = useMemo(() =>
    [...sectors].sort((a, b) => b.change - a.change), [sectors]
  );

  return (
    <motion.section
      id="sector-performance-section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-6"
    >
      {/* Left: Bar Chart */}
      <GlassCard hover={false}>
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2.5 rounded-xl bg-accent-emerald/10 border border-accent-emerald/20">
            <BarChart3 className="w-5 h-5 text-accent-emerald" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-text-primary">Sector Performance</h2>
            <p className="text-xs text-text-tertiary">Today's change by sector</p>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 20, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fill: '#71717A', fontSize: 11 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.06)' }}
              tickLine={false}
              tickFormatter={(v) => `${v}%`}
            />
            <YAxis
              type="category"
              dataKey="sector"
              tick={{ fill: '#A1A1AA', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              width={110}
            />
            <Tooltip content={<SectorTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Bar dataKey="change" radius={[0, 6, 6, 0]} animationDuration={1200}>
              {chartData.map((entry, index) => (
                <Cell key={index} fill={entry.color} fillOpacity={0.8} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Right: Sector List */}
      <GlassCard hover={false}>
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2.5 rounded-xl bg-accent-pink/10 border border-accent-pink/20">
            <Activity className="w-5 h-5 text-accent-pink" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-text-primary">Sector Breakdown</h2>
            <p className="text-xs text-text-tertiary">Change, volume & relative strength</p>
          </div>
        </div>

        <StaggerContainer className="space-y-3">
          {chartData.map((sector) => {
            const isPositive = sector.change >= 0;
            const barWidth = Math.min(100, (Math.abs(sector.change) / 4) * 100);
            return (
              <StaggerItem key={sector.sector}>
                <div
                  id={`sector-item-${sector.sector.replace(/\s+/g, '-').toLowerCase()}`}
                  className="flex items-center gap-4 p-3 rounded-xl bg-surface hover:bg-surface-hover transition-colors duration-200"
                >
                  {/* Color dot */}
                  <span className="w-3 h-3 rounded-full shrink-0" style={{ background: sector.color }} />

                  {/* Sector name */}
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-medium text-text-primary truncate block">{sector.sector}</span>
                    <div className="flex items-center gap-2 mt-1.5">
                      {/* Mini progress bar */}
                      <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: isPositive ? '#10B981' : '#EF4444' }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${barWidth}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Volume */}
                  <span className="text-xs font-mono text-text-muted shrink-0">{sector.volume}</span>

                  {/* Change */}
                  <span className={`text-sm font-mono font-semibold shrink-0 flex items-center gap-0.5 ${isPositive ? 'text-success' : 'text-danger'}`}>
                    {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                    {isPositive ? '+' : ''}{sector.change}%
                  </span>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </GlassCard>
    </motion.section>
  );
}

// ─── Section: Volume Analysis ─────────────────

function VolumeAnalysis() {
  const [selectedSymbol, setSelectedSymbol] = useState('AAPL');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const volumeData = useMemo(() => {
    const stock = getStockData(selectedSymbol);
    if (!stock) return [];
    // Take last 60 days
    const hist = stock.historicalData.slice(-60);
    // Compute 20-day moving average
    return hist.map((d, i, arr) => {
      const window = arr.slice(Math.max(0, i - 19), i + 1);
      const ma20 = window.reduce((sum, x) => sum + x.volume, 0) / window.length;
      return {
        date: d.date,
        volume: d.volume,
        ma20: Math.round(ma20),
      };
    });
  }, [selectedSymbol]);

  const selectedStock = SUPPORTED_STOCKS.find(s => s.symbol === selectedSymbol);

  return (
    <motion.section
      id="volume-analysis-section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    >
      <GlassCard hover={false}>
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-accent-orange/10 border border-accent-orange/20">
              <Volume2 className="w-5 h-5 text-accent-orange" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-text-primary">Trading Volume Analysis</h2>
              <p className="text-xs text-text-tertiary">Daily volume with 20-day moving average</p>
            </div>
          </div>

          {/* Stock Selector */}
          <div className="relative sm:ml-auto" id="volume-stock-selector">
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface border border-border-default hover:border-border-strong text-sm text-text-primary transition-colors duration-200"
            >
              <span>{selectedStock?.logo}</span>
              <span className="font-mono font-medium">{selectedSymbol}</span>
              <ChevronDown className={`w-4 h-4 text-text-muted transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
            </motion.button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-56 glass-card p-2 rounded-xl shadow-2xl border border-border-default z-30 max-h-64 overflow-y-auto"
                >
                  {SUPPORTED_STOCKS.map((stock) => (
                    <button
                      key={stock.symbol}
                      id={`volume-select-${stock.symbol}`}
                      onClick={() => { setSelectedSymbol(stock.symbol); setDropdownOpen(false); }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-left transition-colors duration-150 ${
                        stock.symbol === selectedSymbol ? 'bg-accent-purple/10 text-accent-purple-light' : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                      }`}
                    >
                      <span>{stock.logo}</span>
                      <span className="font-mono font-medium">{stock.symbol}</span>
                      <span className="text-text-muted text-xs ml-auto truncate max-w-[100px]">{stock.name}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Volume Chart */}
        <ResponsiveContainer width="100%" height={350}>
          <ComposedChart data={volumeData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="volumeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A855F7" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#EC4899" stopOpacity={0.2} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />

            <XAxis
              dataKey="date"
              tick={{ fill: '#71717A', fontSize: 11 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.06)' }}
              tickLine={false}
              tickFormatter={(val) => {
                const d = new Date(val);
                return `${d.getMonth() + 1}/${d.getDate()}`;
              }}
              interval="preserveStartEnd"
              minTickGap={40}
            />
            <YAxis
              tick={{ fill: '#71717A', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(val) => val >= 1e6 ? `${(val / 1e6).toFixed(0)}M` : val.toLocaleString()}
              domain={['auto', 'auto']}
            />

            <Tooltip content={<VolumeTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />

            <Bar
              dataKey="volume"
              name="Volume"
              fill="url(#volumeGradient)"
              radius={[4, 4, 0, 0]}
              animationDuration={1200}
            />
            <Line
              type="monotone"
              dataKey="ma20"
              name="20-Day MA"
              stroke="#F97316"
              strokeWidth={2}
              dot={false}
              animationDuration={1500}
            />
          </ComposedChart>
        </ResponsiveContainer>

        {/* Chart legend supplement */}
        <div className="flex items-center justify-center gap-6 mt-4 pt-3 border-t border-border-subtle">
          <div className="flex items-center gap-2 text-xs text-text-tertiary">
            <span className="w-3 h-3 rounded-sm" style={{ background: 'linear-gradient(to bottom, #A855F7, #EC4899)' }} />
            Daily Volume
          </div>
          <div className="flex items-center gap-2 text-xs text-text-tertiary">
            <span className="w-5 h-0.5 rounded-full bg-accent-orange" />
            20-Day Moving Average
          </div>
        </div>
      </GlassCard>
    </motion.section>
  );
}

// ─── Section: Correlation Matrix ──────────────

function CorrelationMatrix() {
  const topSymbols = useMemo(() => SUPPORTED_STOCKS.slice(0, 5).map(s => s.symbol), []);

  const matrix = useMemo(() => {
    return topSymbols.map((row) =>
      topSymbols.map((col) => pseudoCorrelation(row, col))
    );
  }, [topSymbols]);

  function cellBg(value) {
    if (value >= 1) return 'bg-accent-purple/60';
    if (value >= 0.7) return 'bg-accent-purple/40';
    if (value >= 0.5) return 'bg-accent-purple/25';
    if (value >= 0.35) return 'bg-accent-purple/15';
    return 'bg-accent-purple/8';
  }

  return (
    <motion.section
      id="correlation-matrix-section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    >
      <GlassCard hover={false}>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-accent-purple/10 border border-accent-purple/20">
            <Grid3X3 className="w-5 h-5 text-accent-purple" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-text-primary">Price Correlation Matrix</h2>
            <p className="text-xs text-text-tertiary">Cross-asset correlations · Top 5 stocks</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[400px]" id="correlation-table">
            <thead>
              <tr>
                <th className="text-xs font-mono text-text-muted p-2 text-left" />
                {topSymbols.map((sym) => (
                  <th key={sym} className="text-xs font-mono text-text-secondary p-2 text-center font-medium">
                    {sym.replace('.NS', '')}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topSymbols.map((rowSym, ri) => (
                <tr key={rowSym}>
                  <td className="text-xs font-mono text-text-secondary p-2 font-medium whitespace-nowrap">
                    {rowSym.replace('.NS', '')}
                  </td>
                  {matrix[ri].map((val, ci) => (
                    <td key={ci} className="p-1.5">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: (ri * topSymbols.length + ci) * 0.03, duration: 0.3 }}
                        whileHover={{ scale: 1.1 }}
                        className={`
                          rounded-lg p-2.5 text-center cursor-default
                          ${cellBg(val)}
                          ${val >= 1 ? 'ring-1 ring-accent-purple/40' : ''}
                          transition-colors duration-200
                        `}
                      >
                        <span className="text-xs font-mono font-semibold text-text-primary">
                          {val.toFixed(2)}
                        </span>
                      </motion.div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-4 mt-5 pt-4 border-t border-border-subtle">
          <span className="text-xs text-text-muted">Low</span>
          <div className="flex gap-1">
            {['bg-accent-purple/8', 'bg-accent-purple/15', 'bg-accent-purple/25', 'bg-accent-purple/40', 'bg-accent-purple/60'].map((cls, i) => (
              <div key={i} className={`w-6 h-3 rounded-sm ${cls}`} />
            ))}
          </div>
          <span className="text-xs text-text-muted">High</span>
        </div>
      </GlassCard>
    </motion.section>
  );
}

// ─── Main Page Component ──────────────────────

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-bg-primary relative overflow-hidden">
      {/* Background decoration */}
      <div className="bg-orb w-[500px] h-[500px] -top-40 -right-40 bg-accent-purple fixed" />
      <div className="bg-orb w-[400px] h-[400px] top-1/2 -left-40 bg-accent-pink fixed" />
      <div className="bg-orb w-[350px] h-[350px] bottom-20 right-1/4 bg-accent-emerald fixed" />
      <div className="dot-grid fixed inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        {/* ── Page Header ── */}
        <motion.header
          id="analytics-page-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-2"
        >
          <div className="flex items-center gap-3 mb-2">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
              className="p-3 rounded-2xl bg-gradient-to-br from-accent-purple/20 to-accent-pink/20 border border-accent-purple/20"
            >
              <BarChart3 className="w-7 h-7 text-accent-purple" />
            </motion.div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold gradient-text-purple leading-tight">
                Market Analytics
              </h1>
              <p className="text-sm sm:text-base text-text-tertiary mt-1">
                Real-time market intelligence and sector analysis
              </p>
            </div>
          </div>

          {/* Decorative divider */}
          <motion.div
            className="h-px mt-6"
            style={{ background: 'linear-gradient(to right, transparent, rgba(168,85,247,0.3), rgba(236,72,153,0.3), transparent)' }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </motion.header>

        {/* ── Stock Heatmap ── */}
        <StockHeatmap />

        {/* ── Sector Performance ── */}
        <SectorPerformance />

        {/* ── Volume Analysis ── */}
        <VolumeAnalysis />

        {/* ── Correlation Matrix ── */}
        <CorrelationMatrix />

        {/* Bottom spacer */}
        <div className="h-8" />
      </div>
    </div>
  );
}
