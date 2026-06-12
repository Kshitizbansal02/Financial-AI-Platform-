import { useState } from 'react';
import { useNavigate, useLocation, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Bell, Menu, X, Zap,
  LayoutDashboard, TrendingUp, BarChart3, Star, User
} from 'lucide-react';
import { SUPPORTED_STOCKS } from '../../data/mockData';

const mobileNavItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/predictions', label: 'Predictions', icon: TrendingUp },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/watchlist', label: 'Watchlist', icon: Star },
  { path: '/profile', label: 'Profile', icon: User },
];

export default function TopNav() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const filteredStocks = searchQuery.length > 0
    ? SUPPORTED_STOCKS.filter(s =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.symbol.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <>
      <header className="sticky top-0 z-30 h-16
        bg-bg-primary/60 backdrop-blur-xl
        border-b border-border-subtle
        flex items-center justify-between
        px-4 lg:px-6"
      >
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-lg hover:bg-surface-hover text-text-secondary"
          >
            <Menu size={20} />
          </button>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-md mx-4">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" />
            <input
              type="text"
              placeholder="Search stocks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchOpen(true)}
              onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
              className="w-full pl-9 pr-4 py-2 rounded-xl
                bg-surface border border-border-subtle
                text-sm text-text-primary placeholder:text-text-muted
                focus:outline-none focus:border-accent-purple/40
                transition-all duration-200"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2
              hidden sm:inline-flex
              px-1.5 py-0.5 rounded text-[10px]
              bg-bg-tertiary text-text-muted border border-border-subtle font-mono">
              ⌘K
            </kbd>
          </div>

          {/* Search Dropdown */}
          <AnimatePresence>
            {searchOpen && filteredStocks.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute top-full left-0 right-0 mt-2
                  glass-card p-2 shadow-2xl max-h-64 overflow-y-auto"
              >
                {filteredStocks.map(stock => (
                  <button
                    key={stock.symbol}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                      hover:bg-surface-hover transition-colors text-left"
                    onClick={() => {
                      navigate(`/predictions?stock=${stock.symbol}`);
                      setSearchQuery('');
                    }}
                  >
                    <span className="text-lg">{stock.logo}</span>
                    <div>
                      <p className="text-sm font-medium text-text-primary">{stock.symbol}</p>
                      <p className="text-xs text-text-tertiary">{stock.name}</p>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2">
          <button className="relative p-2.5 rounded-xl hover:bg-surface-hover text-text-secondary transition-colors">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-pink rounded-full" />
          </button>
          <button
            onClick={() => navigate('/profile')}
            className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent-purple/30 to-accent-pink/30
              border border-border-subtle flex items-center justify-center
              text-sm font-semibold text-text-primary hover:border-accent-purple/30 transition-colors"
          >
            K
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 bottom-0 w-72 z-50
                bg-bg-secondary border-r border-border-subtle
                flex flex-col lg:hidden"
            >
              <div className="h-16 flex items-center justify-between px-4 border-b border-border-subtle">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center">
                    <Zap size={18} className="text-white" />
                  </div>
                  <span className="font-bold text-lg gradient-text-purple">NexusFinance</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg hover:bg-surface-hover text-text-secondary"
                >
                  <X size={18} />
                </button>
              </div>
              <nav className="flex-1 p-4 space-y-1">
                {mobileNavItems.map(({ path, label, icon: Icon }) => {
                  const isActive = location.pathname === path;
                  return (
                    <NavLink
                      key={path}
                      to={path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                        ${isActive
                          ? 'bg-gradient-to-r from-accent-purple/15 to-accent-pink/10 text-text-primary border border-accent-purple/20'
                          : 'text-text-tertiary hover:text-text-secondary hover:bg-surface-hover'
                        }`}
                    >
                      <Icon size={18} />
                      {label}
                    </NavLink>
                  );
                })}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
