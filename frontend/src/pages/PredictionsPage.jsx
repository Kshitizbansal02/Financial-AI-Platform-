// ═══════════════════════════════════════════════════════════════
// NexusFinance — AI Predictions Page
// ═══════════════════════════════════════════════════════════════
import { useState, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, BarChart, Bar, Cell,
} from 'recharts';
import {
  Brain, TrendingUp, TrendingDown, ChevronDown, Sparkles,
  Activity, Clock, Target, Award, Zap, ArrowUpRight,
  ArrowDownRight, BarChart3,
} from 'lucide-react';

import GlassCard from '../components/ui/GlassCard';
import AnimatedNumber from '../components/ui/AnimatedNumber';
import { GradientButton } from '../components/ui/Buttons';
import SparklineChart from '../components/charts/SparklineChart';
import { StaggerContainer, StaggerItem } from '../components/layout/PageTransition';

import {
  SUPPORTED_STOCKS, MODEL_TYPES, getStockData,
  getPredictionData, getModelPerformance,
} from '../data/mockData';

// ── Constants ──────────────────────────────────────────────────
const FORECAST_PERIODS = [
  { label: '1D', days: 1 },
  { label: '7D', days: 7 },
  { label: '30D', days: 30 },
];

// ── Custom Tooltip ─────────────────────────────────────────────
function PredictionTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card p-3 min-w-[180px] !rounded-lg shadow-2xl border border-border-default">
      <p className="text-[11px] text-text-tertiary mb-2 font-mono">{label}</p>
      {payload.map((entry, i) => {
        if (entry.dataKey === 'confidenceBand') return null;
        return (
          <div key={i} className="flex items-center justify-between gap-4 mb-0.5">
            <span className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: entry.color }}
              />
              <span className="text-xs text-text-secondary">{entry.name}</span>
            </span>
            <span className="text-sm font-mono font-semibold text-text-primary">
              ${typeof entry.value === 'number' ? entry.value.toFixed(2) : entry.value}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ── Stock Card ─────────────────────────────────────────────────
function StockCard({ stock, isSelected, onClick }) {
  const stockData = useMemo(() => getStockData(stock.symbol), [stock.symbol]);
  const isPositive = stockData.change >= 0;

  return (
    <motion.button
      id={`stock-card-${stock.symbol}`}
      layout
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`
        relative flex-shrink-0 w-[160px] sm:w-[180px] p-3.5 rounded-xl
        text-left transition-all duration-300 cursor-pointer
        ${isSelected
          ? 'bg-accent-purple/10 border-2 border-accent-purple/50 shadow-glow-purple'
          : 'glass-card glass-card-hover'
        }
      `}
    >
      {isSelected && (
        <motion.div
          layoutId="stock-selector-glow"
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-accent-purple/10 to-accent-pink/5 pointer-events-none"
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
        />
      )}
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xl">{stock.logo}</span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-text-primary truncate">{stock.symbol}</p>
            <p className="text-[10px] text-text-muted truncate">{stock.name}</p>
          </div>
        </div>
        <div className="flex items-end justify-between">
          <span className="text-base font-mono font-bold text-text-primary">
            ${stockData.price.toFixed(2)}
          </span>
          <span
            className={`text-[11px] font-mono font-semibold flex items-center gap-0.5 ${
              isPositive ? 'text-success' : 'text-danger'
            }`}
          >
            {isPositive ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
            {Math.abs(stockData.changePercent)}%
          </span>
        </div>
      </div>
    </motion.button>
  );
}

// ── Mobile Stock Dropdown ──────────────────────────────────────
function MobileStockDropdown({ selectedStock, onSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const selectedData = useMemo(() => {
    const s = SUPPORTED_STOCKS.find(st => st.symbol === selectedStock);
    return s ? { ...s, ...getStockData(s.symbol) } : null;
  }, [selectedStock]);

  return (
    <div className="relative md:hidden" id="mobile-stock-dropdown">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="glass-card w-full px-4 py-3 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">{selectedData?.logo}</span>
          <div>
            <p className="text-sm font-semibold text-text-primary">{selectedData?.symbol}</p>
            <p className="text-xs text-text-muted">{selectedData?.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-bold">${selectedData?.price?.toFixed(2)}</span>
          <motion.span animate={{ rotate: isOpen ? 180 : 0 }}>
            <ChevronDown size={16} className="text-text-tertiary" />
          </motion.span>
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute z-50 top-full left-0 right-0 mt-2 glass-card p-2 max-h-[360px] overflow-y-auto"
          >
            {SUPPORTED_STOCKS.map(stock => {
              const data = getStockData(stock.symbol);
              const isPositive = data.change >= 0;
              return (
                <button
                  key={stock.symbol}
                  id={`mobile-stock-option-${stock.symbol}`}
                  onClick={() => { onSelect(stock.symbol); setIsOpen(false); }}
                  className={`
                    w-full flex items-center justify-between px-3 py-2.5 rounded-lg
                    transition-colors duration-150
                    ${selectedStock === stock.symbol
                      ? 'bg-accent-purple/10 border border-accent-purple/30'
                      : 'hover:bg-surface-hover border border-transparent'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{stock.logo}</span>
                    <div className="text-left">
                      <p className="text-sm font-semibold text-text-primary">{stock.symbol}</p>
                      <p className="text-[10px] text-text-muted">{stock.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-mono font-bold">${data.price.toFixed(2)}</p>
                    <p className={`text-[10px] font-mono ${isPositive ? 'text-success' : 'text-danger'}`}>
                      {isPositive ? '+' : ''}{data.changePercent}%
                    </p>
                  </div>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// Main Predictions Page
// ═══════════════════════════════════════════════════════════════
export default function PredictionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialStock = searchParams.get('stock') || 'AAPL';
  const validInitial = SUPPORTED_STOCKS.some(s => s.symbol === initialStock)
    ? initialStock
    : 'AAPL';

  const [selectedStock, setSelectedStock] = useState(validInitial);
  const [selectedModel, setSelectedModel] = useState('lstm');
  const [forecastDays, setForecastDays] = useState(30);

  // Update search params when stock changes
  const handleStockSelect = useCallback((symbol) => {
    setSelectedStock(symbol);
    setSearchParams({ stock: symbol }, { replace: true });
  }, [setSearchParams]);

  // Memoize data
  const stockData = useMemo(() => getStockData(selectedStock), [selectedStock]);
  const predictionData = useMemo(
    () => getPredictionData(selectedStock, selectedModel, forecastDays),
    [selectedStock, selectedModel, forecastDays]
  );
  const modelPerformance = useMemo(
    () => getModelPerformance(selectedStock),
    [selectedStock]
  );

  // Build combined chart data
  const chartData = useMemo(() => {
    if (!predictionData) return [];
    const { historical, predictions } = predictionData;

    const histEntries = historical.map(d => ({
      date: d.date,
      historical: d.close,
      predicted: null,
      upper: null,
      lower: null,
    }));

    // Bridge: duplicate last historical point as first prediction point
    const lastHist = historical[historical.length - 1];
    const bridge = {
      date: lastHist.date,
      historical: lastHist.close,
      predicted: lastHist.close,
      upper: lastHist.close,
      lower: lastHist.close,
    };

    const predEntries = predictions.map(d => ({
      date: d.date,
      historical: null,
      predicted: d.predicted,
      upper: d.upper,
      lower: d.lower,
    }));

    return [...histEntries, bridge, ...predEntries];
  }, [predictionData]);

  // Reference line date (boundary between historical and predicted)
  const boundaryDate = useMemo(() => {
    if (!predictionData?.historical?.length) return null;
    return predictionData.historical[predictionData.historical.length - 1].date;
  }, [predictionData]);

  // Forecast values for cards
  const forecastCards = useMemo(() => {
    if (!predictionData) return [];
    const currentPrice = stockData.price;
    return FORECAST_PERIODS.map(period => {
      const pred = getPredictionData(selectedStock, selectedModel, period.days);
      if (!pred?.predictions?.length) return null;
      const finalPrediction = pred.predictions[pred.predictions.length - 1];
      const change = finalPrediction.predicted - currentPrice;
      const changePercent = (change / currentPrice) * 100;
      const confidence = (100 - Math.abs(changePercent) * 0.8 - period.days * 0.3).toFixed(1);
      return {
        label: `${period.days === 1 ? '1 Day' : period.days === 7 ? '7 Day' : '30 Day'} Forecast`,
        days: period.days,
        predicted: finalPrediction.predicted,
        change,
        changePercent,
        confidence: Math.min(Math.max(parseFloat(confidence), 60), 98),
        isPositive: change >= 0,
      };
    }).filter(Boolean);
  }, [selectedStock, selectedModel, stockData]);

  // Best model
  const bestModel = useMemo(() => {
    if (!modelPerformance?.length) return null;
    return modelPerformance.reduce((best, m) => (m.r2 > best.r2 ? m : best), modelPerformance[0]);
  }, [modelPerformance]);

  // R² chart data for bar chart
  const r2ChartData = useMemo(() => {
    return modelPerformance.map(m => ({
      name: m.name,
      r2: m.r2,
      color: m.color,
    }));
  }, [modelPerformance]);

  const currentModelInfo = MODEL_TYPES.find(m => m.id === selectedModel);

  return (
    <div className="relative min-h-screen pb-12">
      {/* Background orbs */}
      <div className="bg-orb w-[600px] h-[600px] -top-40 -left-40 bg-accent-purple fixed" />
      <div className="bg-orb w-[400px] h-[400px] top-1/2 right-0 bg-accent-pink fixed" />
      <div className="bg-orb w-[300px] h-[300px] bottom-0 left-1/3 bg-accent-emerald fixed" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {/* ── Page Header ── */}
        <StaggerContainer className="mb-8">
          <StaggerItem>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-2">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <div className="p-2 rounded-xl bg-gradient-to-br from-accent-purple to-accent-pink">
                    <Brain size={20} className="text-white" />
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold">
                    <span className="gradient-text-purple">AI Predictions</span>
                  </h1>
                </div>
                <p className="text-text-tertiary text-sm ml-0 sm:ml-12">
                  Machine learning–powered price forecasting with confidence intervals
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="pulse-live w-2 h-2 rounded-full bg-success inline-block" />
                <span className="text-xs text-text-tertiary font-mono">Models updated live</span>
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>

        {/* ══════════════════════════════════════════════
            SECTION 1 — Stock Selector
            ══════════════════════════════════════════════ */}
        <StaggerContainer className="mb-8">
          <StaggerItem>
            {/* Desktop: horizontal scrollable row */}
            <div className="hidden md:block" id="stock-selector-desktop">
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin -mx-1 px-1">
                {SUPPORTED_STOCKS.map(stock => (
                  <StockCard
                    key={stock.symbol}
                    stock={stock}
                    isSelected={selectedStock === stock.symbol}
                    onClick={() => handleStockSelect(stock.symbol)}
                  />
                ))}
              </div>
            </div>

            {/* Mobile: dropdown */}
            <MobileStockDropdown
              selectedStock={selectedStock}
              onSelect={handleStockSelect}
            />
          </StaggerItem>
        </StaggerContainer>

        {/* ══════════════════════════════════════════════
            SECTION 2 — Prediction Graph
            ══════════════════════════════════════════════ */}
        <StaggerContainer className="mb-8">
          <StaggerItem>
            <GlassCard hover={false} className="!p-0 overflow-hidden" padding="p-0">
              {/* Chart header bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 pb-0">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{stockData?.logo}</span>
                  <div>
                    <h2 className="text-lg font-bold text-text-primary flex items-center gap-2">
                      {stockData?.symbol}
                      <span className="text-sm text-text-tertiary font-normal">
                        Price Prediction
                      </span>
                    </h2>
                    <p className="text-xs text-text-muted">{stockData?.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-wrap">
                  {/* Model selector */}
                  <div className="flex items-center gap-2" id="model-selector">
                    <Zap size={14} className="text-accent-purple" />
                    <select
                      id="model-select"
                      value={selectedModel}
                      onChange={(e) => setSelectedModel(e.target.value)}
                      className="bg-bg-tertiary border border-border-default rounded-lg px-3 py-1.5
                                 text-sm text-text-primary focus:outline-none focus:border-accent-purple/50
                                 cursor-pointer appearance-none pr-8"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2371717A' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 8px center',
                      }}
                    >
                      {MODEL_TYPES.map(model => (
                        <option key={model.id} value={model.id}>{model.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Forecast period tabs */}
                  <div
                    className="flex bg-bg-tertiary rounded-lg p-0.5 border border-border-subtle"
                    id="forecast-period-tabs"
                  >
                    {FORECAST_PERIODS.map(period => (
                      <button
                        key={period.days}
                        id={`forecast-tab-${period.label}`}
                        onClick={() => setForecastDays(period.days)}
                        className={`
                          relative px-3.5 py-1.5 text-xs font-semibold rounded-md
                          transition-all duration-200
                          ${forecastDays === period.days
                            ? 'text-white'
                            : 'text-text-tertiary hover:text-text-secondary'
                          }
                        `}
                      >
                        {forecastDays === period.days && (
                          <motion.div
                            layoutId="forecast-tab-bg"
                            className="absolute inset-0 bg-gradient-to-r from-accent-purple to-accent-pink rounded-md"
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                          />
                        )}
                        <span className="relative z-10">{period.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Model tag */}
              <div className="px-5 pt-3 flex items-center gap-2 flex-wrap">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border"
                  style={{
                    color: currentModelInfo?.color,
                    borderColor: `${currentModelInfo?.color}33`,
                    background: `${currentModelInfo?.color}10`,
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: currentModelInfo?.color }}
                  />
                  {currentModelInfo?.name}
                </span>
                <span className="text-[11px] text-text-muted">
                  {currentModelInfo?.description}
                </span>
              </div>

              {/* Chart */}
              <div className="px-2 sm:px-4 pt-4 pb-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${selectedStock}-${selectedModel}-${forecastDays}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                  >
                    <ResponsiveContainer width="100%" height={400}>
                      <AreaChart data={chartData} margin={{ top: 10, right: 20, left: -5, bottom: 0 }}>
                        <defs>
                          {/* Historical gradient */}
                          <linearGradient id="grad-historical" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#A855F7" stopOpacity={0.3} />
                            <stop offset="100%" stopColor="#A855F7" stopOpacity={0} />
                          </linearGradient>
                          {/* Confidence band gradient */}
                          <linearGradient id="grad-upper" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#EC4899" stopOpacity={0.1} />
                            <stop offset="100%" stopColor="#EC4899" stopOpacity={0.02} />
                          </linearGradient>
                          <linearGradient id="grad-predicted" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#EC4899" stopOpacity={0.15} />
                            <stop offset="100%" stopColor="#EC4899" stopOpacity={0} />
                          </linearGradient>
                        </defs>

                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="rgba(255,255,255,0.04)"
                          vertical={false}
                        />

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
                          minTickGap={50}
                        />
                        <YAxis
                          tick={{ fill: '#71717A', fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                          tickFormatter={(val) => `$${val.toFixed(0)}`}
                          domain={['auto', 'auto']}
                        />

                        <Tooltip content={<PredictionTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.08)' }} />

                        {/* Confidence band — upper */}
                        <Area
                          type="monotone"
                          dataKey="upper"
                          name="Upper Bound"
                          stroke="none"
                          fill="url(#grad-upper)"
                          fillOpacity={1}
                          animationDuration={1500}
                        />
                        {/* Confidence band — lower (clears area below) */}
                        <Area
                          type="monotone"
                          dataKey="lower"
                          name="Lower Bound"
                          stroke="none"
                          fill="#0A0A0A"
                          fillOpacity={0.7}
                          animationDuration={1500}
                        />

                        {/* Historical prices */}
                        <Area
                          type="monotone"
                          dataKey="historical"
                          name="Historical"
                          stroke="#A855F7"
                          strokeWidth={2}
                          fill="url(#grad-historical)"
                          connectNulls={false}
                          animationDuration={1500}
                          animationEasing="ease-out"
                        />

                        {/* Predicted prices */}
                        <Area
                          type="monotone"
                          dataKey="predicted"
                          name="Predicted"
                          stroke="#EC4899"
                          strokeWidth={2}
                          strokeDasharray="6 3"
                          fill="url(#grad-predicted)"
                          connectNulls={false}
                          animationDuration={1500}
                          animationEasing="ease-out"
                        />

                        {/* Boundary reference line */}
                        {boundaryDate && (
                          <ReferenceLine
                            x={boundaryDate}
                            stroke="rgba(255,255,255,0.15)"
                            strokeDasharray="4 4"
                            label={{
                              value: 'Today',
                              position: 'top',
                              fill: '#71717A',
                              fontSize: 11,
                            }}
                          />
                        )}
                      </AreaChart>
                    </ResponsiveContainer>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Chart legend */}
              <div className="flex items-center justify-center gap-6 pb-5 text-xs text-text-tertiary">
                <span className="flex items-center gap-2">
                  <span className="w-6 h-0.5 bg-accent-purple rounded-full" />
                  Historical
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-6 h-0.5 border-t-2 border-dashed border-accent-pink" />
                  Predicted
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-6 h-3 rounded-sm bg-accent-pink/10 border border-accent-pink/20" />
                  Confidence Band
                </span>
              </div>
            </GlassCard>
          </StaggerItem>
        </StaggerContainer>

        {/* ══════════════════════════════════════════════
            SECTION 3 — Forecast Cards
            ══════════════════════════════════════════════ */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-8">
          {forecastCards.map((card, i) => (
            <StaggerItem key={card.label}>
              <GlassCard
                id={`forecast-card-${card.days}d`}
                glow={card.isPositive ? 'emerald' : 'orange'}
                className="relative overflow-hidden"
              >
                {/* Background accent */}
                <div
                  className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl opacity-10 ${
                    card.isPositive ? 'bg-accent-emerald' : 'bg-danger'
                  }`}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg ${
                        card.isPositive
                          ? 'bg-accent-emerald/10 text-accent-emerald'
                          : 'bg-danger/10 text-danger'
                      }`}>
                        {card.isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                      </div>
                      <span className="text-sm font-semibold text-text-secondary">{card.label}</span>
                    </div>
                    <span className="text-[10px] font-mono text-text-muted px-2 py-0.5 rounded-full bg-surface border border-border-subtle">
                      {card.days}D
                    </span>
                  </div>

                  <div className="mb-3">
                    <div className="text-2xl font-bold font-mono text-text-primary">
                      <AnimatedNumber value={card.predicted} prefix="$" decimals={2} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span
                      className={`text-sm font-mono font-semibold flex items-center gap-1 ${
                        card.isPositive ? 'text-success' : 'text-danger'
                      }`}
                    >
                      {card.isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      {card.isPositive ? '+' : ''}{card.changePercent.toFixed(2)}%
                      <span className="text-text-muted text-xs ml-1">
                        ({card.isPositive ? '+' : ''}${card.change.toFixed(2)})
                      </span>
                    </span>
                    <div className="flex items-center gap-1.5">
                      <Target size={12} className="text-accent-purple" />
                      <span className="text-xs font-mono text-text-tertiary">
                        {card.confidence}%
                      </span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* ══════════════════════════════════════════════
            SECTION 4 — Model Performance Comparison
            ══════════════════════════════════════════════ */}
        <StaggerContainer className="mb-8">
          <StaggerItem>
            <GlassCard hover={false} padding="p-0" className="overflow-hidden">
              {/* Section header */}
              <div className="p-5 pb-4 border-b border-border-subtle">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-gradient-to-br from-accent-emerald to-cyan-500">
                      <BarChart3 size={18} className="text-white" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-text-primary">
                        Model Performance Comparison
                      </h2>
                      <p className="text-xs text-text-muted">
                        Comparing all 6 ML models for {stockData?.symbol}
                      </p>
                    </div>
                  </div>
                  {bestModel && (
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-emerald/10 border border-accent-emerald/20">
                      <Award size={14} className="text-accent-emerald" />
                      <span className="text-xs font-semibold text-accent-emerald">
                        Best: {bestModel.name}
                      </span>
                      <span className="text-[10px] font-mono text-accent-emerald/70">
                        R² {bestModel.r2}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* R² Bar Chart */}
              <div className="p-5 border-b border-border-subtle">
                <p className="text-xs text-text-muted mb-3 font-medium">R² Score Comparison</p>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <ResponsiveContainer width="100%" height={180}>
                    <BarChart data={r2ChartData} margin={{ top: 5, right: 10, left: -15, bottom: 5 }}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.04)"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="name"
                        tick={{ fill: '#71717A', fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                        interval={0}
                        angle={-20}
                        textAnchor="end"
                        height={45}
                      />
                      <YAxis
                        tick={{ fill: '#71717A', fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                        domain={[0.8, 1]}
                        tickFormatter={(val) => val.toFixed(2)}
                      />
                      <Tooltip
                        content={({ active, payload }) => {
                          if (!active || !payload?.length) return null;
                          return (
                            <div className="glass-card p-3 !rounded-lg shadow-2xl">
                              <p className="text-xs text-text-secondary mb-1">{payload[0].payload.name}</p>
                              <p className="text-sm font-mono font-bold text-text-primary">
                                R² = {payload[0].value.toFixed(4)}
                              </p>
                            </div>
                          );
                        }}
                        cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                      />
                      <Bar dataKey="r2" radius={[4, 4, 0, 0]} animationDuration={1200}>
                        {r2ChartData.map((entry, index) => (
                          <Cell key={index} fill={entry.color} fillOpacity={0.8} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </motion.div>
              </div>

              {/* Performance table */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px]" id="model-performance-table">
                  <thead>
                    <tr className="border-b border-border-subtle">
                      {['Model', 'RMSE', 'MAE', 'MAPE', 'R² Score', 'Training Time'].map(header => (
                        <th
                          key={header}
                          className="px-5 py-3 text-left text-[11px] font-semibold text-text-muted uppercase tracking-wider"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {modelPerformance.map((model, i) => {
                      const isBest = bestModel?.id === model.id;
                      return (
                        <motion.tr
                          key={model.id}
                          id={`model-row-${model.id}`}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: i * 0.06 }}
                          className={`
                            border-b border-border-subtle last:border-b-0
                            transition-colors duration-150
                            ${isBest ? 'bg-accent-emerald/5' : 'hover:bg-surface-hover'}
                          `}
                        >
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-3">
                              <span
                                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                                style={{ background: model.color }}
                              />
                              <div>
                                <span className="text-sm font-semibold text-text-primary flex items-center gap-2">
                                  {model.name}
                                  {isBest && (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-accent-emerald/15 text-accent-emerald border border-accent-emerald/20">
                                      <Award size={10} />
                                      BEST
                                    </span>
                                  )}
                                </span>
                                <span className="text-[10px] text-text-muted">{model.description}</span>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-3.5 text-sm font-mono text-text-secondary">
                            {model.rmse}
                          </td>
                          <td className="px-5 py-3.5 text-sm font-mono text-text-secondary">
                            {model.mae}
                          </td>
                          <td className="px-5 py-3.5 text-sm font-mono text-text-secondary">
                            {model.mape}%
                          </td>
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-mono font-bold text-text-primary">
                                {model.r2}
                              </span>
                              {/* Mini bar */}
                              <div className="w-16 h-1.5 rounded-full bg-bg-tertiary overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${(model.r2 / 1) * 100}%` }}
                                  transition={{ duration: 0.8, delay: i * 0.08 }}
                                  className="h-full rounded-full"
                                  style={{ background: model.color }}
                                />
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-1.5 text-sm font-mono text-text-tertiary">
                              <Clock size={12} />
                              {model.trainingTime}
                            </div>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </div>
  );
}
