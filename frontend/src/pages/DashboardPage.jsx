import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Brain,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  Eye,
  ListPlus,
  Zap,
  Target,
  Clock,
} from 'lucide-react';

import GlassCard from '../components/ui/GlassCard';
import AnimatedNumber from '../components/ui/AnimatedNumber';
import { GradientButton } from '../components/ui/Buttons';
import SparklineChart from '../components/charts/SparklineChart';
import StockChart from '../components/charts/StockChart';
import { StaggerContainer, StaggerItem } from '../components/layout/PageTransition';

import {
  getPortfolioData,
  getTopGainers,
  getTopLosers,
  getPredictionData,
  getStockData,
} from '../data/mockData';

// ═══════════════════════════════════════════════
// Mock Market Indices
// ═══════════════════════════════════════════════
const MARKET_INDICES = [
  { name: 'S&P 500', value: 5842.17, change: 0.73, sparkline: Array.from({ length: 20 }, (_, i) => 5700 + Math.random() * 200) },
  { name: 'NASDAQ', value: 18892.45, change: 1.12, sparkline: Array.from({ length: 20 }, (_, i) => 18500 + Math.random() * 500) },
  { name: 'DOW', value: 42587.33, change: -0.28, sparkline: Array.from({ length: 20 }, (_, i) => 42200 + Math.random() * 600) },
];

const PREDICTION_STOCKS = ['AAPL', 'NVDA', 'TSLA'];
const PREDICTION_MODELS = ['lstm', 'bilstm', 'gru'];
const PREDICTION_GLOWS = ['purple', 'emerald', 'orange'];
const PREDICTION_COLORS = ['#A855F7', '#10B981', '#F97316'];
const PREDICTION_CONFIDENCE = [94.2, 91.7, 87.5];

// ═══════════════════════════════════════════════
// Dashboard Page
// ═══════════════════════════════════════════════
export default function DashboardPage() {
  const navigate = useNavigate();

  // Memoize data to avoid re-generation on every render
  const portfolio = useMemo(() => getPortfolioData(), []);
  const topGainers = useMemo(() => getTopGainers(), []);
  const topLosers = useMemo(() => getTopLosers(), []);

  const predictions = useMemo(
    () =>
      PREDICTION_STOCKS.map((symbol, i) => {
        const stock = getStockData(symbol);
        const pred = getPredictionData(symbol, PREDICTION_MODELS[i], 14);
        const lastPredicted = pred.predictions[pred.predictions.length - 1];
        return {
          symbol,
          name: stock.name,
          logo: stock.logo,
          currentPrice: stock.price,
          predictedPrice: lastPredicted.predicted,
          confidence: PREDICTION_CONFIDENCE[i],
          model: PREDICTION_MODELS[i],
          glow: PREDICTION_GLOWS[i],
          color: PREDICTION_COLORS[i],
          chartData: [
            ...pred.historical.slice(-20).map((d) => ({ date: d.date, value: d.close })),
            ...pred.predictions.slice(0, 10).map((d) => ({ date: d.date, value: d.predicted })),
          ],
        };
      }),
    []
  );

  const isPositiveDay = portfolio.dayChange >= 0;

  return (
    <div className="relative min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      {/* ── Background orbs ── */}
      <div className="bg-orb w-[500px] h-[500px] bg-accent-purple -top-40 -right-40 fixed" />
      <div className="bg-orb w-[400px] h-[400px] bg-accent-pink bottom-20 -left-40 fixed" />

      {/* ── Page Header ── */}
      <div className="mb-8">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl sm:text-3xl font-bold text-text-primary"
        >
          Good {getGreeting()},{' '}
          <span className="gradient-text-purple">Investor</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-text-tertiary mt-1 text-sm sm:text-base"
        >
          Here's your portfolio overview and market insights
        </motion.p>
      </div>

      <StaggerContainer className="space-y-6">
        {/* ═══════════════════════════════════════════════
            1. PORTFOLIO VALUE CARD (full width)
            ═══════════════════════════════════════════════ */}
        <StaggerItem>
          <GlassCard
            id="portfolio-value-card"
            glow="purple"
            hover={false}
            className="relative overflow-hidden"
          >
            {/* Subtle gradient accent line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent-purple via-accent-pink to-accent-orange" />

            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              {/* Left: Value info */}
              <div className="flex-shrink-0">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-accent-purple/10 flex items-center justify-center">
                    <Activity className="w-4 h-4 text-accent-purple" />
                  </div>
                  <span className="text-sm text-text-tertiary font-medium uppercase tracking-wider">
                    Portfolio Value
                  </span>
                </div>
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary">
                  <AnimatedNumber
                    value={portfolio.totalValue}
                    prefix="$"
                    decimals={2}
                    duration={2}
                  />
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <div
                    className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${
                      isPositiveDay
                        ? 'bg-success/10 text-success'
                        : 'bg-danger/10 text-danger'
                    }`}
                  >
                    {isPositiveDay ? (
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowDownRight className="w-3.5 h-3.5" />
                    )}
                    <AnimatedNumber
                      value={Math.abs(portfolio.dayChange)}
                      prefix={isPositiveDay ? '+$' : '-$'}
                      decimals={2}
                    />
                  </div>
                  <span
                    className={`text-sm font-mono ${
                      isPositiveDay ? 'text-success' : 'text-danger'
                    }`}
                  >
                    ({isPositiveDay ? '+' : ''}
                    {portfolio.dayChangePercent.toFixed(2)}%)
                  </span>
                  <span className="text-text-muted text-xs">Today</span>
                </div>
              </div>

              {/* Right: Mini chart */}
              <div className="flex-1 min-w-0 lg:max-w-[65%]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-text-muted">90-Day Performance</span>
                  <span className="text-xs text-text-tertiary font-mono">
                    {portfolio.history[0]?.date} → {portfolio.history[portfolio.history.length - 1]?.date}
                  </span>
                </div>
                <StockChart
                  data={portfolio.history}
                  dataKeys={[{ key: 'value', color: '#A855F7', name: 'Portfolio' }]}
                  height={200}
                  showGrid={false}
                  showAxis={true}
                  gradient={true}
                />
              </div>
            </div>
          </GlassCard>
        </StaggerItem>

        {/* ═══════════════════════════════════════════════
            2. MARKET SUMMARY (2-col on desktop)
            ═══════════════════════════════════════════════ */}
        <StaggerItem>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Market Status Card */}
            <GlassCard id="market-status-card" hover={false}>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-accent-emerald" />
                  <h3 className="text-lg font-semibold text-text-primary">Market Status</h3>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 border border-success/20">
                  <span className="w-2 h-2 rounded-full bg-success pulse-live" />
                  <span className="text-xs font-semibold text-success uppercase tracking-wide">
                    Open
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {MARKET_INDICES.map((index) => {
                  const positive = index.change >= 0;
                  return (
                    <motion.div
                      key={index.name}
                      whileHover={{ x: 4 }}
                      className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-surface-hover transition-colors"
                    >
                      <div>
                        <p className="text-sm font-medium text-text-primary">{index.name}</p>
                        <p className="text-lg font-mono font-semibold text-text-primary">
                          <AnimatedNumber value={index.value} decimals={2} />
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <SparklineChart
                          data={index.sparkline}
                          color={positive ? '#10B981' : '#EF4444'}
                          width={64}
                          height={28}
                        />
                        <span
                          className={`text-sm font-mono font-semibold ${
                            positive ? 'text-success' : 'text-danger'
                          }`}
                        >
                          {positive ? '+' : ''}
                          {index.change.toFixed(2)}%
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </GlassCard>

            {/* AI Predictions Summary Card */}
            <GlassCard id="ai-summary-card" glow="pink" hover={false}>
              <div className="flex items-center gap-2 mb-5">
                <Brain className="w-5 h-5 text-accent-pink" />
                <h3 className="text-lg font-semibold text-text-primary">AI Predictions Summary</h3>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-5">
                <div className="glass-card p-4 text-center rounded-xl">
                  <div className="text-2xl font-bold font-mono gradient-text-purple">
                    <AnimatedNumber value={247} decimals={0} />
                  </div>
                  <p className="text-xs text-text-tertiary mt-1">Predictions Today</p>
                </div>
                <div className="glass-card p-4 text-center rounded-xl">
                  <div className="text-2xl font-bold font-mono gradient-text-emerald">
                    <AnimatedNumber value={92.4} decimals={1} suffix="%" />
                  </div>
                  <p className="text-xs text-text-tertiary mt-1">Accuracy Rate</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 px-3 rounded-xl bg-surface">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-accent-orange" />
                    <span className="text-sm text-text-secondary">Active Models</span>
                  </div>
                  <span className="text-sm font-mono font-semibold text-text-primary">6</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 rounded-xl bg-surface">
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-accent-emerald" />
                    <span className="text-sm text-text-secondary">Best Model</span>
                  </div>
                  <span className="text-sm font-mono font-semibold text-accent-emerald">BiLSTM</span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 rounded-xl bg-surface">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-accent-purple" />
                    <span className="text-sm text-text-secondary">Last Trained</span>
                  </div>
                  <span className="text-sm font-mono font-semibold text-text-primary">2h ago</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </StaggerItem>

        {/* ═══════════════════════════════════════════════
            3. TOP GAINERS & LOSERS (side by side)
            ═══════════════════════════════════════════════ */}
        <StaggerItem>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Top Gainers */}
            <GlassCard id="top-gainers-card" glow="emerald" hover={false}>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-success" />
                <h3 className="text-lg font-semibold text-text-primary">Top Gainers</h3>
              </div>
              <div className="space-y-1">
                {topGainers.slice(0, 5).map((stock, i) => (
                  <motion.div
                    key={stock.symbol}
                    id={`gainer-${stock.symbol}`}
                    whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.04)' }}
                    className="flex items-center justify-between py-2.5 px-3 rounded-xl transition-colors cursor-pointer"
                    onClick={() => navigate(`/predictions?stock=${stock.symbol}`)}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xl">{stock.logo}</span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-text-primary truncate">
                          {stock.symbol}
                        </p>
                        <p className="text-xs text-text-muted truncate">{stock.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <SparklineChart
                        data={stock.sparkline}
                        color="#10B981"
                        width={56}
                        height={24}
                      />
                      <div className="text-right">
                        <p className="text-sm font-mono font-semibold text-text-primary">
                          ${stock.price.toFixed(2)}
                        </p>
                        <p className="text-xs font-mono text-success">
                          +{stock.changePercent.toFixed(2)}%
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>

            {/* Top Losers */}
            <GlassCard id="top-losers-card" hover={false}>
              <div className="flex items-center gap-2 mb-4">
                <TrendingDown className="w-5 h-5 text-danger" />
                <h3 className="text-lg font-semibold text-text-primary">Top Losers</h3>
              </div>
              <div className="space-y-1">
                {topLosers.slice(0, 5).map((stock, i) => (
                  <motion.div
                    key={stock.symbol}
                    id={`loser-${stock.symbol}`}
                    whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.04)' }}
                    className="flex items-center justify-between py-2.5 px-3 rounded-xl transition-colors cursor-pointer"
                    onClick={() => navigate(`/predictions?stock=${stock.symbol}`)}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xl">{stock.logo}</span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-text-primary truncate">
                          {stock.symbol}
                        </p>
                        <p className="text-xs text-text-muted truncate">{stock.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <SparklineChart
                        data={stock.sparkline}
                        color="#EF4444"
                        width={56}
                        height={24}
                      />
                      <div className="text-right">
                        <p className="text-sm font-mono font-semibold text-text-primary">
                          ${stock.price.toFixed(2)}
                        </p>
                        <p className="text-xs font-mono text-danger">
                          {stock.changePercent.toFixed(2)}%
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </div>
        </StaggerItem>

        {/* ═══════════════════════════════════════════════
            4. PREDICTION SUMMARY (full width, 3-col grid)
            ═══════════════════════════════════════════════ */}
        <StaggerItem>
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent-purple" />
            <h2 className="text-xl font-bold text-text-primary">Latest AI Predictions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {predictions.map((pred, i) => {
              const priceChange = pred.predictedPrice - pred.currentPrice;
              const priceChangePercent = (priceChange / pred.currentPrice) * 100;
              const isUp = priceChange >= 0;

              return (
                <GlassCard
                  key={pred.symbol}
                  id={`prediction-${pred.symbol}`}
                  glow={pred.glow}
                  className="relative overflow-hidden"
                  onClick={() => navigate(`/predictions?stock=${pred.symbol}`)}
                >
                  {/* Top accent line */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{
                      background: `linear-gradient(90deg, ${pred.color}, transparent)`,
                    }}
                  />

                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">{pred.logo}</span>
                      <div>
                        <p className="text-sm font-bold text-text-primary">{pred.symbol}</p>
                        <p className="text-xs text-text-muted">{pred.name}</p>
                      </div>
                    </div>
                    <div
                      className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold uppercase tracking-wide"
                      style={{
                        backgroundColor: `${pred.color}15`,
                        color: pred.color,
                      }}
                    >
                      {pred.model}
                    </div>
                  </div>

                  {/* Prices */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-text-muted mb-0.5">Current</p>
                      <p className="text-lg font-mono font-bold text-text-primary">
                        ${pred.currentPrice.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-text-muted mb-0.5">Predicted (14d)</p>
                      <p
                        className={`text-lg font-mono font-bold ${
                          isUp ? 'text-success' : 'text-danger'
                        }`}
                      >
                        ${pred.predictedPrice.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Mini Chart */}
                  <div className="mb-4 -mx-2">
                    <StockChart
                      data={pred.chartData}
                      dataKeys={[{ key: 'value', color: pred.color, name: 'Price' }]}
                      height={120}
                      showGrid={false}
                      showAxis={false}
                      gradient={true}
                    />
                  </div>

                  {/* Footer stats */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5 text-text-muted" />
                      <span className="text-xs text-text-tertiary">Confidence</span>
                      <span
                        className="text-xs font-mono font-bold"
                        style={{ color: pred.color }}
                      >
                        {pred.confidence}%
                      </span>
                    </div>
                    <div
                      className={`flex items-center gap-1 text-xs font-mono font-semibold ${
                        isUp ? 'text-success' : 'text-danger'
                      }`}
                    >
                      {isUp ? (
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowDownRight className="w-3.5 h-3.5" />
                      )}
                      {isUp ? '+' : ''}
                      {priceChangePercent.toFixed(2)}%
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </StaggerItem>

        {/* ═══════════════════════════════════════════════
            5. QUICK ACTIONS ROW
            ═══════════════════════════════════════════════ */}
        <StaggerItem>
          <GlassCard hover={false} className="!bg-transparent border-none shadow-none" padding="p-0">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <GradientButton
                id="btn-new-prediction"
                variant="purple"
                size="lg"
                onClick={() => navigate('/predictions')}
                className="flex items-center justify-center gap-2 flex-1 sm:flex-none"
              >
                <Sparkles className="w-4 h-4" />
                New Prediction
              </GradientButton>

              <GradientButton
                id="btn-view-analytics"
                variant="emerald"
                size="lg"
                onClick={() => navigate('/analytics')}
                className="flex items-center justify-center gap-2 flex-1 sm:flex-none"
              >
                <BarChart3 className="w-4 h-4" />
                View Analytics
              </GradientButton>

              <GradientButton
                id="btn-manage-watchlist"
                variant="orange"
                size="lg"
                onClick={() => navigate('/watchlist')}
                className="flex items-center justify-center gap-2 flex-1 sm:flex-none"
              >
                <Eye className="w-4 h-4" />
                Manage Watchlist
              </GradientButton>
            </div>
          </GlassCard>
        </StaggerItem>
      </StaggerContainer>
    </div>
  );
}

// ── Helper: Greeting based on time of day ──
function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Morning';
  if (hour < 17) return 'Afternoon';
  return 'Evening';
}
