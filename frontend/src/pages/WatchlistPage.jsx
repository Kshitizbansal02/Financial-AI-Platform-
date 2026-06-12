import { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  Plus,
  X,
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Eye,
  Trash2,
  ChevronUp,
  ChevronDown,
  ListFilter,
} from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import AnimatedNumber from '../components/ui/AnimatedNumber';
import { GradientButton, IconButton } from '../components/ui/Buttons';
import SparklineChart from '../components/charts/SparklineChart';
import { StaggerContainer, StaggerItem } from '../components/layout/PageTransition';
import { SUPPORTED_STOCKS, getStockData } from '../data/mockData';

// ═══════════════════════════════════════════════
// WatchlistPage — NexusFinance
// ═══════════════════════════════════════════════

const INITIAL_WATCHLIST = ['AAPL', 'NVDA', 'TSLA', 'MSFT', 'AMZN'];

export default function WatchlistPage() {
  // ── State ──
  const [watchlist, setWatchlist] = useState(INITIAL_WATCHLIST);
  const [favorites, setFavorites] = useState(new Set(['AAPL', 'NVDA']));
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [removingSymbol, setRemovingSymbol] = useState(null);

  // ── Derived Data ──
  const watchlistData = useMemo(() => {
    return watchlist.map((symbol) => getStockData(symbol)).filter(Boolean);
  }, [watchlist]);

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return watchlistData;
    const sorted = [...watchlistData].sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];
      if (typeof aVal === 'string') aVal = aVal.toLowerCase();
      if (typeof bVal === 'string') bVal = bVal.toLowerCase();
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [watchlistData, sortConfig]);

  // ── Stats ──
  const stats = useMemo(() => {
    if (watchlistData.length === 0) {
      return { total: 0, avgChange: 0, best: null, worst: null };
    }
    const avgChange =
      watchlistData.reduce((sum, s) => sum + s.changePercent, 0) / watchlistData.length;
    const best = watchlistData.reduce((a, b) => (a.changePercent > b.changePercent ? a : b));
    const worst = watchlistData.reduce((a, b) => (a.changePercent < b.changePercent ? a : b));
    return { total: watchlistData.length, avgChange, best, worst };
  }, [watchlistData]);

  // ── Handlers ──
  const toggleFavorite = useCallback((symbol) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(symbol)) next.delete(symbol);
      else next.add(symbol);
      return next;
    });
  }, []);

  const addStock = useCallback((symbol) => {
    setWatchlist((prev) => (prev.includes(symbol) ? prev : [...prev, symbol]));
  }, []);

  const removeStock = useCallback((symbol) => {
    setRemovingSymbol(symbol);
    setTimeout(() => {
      setWatchlist((prev) => prev.filter((s) => s !== symbol));
      setFavorites((prev) => {
        const next = new Set(prev);
        next.delete(symbol);
        return next;
      });
      setRemovingSymbol(null);
    }, 300);
  }, []);

  const handleSort = useCallback((key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        if (prev.direction === 'asc') return { key, direction: 'desc' };
        return { key: null, direction: 'asc' };
      }
      return { key, direction: 'asc' };
    });
  }, []);

  // ── Render ──
  return (
    <div className="relative min-h-screen pb-20">
      {/* Background orbs */}
      <div className="bg-orb w-[500px] h-[500px] -top-40 -left-40 bg-accent-purple" style={{ position: 'fixed' }} />
      <div className="bg-orb w-[400px] h-[400px] top-1/2 -right-32 bg-accent-pink" style={{ position: 'fixed' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* ── Page Header ── */}
        <StaggerContainer className="mb-10">
          <StaggerItem>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <h1 id="watchlist-title" className="text-3xl sm:text-4xl font-bold gradient-text-purple mb-2">
                  My Watchlist
                </h1>
                <p className="text-text-secondary text-base sm:text-lg">
                  Track your favorite stocks in real-time
                </p>
              </div>
              <GradientButton
                id="add-stock-btn"
                variant="purple"
                size="md"
                onClick={() => setShowAddModal(true)}
              >
                <span className="flex items-center gap-2">
                  <Plus size={18} />
                  Add Stock
                </span>
              </GradientButton>
            </div>
          </StaggerItem>
        </StaggerContainer>

        {/* ── Stats Row ── */}
        <AnimatePresence>
          {watchlistData.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
            >
              <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StaggerItem>
                  <StatCard
                    id="stat-total"
                    label="Stocks Watched"
                    icon={<Eye size={18} className="text-accent-purple" />}
                    glow="purple"
                  >
                    <AnimatedNumber value={stats.total} decimals={0} />
                  </StatCard>
                </StaggerItem>
                <StaggerItem>
                  <StatCard
                    id="stat-avg-change"
                    label="Avg Change %"
                    icon={<BarChart3 size={18} className="text-accent-pink" />}
                    glow="pink"
                  >
                    <span className={stats.avgChange >= 0 ? 'text-success' : 'text-danger'}>
                      <AnimatedNumber value={stats.avgChange} decimals={2} suffix="%" prefix={stats.avgChange >= 0 ? '+' : ''} />
                    </span>
                  </StatCard>
                </StaggerItem>
                <StaggerItem>
                  <StatCard
                    id="stat-best"
                    label="Best Performer"
                    icon={<TrendingUp size={18} className="text-accent-emerald" />}
                    glow="emerald"
                  >
                    {stats.best && (
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{stats.best.logo}</span>
                        <span className="font-semibold text-text-primary text-sm">{stats.best.symbol}</span>
                        <span className="text-success text-xs font-mono">
                          +{stats.best.changePercent.toFixed(2)}%
                        </span>
                      </div>
                    )}
                  </StatCard>
                </StaggerItem>
                <StaggerItem>
                  <StatCard
                    id="stat-worst"
                    label="Worst Performer"
                    icon={<TrendingDown size={18} className="text-accent-orange" />}
                    glow="orange"
                  >
                    {stats.worst && (
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{stats.worst.logo}</span>
                        <span className="font-semibold text-text-primary text-sm">{stats.worst.symbol}</span>
                        <span className="text-danger text-xs font-mono">
                          {stats.worst.changePercent.toFixed(2)}%
                        </span>
                      </div>
                    )}
                  </StatCard>
                </StaggerItem>
              </StaggerContainer>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Watchlist Table (Desktop) ── */}
        <AnimatePresence mode="wait">
          {watchlistData.length > 0 ? (
            <motion.div
              key="watchlist-table"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Desktop table */}
              <div className="hidden md:block">
                <GlassCard hover={false} padding="p-0" className="overflow-hidden">
                  <table id="watchlist-table" className="w-full">
                    <thead>
                      <tr className="border-b border-border-subtle">
                        <th className="py-4 px-4 text-left text-xs font-medium text-text-tertiary uppercase tracking-wider w-12">
                          ★
                        </th>
                        <th className="py-4 px-4 text-left text-xs font-medium text-text-tertiary uppercase tracking-wider w-12" />
                        <SortableHeader label="Symbol" sortKey="symbol" sortConfig={sortConfig} onSort={handleSort} />
                        <SortableHeader label="Name" sortKey="name" sortConfig={sortConfig} onSort={handleSort} />
                        <SortableHeader label="Price" sortKey="price" sortConfig={sortConfig} onSort={handleSort} align="right" />
                        <SortableHeader label="Change" sortKey="change" sortConfig={sortConfig} onSort={handleSort} align="right" />
                        <SortableHeader label="Change %" sortKey="changePercent" sortConfig={sortConfig} onSort={handleSort} align="right" />
                        <th className="py-4 px-4 text-right text-xs font-medium text-text-tertiary uppercase tracking-wider">
                          Volume
                        </th>
                        <th className="py-4 px-4 text-right text-xs font-medium text-text-tertiary uppercase tracking-wider">
                          30d Trend
                        </th>
                        <th className="py-4 px-4 text-center text-xs font-medium text-text-tertiary uppercase tracking-wider w-20">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <AnimatePresence>
                        {sortedData.map((stock) => (
                          <WatchlistRow
                            key={stock.symbol}
                            stock={stock}
                            isFavorite={favorites.has(stock.symbol)}
                            isRemoving={removingSymbol === stock.symbol}
                            onToggleFavorite={toggleFavorite}
                            onRemove={removeStock}
                          />
                        ))}
                      </AnimatePresence>
                    </tbody>
                  </table>
                </GlassCard>
              </div>

              {/* Mobile cards */}
              <div className="md:hidden space-y-3">
                <AnimatePresence>
                  {sortedData.map((stock, index) => (
                    <WatchlistCard
                      key={stock.symbol}
                      stock={stock}
                      index={index}
                      isFavorite={favorites.has(stock.symbol)}
                      isRemoving={removingSymbol === stock.symbol}
                      onToggleFavorite={toggleFavorite}
                      onRemove={removeStock}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <EmptyState key="empty" onAdd={() => setShowAddModal(true)} />
          )}
        </AnimatePresence>
      </div>

      {/* ── Add Stock Modal ── */}
      <AddStockModal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          setSearchQuery('');
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        watchlist={watchlist}
        onAddStock={addStock}
      />
    </div>
  );
}


// ═══════════════════════════════════════════════
// StatCard
// ═══════════════════════════════════════════════
function StatCard({ id, label, icon, children, glow }) {
  return (
    <GlassCard id={id} hover glow={glow} padding="p-5">
      <div className="flex items-center gap-2 mb-3">
        {icon}
        <span className="text-xs text-text-tertiary uppercase tracking-wider font-medium">
          {label}
        </span>
      </div>
      <div className="text-xl font-bold font-mono">{children}</div>
    </GlassCard>
  );
}


// ═══════════════════════════════════════════════
// SortableHeader
// ═══════════════════════════════════════════════
function SortableHeader({ label, sortKey, sortConfig, onSort, align = 'left' }) {
  const isActive = sortConfig.key === sortKey;
  return (
    <th
      className={`py-4 px-4 text-${align} text-xs font-medium uppercase tracking-wider cursor-pointer select-none group transition-colors hover:text-text-primary ${
        isActive ? 'text-accent-purple' : 'text-text-tertiary'
      }`}
      onClick={() => onSort(sortKey)}
    >
      <span className="inline-flex items-center gap-1">
        {label}
        <span className="inline-flex flex-col text-[8px] leading-none">
          <ChevronUp
            size={10}
            className={`${isActive && sortConfig.direction === 'asc' ? 'text-accent-purple' : 'text-text-muted'} transition-colors`}
          />
          <ChevronDown
            size={10}
            className={`${isActive && sortConfig.direction === 'desc' ? 'text-accent-purple' : 'text-text-muted'} transition-colors`}
          />
        </span>
      </span>
    </th>
  );
}


// ═══════════════════════════════════════════════
// WatchlistRow (Desktop)
// ═══════════════════════════════════════════════
function WatchlistRow({ stock, isFavorite, isRemoving, onToggleFavorite, onRemove }) {
  const isPositive = stock.change >= 0;

  return (
    <motion.tr
      id={`watchlist-row-${stock.symbol}`}
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{
        opacity: isRemoving ? 0 : 1,
        x: isRemoving ? 60 : 0,
        height: isRemoving ? 0 : 'auto',
        scale: isRemoving ? 0.95 : 1,
      }}
      exit={{ opacity: 0, x: 60, height: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="border-b border-border-subtle hover:bg-surface-hover transition-colors group"
    >
      {/* Star */}
      <td className="py-4 px-4">
        <motion.button
          id={`star-${stock.symbol}`}
          whileTap={{ scale: 0.7 }}
          onClick={() => onToggleFavorite(stock.symbol)}
          className="focus:outline-none"
        >
          <motion.div
            animate={{ scale: isFavorite ? [1, 1.4, 1] : 1 }}
            transition={{ duration: 0.3 }}
          >
            <Star
              size={18}
              className={`transition-colors ${
                isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-text-muted hover:text-yellow-400/60'
              }`}
            />
          </motion.div>
        </motion.button>
      </td>

      {/* Logo */}
      <td className="py-4 px-4">
        <span className="text-2xl">{stock.logo}</span>
      </td>

      {/* Symbol */}
      <td className="py-4 px-4">
        <span className="font-semibold text-text-primary font-mono text-sm">{stock.symbol}</span>
      </td>

      {/* Name */}
      <td className="py-4 px-4">
        <span className="text-text-secondary text-sm">{stock.name}</span>
      </td>

      {/* Price */}
      <td className="py-4 px-4 text-right">
        <span className="font-mono font-semibold text-text-primary">
          ${stock.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      </td>

      {/* Change */}
      <td className="py-4 px-4 text-right">
        <span className={`font-mono text-sm ${isPositive ? 'text-success' : 'text-danger'}`}>
          {isPositive ? '+' : ''}{stock.change.toFixed(2)}
        </span>
      </td>

      {/* Change % */}
      <td className="py-4 px-4 text-right">
        <span
          className={`inline-flex items-center gap-1 text-sm font-mono font-medium px-2 py-0.5 rounded-md ${
            isPositive
              ? 'text-success bg-accent-emerald-glow'
              : 'text-danger bg-red-500/10'
          }`}
        >
          {isPositive ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
          {Math.abs(stock.changePercent).toFixed(2)}%
        </span>
      </td>

      {/* Volume */}
      <td className="py-4 px-4 text-right">
        <span className="font-mono text-sm text-text-secondary">{stock.volume}</span>
      </td>

      {/* Sparkline */}
      <td className="py-4 px-4">
        <div className="flex justify-end">
          <SparklineChart data={stock.sparkline} width={100} height={32} />
        </div>
      </td>

      {/* Actions */}
      <td className="py-4 px-4 text-center">
        <motion.button
          id={`remove-${stock.symbol}`}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.85 }}
          onClick={() => onRemove(stock.symbol)}
          className="p-1.5 rounded-lg hover:bg-red-500/10 text-text-muted hover:text-danger transition-colors"
          title="Remove from watchlist"
        >
          <Trash2 size={16} />
        </motion.button>
      </td>
    </motion.tr>
  );
}


// ═══════════════════════════════════════════════
// WatchlistCard (Mobile)
// ═══════════════════════════════════════════════
function WatchlistCard({ stock, index, isFavorite, isRemoving, onToggleFavorite, onRemove }) {
  const isPositive = stock.change >= 0;

  return (
    <motion.div
      id={`watchlist-card-${stock.symbol}`}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: isRemoving ? 0 : 1,
        x: isRemoving ? 200 : 0,
        scale: isRemoving ? 0.9 : 1,
      }}
      exit={{ opacity: 0, x: 200, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30, delay: index * 0.05 }}
    >
      <GlassCard hover glow={isPositive ? 'emerald' : 'orange'} padding="p-4">
        {/* Top row: logo + name + favorite + remove */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{stock.logo}</span>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-text-primary font-mono text-sm">{stock.symbol}</span>
                <motion.button
                  whileTap={{ scale: 0.7 }}
                  onClick={() => onToggleFavorite(stock.symbol)}
                >
                  <motion.div animate={{ scale: isFavorite ? [1, 1.4, 1] : 1 }} transition={{ duration: 0.3 }}>
                    <Star
                      size={14}
                      className={isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-text-muted'}
                    />
                  </motion.div>
                </motion.button>
              </div>
              <span className="text-text-tertiary text-xs">{stock.name}</span>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            onClick={() => onRemove(stock.symbol)}
            className="p-1.5 rounded-lg hover:bg-red-500/10 text-text-muted hover:text-danger transition-colors"
          >
            <X size={16} />
          </motion.button>
        </div>

        {/* Bottom row: price + change + sparkline */}
        <div className="flex items-end justify-between">
          <div>
            <div className="font-mono font-bold text-lg text-text-primary">
              ${stock.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`font-mono text-xs ${isPositive ? 'text-success' : 'text-danger'}`}>
                {isPositive ? '+' : ''}{stock.change.toFixed(2)}
              </span>
              <span
                className={`inline-flex items-center gap-0.5 text-xs font-mono font-medium px-1.5 py-0.5 rounded ${
                  isPositive ? 'text-success bg-accent-emerald-glow' : 'text-danger bg-red-500/10'
                }`}
              >
                {isPositive ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
                {Math.abs(stock.changePercent).toFixed(2)}%
              </span>
            </div>
          </div>
          <div className="opacity-80">
            <SparklineChart data={stock.sparkline} width={80} height={28} />
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}


// ═══════════════════════════════════════════════
// EmptyState
// ═══════════════════════════════════════════════
function EmptyState({ onAdd }) {
  return (
    <motion.div
      key="empty-state"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="flex justify-center py-20"
    >
      <GlassCard hover={false} padding="p-12" className="text-center max-w-md w-full">
        {/* Animated icon cluster */}
        <div className="relative flex justify-center items-center mb-8">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="text-6xl"
          >
            📊
          </motion.div>
          <motion.div
            animate={{ y: [0, -6, 0], x: [0, 4, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute -right-2 top-0 text-3xl opacity-60"
          >
            ⭐
          </motion.div>
          <motion.div
            animate={{ y: [0, -5, 0], x: [0, -3, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute -left-2 -bottom-2 text-2xl opacity-40"
          >
            📈
          </motion.div>
        </div>

        <h3 className="text-xl font-semibold text-text-primary mb-2">
          Your watchlist is empty
        </h3>
        <p className="text-text-tertiary text-sm mb-8 leading-relaxed">
          Start tracking stocks that matter to you. Add your first stock to get started with real-time price updates and trend analysis.
        </p>
        <GradientButton
          id="empty-add-stock-btn"
          variant="purple"
          size="lg"
          onClick={onAdd}
        >
          <span className="flex items-center gap-2">
            <Plus size={18} />
            Add your first stock
          </span>
        </GradientButton>
      </GlassCard>
    </motion.div>
  );
}


// ═══════════════════════════════════════════════
// AddStockModal
// ═══════════════════════════════════════════════
function AddStockModal({ isOpen, onClose, searchQuery, onSearchChange, watchlist, onAddStock }) {
  const inputRef = useRef(null);

  // Auto-focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen]);

  const filteredStocks = useMemo(() => {
    return SUPPORTED_STOCKS.filter((stock) => {
      const inWatchlist = watchlist.includes(stock.symbol);
      if (inWatchlist) return false;
      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase();
      return (
        stock.symbol.toLowerCase().includes(q) ||
        stock.name.toLowerCase().includes(q) ||
        stock.sector.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, watchlist]);

  const alreadyAdded = useMemo(() => {
    return SUPPORTED_STOCKS.filter((stock) => watchlist.includes(stock.symbol));
  }, [watchlist]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            id="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            id="add-stock-modal"
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="glass-card p-0 w-full max-w-lg max-h-[80vh] flex flex-col pointer-events-auto overflow-hidden shadow-2xl border border-border-default">
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-border-subtle">
                <div>
                  <h2 className="text-lg font-semibold text-text-primary">Add Stock</h2>
                  <p className="text-xs text-text-tertiary mt-0.5">
                    Search and add stocks to your watchlist
                  </p>
                </div>
                <motion.button
                  id="close-modal-btn"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2 rounded-xl hover:bg-surface-hover text-text-muted hover:text-text-primary transition-colors"
                >
                  <X size={18} />
                </motion.button>
              </div>

              {/* Search Input */}
              <div className="p-4 border-b border-border-subtle">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    ref={inputRef}
                    id="stock-search-input"
                    type="text"
                    placeholder="Search by name, symbol, or sector…"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full bg-surface border border-border-subtle rounded-xl py-2.5 pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-purple/40 focus:ring-1 focus:ring-accent-purple/20 transition-all"
                  />
                </div>
              </div>

              {/* Stock List */}
              <div className="overflow-y-auto flex-1 p-2">
                {filteredStocks.length > 0 ? (
                  <div className="space-y-1">
                    {filteredStocks.map((stock) => (
                      <motion.button
                        key={stock.symbol}
                        id={`add-${stock.symbol}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          onAddStock(stock.symbol);
                        }}
                        className="w-full flex items-center gap-3 p-3 rounded-xl transition-colors text-left"
                      >
                        <span className="text-2xl flex-shrink-0">{stock.logo}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-text-primary text-sm font-mono">
                              {stock.symbol}
                            </span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-surface-hover text-text-tertiary">
                              {stock.sector}
                            </span>
                          </div>
                          <span className="text-text-tertiary text-xs truncate block">{stock.name}</span>
                        </div>
                        <Plus size={16} className="text-accent-purple flex-shrink-0" />
                      </motion.button>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-10 px-4">
                    <Search size={32} className="text-text-muted mb-3" />
                    <p className="text-text-tertiary text-sm text-center">
                      {watchlist.length === SUPPORTED_STOCKS.length
                        ? 'All stocks are already in your watchlist!'
                        : 'No stocks found matching your search.'}
                    </p>
                  </div>
                )}
              </div>

              {/* Footer with count */}
              <div className="p-3 border-t border-border-subtle flex items-center justify-between">
                <span className="text-xs text-text-muted">
                  {filteredStocks.length} available · {alreadyAdded.length} in watchlist
                </span>
                <GradientButton variant="ghost" size="sm" onClick={onClose}>
                  Done
                </GradientButton>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
