// ═══════════════════════════════════════════════
// NexusFinance — Landing Page
// Premium fintech startup landing page
// ═══════════════════════════════════════════════

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  Brain, BarChart3, PieChart, Activity, Eye, TrendingUp,
  ArrowRight, Zap, ChevronRight, Layers, Shield, Sparkles,
  LineChart, Database, Cpu, Globe, MessageCircle, ExternalLink,
  Menu, X,
} from 'lucide-react';

import GlassCard from '../components/ui/GlassCard';
import AnimatedNumber from '../components/ui/AnimatedNumber';
import { GradientButton } from '../components/ui/Buttons';
import SparklineChart from '../components/charts/SparklineChart';
import StockChart from '../components/charts/StockChart';
import { StaggerContainer, StaggerItem } from '../components/layout/PageTransition';
import {
  SUPPORTED_STOCKS,
  MODEL_TYPES,
  getStockData,
  getAllStocksData,
  getPredictionData,
} from '../data/mockData';

// ─── Animation Variants ─────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 20, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const wordReveal = {
  hidden: { opacity: 0, y: 12 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1],
    },
  }),
};

// ─── Section Wrapper with InView Trigger ─────────
function Section({ children, className = '', id }) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={staggerContainer}
      className={`relative ${className}`}
    >
      {children}
    </motion.section>
  );
}

// ─── Sticky Navbar ───────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = useCallback((id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const navLinks = [
    { label: 'Features', target: 'features' },
    { label: 'Models', target: 'tech-stack' },
    { label: 'Demo', target: 'live-demo' },
  ];

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-card !rounded-none !border-x-0 !border-t-0 shadow-lg'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container-section">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            id="nav-logo"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center">
              <Zap className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-text-primary">
              Nexus<span className="gradient-text-purple">Finance</span>
            </span>
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.target}
                id={`nav-${link.target}`}
                onClick={() => scrollTo(link.target)}
                className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-200 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <GradientButton
              id="nav-get-started"
              variant="purple"
              size="sm"
              onClick={() => navigate('/dashboard')}
            >
              Get Started <ArrowRight className="w-3.5 h-3.5 inline ml-1" />
            </GradientButton>
          </div>

          {/* Mobile menu button */}
          <button
            id="nav-mobile-toggle"
            className="md:hidden p-2 text-text-secondary hover:text-text-primary"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-card !rounded-none !border-x-0 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.target}
                  onClick={() => scrollTo(link.target)}
                  className="block w-full text-left px-3 py-2 text-sm text-text-secondary hover:text-text-primary transition-colors rounded-lg hover:bg-surface-hover"
                >
                  {link.label}
                </button>
              ))}
              <GradientButton
                variant="purple"
                size="sm"
                className="w-full mt-2"
                onClick={() => { setMobileOpen(false); navigate('/dashboard'); }}
              >
                Get Started
              </GradientButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ─── Floating Stock Card ─────────────────────────
function FloatingStockCard({ stock, delay, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      className={`animate-float glass-card p-3 sm:p-4 w-44 sm:w-52 ${className}`}
      style={{ animationDelay: `${delay * 1000}ms` }}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{stock.logo}</span>
          <span className="text-xs font-semibold text-text-primary">{stock.symbol}</span>
        </div>
        <span className={`text-xs font-mono font-semibold ${
          stock.change >= 0 ? 'text-success' : 'text-danger'
        }`}>
          {stock.change >= 0 ? '+' : ''}{stock.changePercent}%
        </span>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-sm font-mono font-bold text-text-primary">
          ${stock.price.toLocaleString()}
        </span>
        <SparklineChart data={stock.sparkline} width={60} height={24} />
      </div>
    </motion.div>
  );
}

// ─── Hero Section ────────────────────────────────
function HeroSection() {
  const navigate = useNavigate();
  const heroStocks = useMemo(() => {
    const symbols = ['AAPL', 'NVDA', 'TSLA', 'MSFT'];
    return symbols.map((s) => getStockData(s));
  }, []);

  const headlineWords = ['AI-Powered', 'Stock', 'Predictions'];
  const stats = [
    { value: '6', label: 'ML Models', icon: Brain },
    { value: '10+', label: 'Stocks', icon: BarChart3 },
    { value: '99.2%', label: 'Uptime', icon: Shield },
    { value: 'Real-time', label: 'Data', icon: Activity, noWrap: true },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-[120px] pb-[100px]"
    >
      {/* Background Orbs */}
      <div className="bg-orb w-[500px] h-[500px] bg-accent-purple top-[-10%] left-[-10%]" />
      <div className="bg-orb w-[400px] h-[400px] bg-accent-pink top-[20%] right-[-5%]" />
      <div className="bg-orb w-[350px] h-[350px] bg-accent-emerald bottom-[5%] left-[20%]" />

      {/* Dot Grid Overlay */}
      <div className="absolute inset-0 dot-grid" />

      {/* Content */}
      <div className="relative z-20 container-narrow text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-purple/30 bg-accent-purple/5 mb-12"
        >
          <span className="pulse-live w-2 h-2 rounded-full bg-accent-emerald inline-block" />
          <span className="text-xs font-medium text-accent-purple-light">
            Powered by 6 ML Models — Live Now
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="mb-10">
          {headlineWords.map((word, i) => (
            <motion.span
              key={word}
              custom={i}
              variants={wordReveal}
              initial="hidden"
              animate="visible"
              className="inline-block gradient-text-purple text-hero"
              style={{ marginRight: '0.25em' }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-body max-w-xl mx-auto mb-14 leading-relaxed"
        >
          Harness the power of 6 advanced ML models to predict stock prices
          with institutional-grade accuracy.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 lg:mb-20"
        >
          <GradientButton
            id="hero-launch-dashboard"
            variant="purple"
            size="lg"
            onClick={() => navigate('/dashboard')}
          >
            Launch Dashboard <ArrowRight className="w-4 h-4 inline ml-2" />
          </GradientButton>
          <GradientButton
            id="hero-view-demo"
            variant="ghost"
            size="lg"
            onClick={() => {
              const el = document.getElementById('live-demo');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            View Demo <ChevronRight className="w-4 h-4 inline ml-1" />
          </GradientButton>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 max-w-2xl mx-auto mb-0"
        >
          {stats.map((stat, i) => (
            <div key={stat.label} className="text-center">
              <div className="flex items-center justify-center mb-1.5">
                <stat.icon className="w-4 h-4 text-accent-purple mr-2 shrink-0" />
                <span className={`text-lg sm:text-xl font-bold font-mono text-text-primary ${stat.noWrap ? 'whitespace-nowrap' : ''}`}>
                  {stat.value}
                </span>
              </div>
              <span className="text-xs text-text-tertiary">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Floating Stock Cards — positioned outside content area, behind text */}
        <div className="hidden 2xl:block pointer-events-none" style={{ zIndex: 1 }}>
          <FloatingStockCard
            stock={heroStocks[0]}
            delay={1.1}
            className="absolute top-[18%] left-[1%] rotate-[-3deg] opacity-60"
          />
          <FloatingStockCard
            stock={heroStocks[1]}
            delay={1.3}
            className="absolute top-[25%] right-[1%] rotate-[2deg] opacity-60"
          />
          <FloatingStockCard
            stock={heroStocks[2]}
            delay={1.5}
            className="absolute bottom-[30%] left-[2%] rotate-[1deg] opacity-60"
          />
          <FloatingStockCard
            stock={heroStocks[3]}
            delay={1.7}
            className="absolute bottom-[18%] right-[1%] rotate-[-2deg] opacity-60"
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border-2 border-border-default flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2 rounded-full bg-accent-purple" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ─── Features Section ────────────────────────────
function FeaturesSection() {
  const features = [
    {
      icon: Brain,
      title: 'Multi-Model Predictions',
      description:
        'Compare predictions from LSTM, BiLSTM, GRU, Random Forest, XGBoost, and Prophet models side by side.',
      glow: 'purple',
      gradient: 'from-accent-purple to-accent-pink',
    },
    {
      icon: Activity,
      title: 'Real-Time Data',
      description:
        'Live market feeds with sub-second latency. Track price movements as they happen across global markets.',
      glow: 'emerald',
      gradient: 'from-accent-emerald to-cyan-500',
    },
    {
      icon: PieChart,
      title: 'Portfolio Analytics',
      description:
        'Comprehensive portfolio tracking with allocation breakdowns, performance metrics, and risk analysis.',
      glow: 'pink',
      gradient: 'from-accent-pink to-rose-500',
    },
    {
      icon: Layers,
      title: 'Market Heatmaps',
      description:
        'Visualize sector performance with interactive heatmaps. Spot trends before the market catches on.',
      glow: 'orange',
      gradient: 'from-accent-orange to-red-500',
    },
    {
      icon: Eye,
      title: 'Smart Watchlists',
      description:
        'AI-curated watchlists that adapt to your trading style. Get alerts when opportunities emerge.',
      glow: 'purple',
      gradient: 'from-indigo-500 to-accent-purple',
    },
    {
      icon: TrendingUp,
      title: 'Performance Tracking',
      description:
        'Track model accuracy over time with detailed backtesting metrics. Know which model works best.',
      glow: 'emerald',
      gradient: 'from-teal-500 to-accent-emerald',
    },
  ];

  return (
    <Section id="features" className="section-gap px-4 sm:px-6 lg:px-8">
      <div className="container-section">
        {/* Section Header */}
        <motion.div variants={fadeUp} className="text-center heading-gap">
          <span className="text-label text-accent-purple mb-3 block">
            Features
          </span>
          <h2 className="text-section-heading mb-4">
            <span className="gradient-text-purple">Institutional-Grade</span>{' '}
            <span className="text-text-primary">Analytics</span>
          </h2>
          <p className="text-body max-w-xl mx-auto">
            Everything you need to make data-driven investment decisions,
            powered by cutting-edge machine learning.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              variants={fadeUp}
              custom={i}
            >
              <GlassCard
                id={`feature-card-${i}`}
                glow={feature.glow}
                className="h-full group"
                padding="p-8"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-card-title text-text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-body-sm leading-relaxed">
                  {feature.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ─── Market Overview (Ticker Strip) ──────────────
function MarketOverviewSection() {
  const allStocks = useMemo(() => getAllStocksData(), []);

  // Duplicate for infinite scroll illusion
  const tickerData = useMemo(() => [...allStocks, ...allStocks], [allStocks]);

  return (
    <Section id="market-overview" className="section-gap-sm overflow-hidden">
      <div className="container-section heading-gap">
        <motion.div variants={fadeUp} className="text-center">
          <span className="text-label text-accent-emerald mb-3 block">
            Market Overview
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary">
            Live Market Ticker
          </h2>
        </motion.div>
      </div>

      {/* Scrolling Ticker */}
      <motion.div variants={fadeIn} className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-bg-primary to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-bg-primary to-transparent z-10 pointer-events-none" />

        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="flex gap-5 w-max"
        >
          {tickerData.map((stock, i) => (
            <div
              key={`${stock.symbol}-${i}`}
              className="glass-card px-6 py-4 flex items-center gap-5 min-w-[240px] shrink-0"
            >
              <span className="text-xl">{stock.logo}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-text-primary truncate">
                    {stock.symbol}
                  </span>
                  <span className={`text-xs font-mono font-bold ${
                    stock.change >= 0 ? 'text-success' : 'text-danger'
                  }`}>
                    {stock.change >= 0 ? '+' : ''}{stock.changePercent}%
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 mt-1">
                  <span className="text-xs font-mono text-text-secondary">
                    ${stock.price.toLocaleString()}
                  </span>
                  <SparklineChart data={stock.sparkline} width={50} height={18} />
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  );
}

// ─── Live Demo Section ───────────────────────────
function LiveDemoSection() {
  const demoSymbols = ['AAPL', 'NVDA', 'TSLA', 'MSFT', 'AMZN'];
  const [activeSymbol, setActiveSymbol] = useState('AAPL');

  const chartData = useMemo(() => {
    const prediction = getPredictionData(activeSymbol, 'lstm', 30);
    if (!prediction) return [];

    const historical = prediction.historical.map((d) => ({
      date: d.date,
      close: d.close,
      predicted: null,
    }));

    const predictions = prediction.predictions.map((d) => ({
      date: d.date,
      close: null,
      predicted: d.predicted,
    }));

    // Bridge: connect last historical point to first prediction
    if (historical.length > 0 && predictions.length > 0) {
      predictions[0].close = historical[historical.length - 1].close;
    }

    return [...historical, ...predictions];
  }, [activeSymbol]);

  const stockInfo = useMemo(() => getStockData(activeSymbol), [activeSymbol]);

  return (
    <Section id="live-demo" className="section-gap px-4 sm:px-6 lg:px-8">
      <div className="container-section">
        {/* Section Header */}
        <motion.div variants={fadeUp} className="text-center heading-gap">
          <span className="text-label text-accent-pink mb-3 block">
            Interactive Demo
          </span>
          <h2 className="text-section-heading mb-4">
            See <span className="gradient-text-purple">Predictions</span> in Action
          </h2>
          <p className="text-body max-w-xl mx-auto">
            Toggle between stocks and watch our ML models forecast future prices.
          </p>
        </motion.div>

        {/* Stock Toggle Buttons */}
        <motion.div
          variants={fadeUp}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
          {demoSymbols.map((symbol) => {
            const stock = SUPPORTED_STOCKS.find((s) => s.symbol === symbol);
            const isActive = activeSymbol === symbol;
            return (
              <motion.button
                key={symbol}
                id={`demo-toggle-${symbol}`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveSymbol(symbol)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-accent-purple to-accent-pink text-white shadow-glow-purple'
                    : 'glass-card text-text-secondary hover:text-text-primary hover:bg-surface-hover'
                }`}
              >
                <span className="mr-1.5">{stock?.logo}</span>
                {symbol}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Chart Card */}
        <motion.div variants={fadeUp}>
          <GlassCard padding="p-6 lg:p-8" hover={false} className="gradient-border">
            {/* Chart Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{stockInfo?.logo}</span>
                <div>
                  <h3 className="text-lg font-bold text-text-primary">
                    {stockInfo?.name}
                  </h3>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-sm font-mono font-semibold text-text-primary">
                      ${stockInfo?.price.toLocaleString()}
                    </span>
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md ${
                      stockInfo?.change >= 0
                        ? 'bg-success/10 text-success'
                        : 'bg-danger/10 text-danger'
                    }`}>
                      {stockInfo?.change >= 0 ? '+' : ''}{stockInfo?.change} ({stockInfo?.changePercent}%)
                    </span>
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-0.5 rounded-full bg-accent-purple" />
                  <span className="text-xs text-text-tertiary">Historical</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-0.5 rounded-full bg-accent-emerald" />
                  <span className="text-xs text-text-tertiary">LSTM Prediction</span>
                </div>
              </div>
            </div>

            {/* Chart */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSymbol}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <StockChart
                  data={chartData}
                  dataKeys={[
                    { key: 'close', color: '#A855F7', name: 'Historical' },
                    { key: 'predicted', color: '#10B981', name: 'Predicted' },
                  ]}
                  height={420}
                  showGrid
                  showAxis
                  gradient
                />
              </motion.div>
            </AnimatePresence>
          </GlassCard>
        </motion.div>
      </div>
    </Section>
  );
}

// ─── Tech Stack / Models Section ─────────────────
function TechStackSection() {
  const modelIcons = {
    lstm: Cpu,
    bilstm: Layers,
    gru: Database,
    random_forest: Sparkles,
    xgboost: Zap,
    prophet: LineChart,
  };

  return (
    <Section id="tech-stack" className="section-gap px-4 sm:px-6 lg:px-8">
      <div className="container-section">
        {/* Section Header */}
        <motion.div variants={fadeUp} className="text-center heading-gap">
          <span className="text-label text-accent-orange mb-3 block">
            Technology
          </span>
          <h2 className="text-section-heading mb-4">
            <span className="gradient-text-multi">6 ML Models.</span>{' '}
            <span className="text-text-primary">One Platform.</span>
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            From deep learning to ensemble methods — we run every model so you
            don't have to choose.
          </p>
        </motion.div>

        {/* Model Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {MODEL_TYPES.map((model, i) => {
            const Icon = modelIcons[model.id] || Cpu;
            const glowMap = {
              '#A855F7': 'purple',
              '#EC4899': 'pink',
              '#10B981': 'emerald',
              '#F97316': 'orange',
            };
            const glow = glowMap[model.color] || 'purple';

            return (
              <motion.div
                key={model.id}
                variants={fadeUp}
                custom={i}
              >
                <GlassCard
                  id={`model-card-${model.id}`}
                  glow={glow}
                  padding="p-8"
                  className="h-full group relative overflow-hidden"
                >
                  {/* Accent glow dot */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[80px] opacity-10 pointer-events-none"
                    style={{ backgroundColor: model.color }}
                  />

                  <div className="relative z-10">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center mb-6 border border-white/5 group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: `${model.color}15` }}
                    >
                      <Icon className="w-5.5 h-5.5" style={{ color: model.color }} />
                    </div>

                    <h3 className="text-card-title text-text-primary mb-1.5">
                      {model.name}
                    </h3>
                    <p className="text-body-sm leading-relaxed">
                      {model.description}
                    </p>

                    {/* Fake metric */}
                    <div className="mt-6 pt-6 border-t border-border-subtle flex items-center justify-between">
                      <span className="text-xs text-text-tertiary">Accuracy</span>
                      <span
                        className="text-sm font-mono font-bold"
                        style={{ color: model.color }}
                      >
                        {(92 + Math.random() * 6).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

// ─── Footer ──────────────────────────────────────
function Footer() {
  const navigate = useNavigate();

  const productLinks = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Predictions', path: '/predictions' },
    { label: 'Analytics', path: '/analytics' },
  ];

  const resourceLinks = [
    { label: 'Watchlist', path: '/watchlist' },
    { label: 'Profile', path: '/profile' },
    { label: 'API Docs', path: '#' },
  ];

  return (
    <footer className="relative glass-card !rounded-none border-x-0 border-b-0 mt-0 section-gap-sm">
      <div className="container-section">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center">
                <Zap className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight text-text-primary">
                Nexus<span className="gradient-text-purple">Finance</span>
              </span>
            </div>
            <p className="text-body-sm leading-relaxed max-w-xs">
              AI-powered stock analytics platform bringing institutional-grade
              predictions to every investor.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-label text-text-primary mb-4">Product</h4>
            <ul className="space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.path + link.label}>
                  <button
                    id={`footer-${link.label.toLowerCase()}`}
                    onClick={() => navigate(link.path)}
                    className="text-body-sm hover:text-accent-purple transition-colors duration-200 cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="text-label text-text-primary mb-4">Resources</h4>
            <ul className="space-y-2.5">
              {resourceLinks.map((link) => (
                <li key={link.path + link.label}>
                  <button
                    id={`footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => navigate(link.path)}
                    className="text-body-sm hover:text-accent-purple transition-colors duration-200 cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social / Connect */}
          <div>
            <h4 className="text-label text-text-primary mb-4">Connect</h4>
            <div className="flex items-center gap-3 mb-6">
              <a
                href="#"
                id="footer-github"
                className="w-9 h-9 rounded-lg bg-surface hover:bg-surface-hover border border-border-subtle flex items-center justify-center text-text-tertiary hover:text-text-primary transition-all duration-200"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="#"
                id="footer-twitter"
                className="w-9 h-9 rounded-lg bg-surface hover:bg-surface-hover border border-border-subtle flex items-center justify-center text-text-tertiary hover:text-text-primary transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#"
                id="footer-linkedin"
                className="w-9 h-9 rounded-lg bg-surface hover:bg-surface-hover border border-border-subtle flex items-center justify-center text-text-tertiary hover:text-text-primary transition-all duration-200"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            <p className="text-xs text-text-muted">
              Built with ❤️ and AI
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderImage: 'linear-gradient(to right, transparent, rgba(168, 85, 247, 0.3), rgba(236, 72, 153, 0.3), transparent) 1' }}
        >
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} NexusFinance. All rights reserved.
          </p>
          <p className="text-xs text-text-muted">
            Market data is simulated for demo purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ═══════════════════════════════════════════════
// Main Landing Page Component
// ═══════════════════════════════════════════════

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg-primary overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <MarketOverviewSection />
      <LiveDemoSection />
      <TechStackSection />
      <Footer />
    </div>
  );
}
