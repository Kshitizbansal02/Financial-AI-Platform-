import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  User, Mail, Phone, MapPin, Edit3, Save, X,
  Moon, Bell, TrendingUp, FileText, ChevronDown,
  BarChart3, Cpu, Eye, Calendar, Trash2, Download,
  Star, ArrowRight, Shield,
} from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import AnimatedNumber from '../components/ui/AnimatedNumber';
import { GradientButton } from '../components/ui/Buttons';
import SparklineChart from '../components/charts/SparklineChart';
import { StaggerContainer, StaggerItem } from '../components/layout/PageTransition';
import { SUPPORTED_STOCKS, MODEL_TYPES, getStockData } from '../data/mockData';

// ─── Animated Toggle Switch ───────────────────────────
function ToggleSwitch({ id, enabled, onChange, disabled = false }) {
  return (
    <button
      id={id}
      role="switch"
      aria-checked={enabled}
      disabled={disabled}
      onClick={() => !disabled && onChange(!enabled)}
      className={`
        relative inline-flex h-6 w-11 shrink-0 items-center rounded-full
        transition-colors duration-300 focus:outline-none
        ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
        ${enabled ? 'bg-accent-purple' : 'bg-bg-elevated'}
        border ${enabled ? 'border-accent-purple-light/30' : 'border-border-default'}
      `}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className={`
          inline-block h-4 w-4 rounded-full shadow-lg
          ${enabled ? 'bg-white' : 'bg-text-tertiary'}
        `}
        style={{ marginLeft: enabled ? '22px' : '4px' }}
      />
    </button>
  );
}

// ─── Segmented Control ────────────────────────────────
function SegmentedControl({ id, options, value, onChange }) {
  return (
    <div id={id} className="flex gap-1 p-1 rounded-xl bg-bg-tertiary border border-border-subtle">
      {options.map((option) => (
        <button
          key={option.value}
          id={`${id}-${option.value}`}
          onClick={() => onChange(option.value)}
          className={`
            relative px-4 py-1.5 rounded-lg text-sm font-medium
            transition-colors duration-200
            ${value === option.value ? 'text-text-primary' : 'text-text-tertiary hover:text-text-secondary'}
          `}
        >
          {value === option.value && (
            <motion.div
              layoutId="segment-active"
              className="absolute inset-0 rounded-lg bg-accent-purple/20 border border-accent-purple/30"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">{option.label}</span>
        </button>
      ))}
    </div>
  );
}

// ─── Profile Page Component ───────────────────────────
export default function ProfilePage() {
  const navigate = useNavigate();

  // Edit mode state
  const [isEditing, setIsEditing] = useState(false);
  const [userInfo, setUserInfo] = useState({
    fullName: 'Kshitiz Bansal',
    email: 'kshitiz@example.com',
    phone: '+91 98765 43210',
    location: 'New Delhi, India',
  });
  const [editValues, setEditValues] = useState({ ...userInfo });

  // Preferences state
  const [preferences, setPreferences] = useState({
    darkMode: true,
    emailNotifications: true,
    priceAlerts: true,
    weeklyReports: false,
  });
  const [defaultModel, setDefaultModel] = useState('lstm');
  const [forecastHorizon, setForecastHorizon] = useState('7D');
  const [modelDropdownOpen, setModelDropdownOpen] = useState(false);

  // Saved stocks (first 6)
  const savedStocks = SUPPORTED_STOCKS.slice(0, 6).map((s) => ({
    ...s,
    data: getStockData(s.symbol),
  }));

  // Account stats
  const stats = [
    { id: 'stat-predictions', label: 'Predictions Made', value: 142, icon: BarChart3, color: 'text-accent-purple' },
    { id: 'stat-models', label: 'Models Trained', value: 8, icon: Cpu, color: 'text-accent-pink' },
    { id: 'stat-stocks', label: 'Stocks Tracked', value: 6, icon: Eye, color: 'text-accent-emerald' },
    { id: 'stat-days', label: 'Days Active', value: 127, icon: Calendar, color: 'text-accent-orange' },
  ];

  const handleSave = () => {
    setUserInfo({ ...editValues });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValues({ ...userInfo });
    setIsEditing(false);
  };

  const handleEditChange = (field, value) => {
    setEditValues((prev) => ({ ...prev, [field]: value }));
  };

  const selectedModel = MODEL_TYPES.find((m) => m.id === defaultModel);

  return (
    <div className="min-h-screen bg-bg-primary relative overflow-hidden">
      {/* ── Background Orbs ── */}
      <div className="bg-orb w-[500px] h-[500px] bg-accent-purple top-[-200px] right-[-100px]" />
      <div className="bg-orb w-[400px] h-[400px] bg-accent-pink bottom-[200px] left-[-150px]" />
      <div className="bg-orb w-[300px] h-[300px] bg-accent-emerald bottom-[-100px] right-[200px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <StaggerContainer className="space-y-8">

          {/* ═══════════════════════════════════════════
              1. PROFILE HEADER
              ═══════════════════════════════════════════ */}
          <StaggerItem>
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
              {/* Avatar */}
              <motion.div
                id="profile-avatar"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
                className="relative"
              >
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center shadow-glow-purple">
                  <span className="text-4xl sm:text-5xl font-bold text-white select-none">KB</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-accent-emerald border-4 border-bg-primary flex items-center justify-center">
                  <Shield size={14} className="text-white" />
                </div>
              </motion.div>

              {/* Info */}
              <div className="text-center sm:text-left flex-1">
                <h1 id="profile-name" className="text-3xl sm:text-4xl font-bold gradient-text-purple">
                  Kshitiz Bansal
                </h1>
                <p id="profile-email" className="text-text-secondary mt-1 flex items-center justify-center sm:justify-start gap-2">
                  <Mail size={14} className="text-text-tertiary" />
                  kshitiz@example.com
                </p>
                <p className="text-text-tertiary text-sm mt-1 flex items-center justify-center sm:justify-start gap-2">
                  <Calendar size={14} />
                  Member since January 2024
                </p>
              </div>

              {/* Edit Button */}
              <div className="shrink-0">
                <GradientButton
                  id="btn-edit-profile"
                  variant="ghost"
                  size="md"
                  onClick={() => setIsEditing(!isEditing)}
                >
                  <span className="flex items-center gap-2">
                    <Edit3 size={16} />
                    Edit Profile
                  </span>
                </GradientButton>
              </div>
            </div>
          </StaggerItem>

          {/* ═══════════════════════════════════════════
              2. USER INFORMATION CARD
              ═══════════════════════════════════════════ */}
          <StaggerItem>
            <GlassCard id="card-user-info" glow="purple" hover={false} className="relative overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
                  <User size={20} className="text-accent-purple" />
                  Personal Information
                </h2>
                <AnimatePresence mode="wait">
                  {!isEditing ? (
                    <motion.div
                      key="edit-btn"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                    >
                      <button
                        id="btn-toggle-edit"
                        onClick={() => setIsEditing(true)}
                        className="text-sm text-accent-purple hover:text-accent-purple-light transition-colors flex items-center gap-1"
                      >
                        <Edit3 size={14} />
                        Edit
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="save-cancel"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex gap-2"
                    >
                      <GradientButton id="btn-save-info" variant="purple" size="sm" onClick={handleSave}>
                        <span className="flex items-center gap-1.5">
                          <Save size={14} />
                          Save
                        </span>
                      </GradientButton>
                      <GradientButton id="btn-cancel-edit" variant="ghost" size="sm" onClick={handleCancel}>
                        <span className="flex items-center gap-1.5">
                          <X size={14} />
                          Cancel
                        </span>
                      </GradientButton>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                {!isEditing ? (
                  <motion.div
                    key="display-mode"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                  >
                    {[
                      { icon: User, label: 'Full Name', value: userInfo.fullName, id: 'field-name' },
                      { icon: Mail, label: 'Email', value: userInfo.email, id: 'field-email' },
                      { icon: Phone, label: 'Phone', value: userInfo.phone, id: 'field-phone' },
                      { icon: MapPin, label: 'Location', value: userInfo.location, id: 'field-location' },
                    ].map((field) => (
                      <div key={field.id} id={field.id} className="space-y-1">
                        <p className="text-xs text-text-tertiary uppercase tracking-wider flex items-center gap-1.5">
                          <field.icon size={12} />
                          {field.label}
                        </p>
                        <p className="text-text-primary font-medium">{field.value}</p>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="edit-mode"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                  >
                    {[
                      { icon: User, label: 'Full Name', field: 'fullName', type: 'text' },
                      { icon: Mail, label: 'Email', field: 'email', type: 'email' },
                      { icon: Phone, label: 'Phone', field: 'phone', type: 'tel' },
                      { icon: MapPin, label: 'Location', field: 'location', type: 'text' },
                    ].map((item) => (
                      <div key={item.field} className="space-y-1.5">
                        <label className="text-xs text-text-tertiary uppercase tracking-wider flex items-center gap-1.5">
                          <item.icon size={12} />
                          {item.label}
                        </label>
                        <input
                          id={`input-${item.field}`}
                          type={item.type}
                          value={editValues[item.field]}
                          onChange={(e) => handleEditChange(item.field, e.target.value)}
                          className="
                            w-full px-4 py-2.5 rounded-xl
                            bg-surface border border-border-subtle
                            text-text-primary text-sm
                            focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/20
                            transition-all duration-200
                            placeholder:text-text-muted
                          "
                        />
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </GlassCard>
          </StaggerItem>

          {/* Two-column layout for Preferences + Saved Stocks */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* ═══════════════════════════════════════
                3. PREFERENCES CARD
                ═══════════════════════════════════════ */}
            <StaggerItem>
              <GlassCard id="card-preferences" hover={false} className="h-full">
                <h2 className="text-lg font-semibold text-text-primary mb-6 flex items-center gap-2">
                  <Star size={20} className="text-accent-orange" />
                  Preferences
                </h2>

                {/* Toggle Switches */}
                <div className="space-y-4 mb-8">
                  {[
                    { id: 'toggle-dark-mode', label: 'Dark Mode', sublabel: 'Always on', key: 'darkMode', disabled: true, icon: Moon },
                    { id: 'toggle-email-notifications', label: 'Email Notifications', sublabel: 'Market updates & alerts', key: 'emailNotifications', disabled: false, icon: Mail },
                    { id: 'toggle-price-alerts', label: 'Price Alerts', sublabel: 'Real-time price triggers', key: 'priceAlerts', disabled: false, icon: TrendingUp },
                    { id: 'toggle-weekly-reports', label: 'Weekly Reports', sublabel: 'Summary every Monday', key: 'weeklyReports', disabled: false, icon: FileText },
                  ].map((toggle) => (
                    <div key={toggle.id} className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-bg-tertiary flex items-center justify-center">
                          <toggle.icon size={16} className="text-text-secondary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-text-primary">{toggle.label}</p>
                          <p className="text-xs text-text-muted">{toggle.sublabel}</p>
                        </div>
                      </div>
                      <ToggleSwitch
                        id={toggle.id}
                        enabled={preferences[toggle.key]}
                        onChange={(val) => setPreferences((p) => ({ ...p, [toggle.key]: val }))}
                        disabled={toggle.disabled}
                      />
                    </div>
                  ))}
                </div>

                {/* Default Model Dropdown */}
                <div className="space-y-3 mb-6">
                  <p className="text-xs text-text-tertiary uppercase tracking-wider">Default Model</p>
                  <div className="relative">
                    <button
                      id="dropdown-model"
                      onClick={() => setModelDropdownOpen(!modelDropdownOpen)}
                      className="
                        w-full px-4 py-2.5 rounded-xl
                        bg-surface border border-border-subtle
                        text-text-primary text-sm text-left
                        hover:border-border-default
                        transition-all duration-200
                        flex items-center justify-between
                      "
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ background: selectedModel?.color }}
                        />
                        {selectedModel?.name}
                      </div>
                      <motion.div
                        animate={{ rotate: modelDropdownOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown size={16} className="text-text-tertiary" />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {modelDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -8, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className="
                            absolute top-full left-0 right-0 mt-2 z-50
                            rounded-xl border border-border-default
                            bg-bg-elevated shadow-card-hover
                            overflow-hidden
                          "
                        >
                          {MODEL_TYPES.map((model) => (
                            <button
                              key={model.id}
                              id={`model-option-${model.id}`}
                              onClick={() => {
                                setDefaultModel(model.id);
                                setModelDropdownOpen(false);
                              }}
                              className={`
                                w-full px-4 py-2.5 text-left text-sm
                                flex items-center gap-2.5
                                transition-colors duration-150
                                ${model.id === defaultModel
                                  ? 'bg-accent-purple/10 text-accent-purple-light'
                                  : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                                }
                              `}
                            >
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ background: model.color }}
                              />
                              <div>
                                <p className="font-medium">{model.name}</p>
                                <p className="text-xs text-text-muted">{model.description}</p>
                              </div>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Forecast Horizon */}
                <div className="space-y-3">
                  <p className="text-xs text-text-tertiary uppercase tracking-wider">Forecast Horizon</p>
                  <SegmentedControl
                    id="forecast-horizon"
                    options={[
                      { label: '1D', value: '1D' },
                      { label: '7D', value: '7D' },
                      { label: '30D', value: '30D' },
                    ]}
                    value={forecastHorizon}
                    onChange={setForecastHorizon}
                  />
                </div>
              </GlassCard>
            </StaggerItem>

            {/* ═══════════════════════════════════════
                4. SAVED STOCKS CARD
                ═══════════════════════════════════════ */}
            <StaggerItem>
              <GlassCard id="card-saved-stocks" glow="emerald" hover={false} className="h-full">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
                    <TrendingUp size={20} className="text-accent-emerald" />
                    Saved Stocks
                  </h2>
                  <button
                    id="btn-manage-watchlist"
                    onClick={() => navigate('/watchlist')}
                    className="text-sm text-accent-emerald hover:text-accent-emerald-light transition-colors flex items-center gap-1"
                  >
                    Manage
                    <ArrowRight size={14} />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {savedStocks.map((stock, index) => (
                    <motion.button
                      key={stock.symbol}
                      id={`saved-stock-${stock.symbol}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + index * 0.06 }}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => navigate(`/predictions?stock=${stock.symbol}`)}
                      className="
                        glass-card glass-card-hover p-3.5
                        flex items-center gap-3
                        cursor-pointer text-left
                        hover:border-accent-emerald/20
                        transition-colors duration-200
                      "
                    >
                      <span className="text-2xl">{stock.logo}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-text-primary truncate">
                          {stock.symbol}
                        </p>
                        <p className="text-xs text-text-muted truncate">{stock.name}</p>
                      </div>
                      <div className="shrink-0 w-16 h-8">
                        {stock.data?.sparkline && (
                          <SparklineChart
                            data={stock.data.sparkline}
                            width="100%"
                            height={32}
                          />
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </GlassCard>
            </StaggerItem>
          </div>

          {/* ═══════════════════════════════════════════
              5. ACCOUNT STATS
              ═══════════════════════════════════════════ */}
          <StaggerItem>
            <GlassCard id="card-account-stats" hover={false}>
              <h2 className="text-lg font-semibold text-text-primary mb-6 flex items-center gap-2">
                <BarChart3 size={20} className="text-accent-purple" />
                Account Statistics
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.id}
                    id={stat.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="
                      rounded-xl p-4 sm:p-5 text-center
                      bg-bg-tertiary/50 border border-border-subtle
                      hover:border-border-default transition-colors duration-200
                    "
                  >
                    <div className={`inline-flex p-2.5 rounded-xl bg-bg-elevated mb-3 ${stat.color}`}>
                      <stat.icon size={20} />
                    </div>
                    <p className="text-2xl sm:text-3xl font-bold text-text-primary font-mono">
                      <AnimatedNumber value={stat.value} decimals={0} />
                    </p>
                    <p className="text-xs text-text-tertiary mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </StaggerItem>

          {/* ═══════════════════════════════════════════
              6. DANGER ZONE
              ═══════════════════════════════════════════ */}
          <StaggerItem>
            <motion.div
              id="card-danger-zone"
              className="
                glass-card p-6 relative overflow-hidden
                border-danger/20 hover:border-danger/30
                transition-colors duration-300
              "
              style={{
                background: 'linear-gradient(135deg, rgba(239,68,68,0.04) 0%, rgba(255,255,255,0.03) 100%)',
              }}
            >
              {/* Subtle red glow */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-danger rounded-full opacity-5 blur-[80px] pointer-events-none" />

              <h2 className="text-lg font-semibold text-danger flex items-center gap-2 mb-2">
                <Trash2 size={20} />
                Danger Zone
              </h2>
              <p className="text-sm text-text-tertiary mb-6">
                Irreversible and destructive actions. Please proceed with caution.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <motion.button
                  id="btn-delete-account"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="
                    px-6 py-2.5 rounded-xl text-sm font-medium
                    border border-danger/40 text-danger
                    hover:bg-danger/10 hover:border-danger/60
                    transition-all duration-200
                  "
                >
                  <span className="flex items-center justify-center gap-2">
                    <Trash2 size={14} />
                    Delete Account
                  </span>
                </motion.button>

                <motion.button
                  id="btn-export-data"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="
                    px-6 py-2.5 rounded-xl text-sm font-medium
                    border border-border-default text-text-secondary
                    hover:bg-surface-hover hover:text-text-primary hover:border-border-strong
                    transition-all duration-200
                  "
                >
                  <span className="flex items-center justify-center gap-2">
                    <Download size={14} />
                    Export Data
                  </span>
                </motion.button>
              </div>
            </motion.div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </div>
  );
}
