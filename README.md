<p align="center">
  <img src="https://img.shields.io/badge/NexusFinance-AI%20Powered-A855F7?style=for-the-badge&logo=tensorflow&logoColor=white" alt="NexusFinance" />
</p>

<h1 align="center">
  <br />
  ⚡ NexusFinance
  <br />
  <sub>AI-Powered Stock Analytics Platform</sub>
</h1>

<p align="center">
  <em>Institutional-grade stock predictions powered by 6 Machine Learning models.<br/>Built with React, FastAPI, TensorFlow, and love.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-FF0055?style=flat-square&logo=framer&logoColor=white" />
  <img src="https://img.shields.io/badge/Recharts-3-FF6B6B?style=flat-square&logo=recharts&logoColor=white" />
  <img src="https://img.shields.io/badge/FastAPI-0.100+-009688?style=flat-square&logo=fastapi&logoColor=white" />
  <img src="https://img.shields.io/badge/TensorFlow-2.x-FF6F00?style=flat-square&logo=tensorflow&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-7-47A248?style=flat-square&logo=mongodb&logoColor=white" />
</p>

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-screenshots">Screenshots</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-project-structure">Structure</a> •
  <a href="#-ml-models">ML Models</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-license">License</a>
</p>

<br />

---

<br />

## 🎯 What is NexusFinance?

**NexusFinance** is a full-stack AI-powered financial analytics platform that brings **institutional-grade stock predictions** to individual investors. It combines **6 different Machine Learning models** to forecast stock prices, providing multi-perspective analysis that no single model can achieve.

> **Think of it as Bloomberg Terminal meets modern AI — but beautiful, accessible, and open source.**

<br />

## ✨ Features

### 🏠 Landing Page
- Stunning hero section with animated gradient orbs and dot grid patterns
- Interactive live demo with real-time chart switching between stocks
- Infinite-scroll market ticker showing all tracked stocks
- ML model showcase with accuracy metrics
- Smooth scroll-triggered reveal animations

### 📊 Dashboard
- Portfolio value tracking with animated counters ($127K+ visualized)
- Real-time market status with live pulse indicators
- Top Gainers & Losers with sparkline mini-charts
- AI Predictions summary cards
- Time-of-day personalized greeting

### 🤖 AI Predictions
- Stock selector with 10+ supported stocks (US + Indian markets)
- Historical data + future forecast visualization with confidence bands
- 1-Day, 7-Day, and 30-Day forecast cards
- Model comparison table (RMSE, MAE, MAPE, R² Score)
- Bar chart comparing model performance side-by-side

### 📈 Market Analytics
- Interactive stock heatmap (color-coded by performance)
- Sector performance analysis with horizontal bar charts
- Volume analysis with 20-day moving average overlay
- Stock correlation matrix

### ⭐ Watchlist
- Add/remove stocks with animated modal search
- Sortable table with column-click ordering
- Favorite toggle with scale-pop animation
- Desktop table → Mobile card layout responsive switch
- Beautiful empty state with floating emojis

### 👤 Profile
- Editable user information with animated mode toggle
- Custom animated toggle switches for preferences
- Saved stocks grid with sparkline previews
- Account statistics with animated counters
- Danger zone with export/delete options

<br />

## 🛠 Tech Stack

### Frontend

| Technology | Purpose |
|:---|:---|
| **React 19** | UI framework with hooks & lazy loading |
| **Vite 8** | Lightning-fast build tool with HMR |
| **TailwindCSS 4** | Utility-first CSS with custom `@theme` design tokens |
| **Framer Motion 12** | Fluid animations, page transitions, gesture support |
| **Recharts 3** | Composable chart library for financial data |
| **React Router 7** | Client-side routing with lazy-loaded pages |
| **Lucide React** | Beautiful, consistent icon library |

### Backend (Architecture Designed)

| Technology | Purpose |
|:---|:---|
| **FastAPI** | High-performance async Python API |
| **MongoDB** | Document database for flexible financial data |
| **Yahoo Finance API** | Real-time and historical stock data |
| **TensorFlow / Keras** | LSTM, BiLSTM, GRU deep learning models |
| **Scikit-Learn** | Random Forest ensemble model |
| **XGBoost** | Gradient boosting predictions |
| **Prophet** | Facebook's time-series forecasting |

<br />

## 📸 Screenshots

### Hero — Landing Page
> Dark theme with animated gradient orbs, floating stock cards, and word-by-word headline reveal

### Dashboard
> Portfolio value with animated counter, market status, gainers/losers with sparklines

### AI Predictions
> Stock selector, forecast chart with confidence bands, model comparison table

### Market Analytics  
> Stock heatmap, sector performance, volume analysis

### Watchlist
> Sortable table with favorites, add-stock modal, responsive card layout

<br />

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/nexus-finance.git
cd nexus-finance

# Install frontend dependencies
cd frontend
npm install

# Start the development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for Production

```bash
cd frontend
npm run build
npm run preview
```

<br />

## 📁 Project Structure

```
nexus-finance/
│
├── frontend/                        # React + Vite frontend
│   ├── public/                      # Static assets
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/                  # Reusable UI components
│   │   │   │   ├── GlassCard.jsx    # Glassmorphism card with colored glow
│   │   │   │   ├── AnimatedNumber.jsx  # Spring-physics number counter
│   │   │   │   ├── Buttons.jsx      # GradientButton + IconButton
│   │   │   │   ├── Skeleton.jsx     # Shimmer loading states
│   │   │   │   └── LoadingSpinner.jsx  # Dual-ring spinner
│   │   │   ├── charts/
│   │   │   │   ├── StockChart.jsx   # Area chart with gradient fills
│   │   │   │   └── SparklineChart.jsx  # Mini trend sparklines
│   │   │   └── layout/
│   │   │       ├── Sidebar.jsx      # Collapsible navigation sidebar
│   │   │       ├── TopNav.jsx       # Search bar + notifications
│   │   │       ├── DashboardLayout.jsx  # Main layout wrapper
│   │   │       └── PageTransition.jsx   # Blur/fade page transitions
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx      # Hero, features, demo, models, footer
│   │   │   ├── DashboardPage.jsx    # Portfolio, market summary, gainers
│   │   │   ├── PredictionsPage.jsx  # AI predictions + model comparison
│   │   │   ├── AnalyticsPage.jsx    # Heatmap, sectors, volume analysis
│   │   │   ├── WatchlistPage.jsx    # Stock watchlist management
│   │   │   └── ProfilePage.jsx      # User settings + preferences
│   │   ├── data/
│   │   │   └── mockData.js          # Realistic mock data for all pages
│   │   ├── App.jsx                  # Router + lazy-loaded page setup
│   │   ├── main.jsx                 # React entry point
│   │   └── index.css                # Design system + theme tokens
│   ├── index.html                   # SEO-optimized HTML entry
│   ├── vite.config.js               # Vite + TailwindCSS v4 config
│   └── package.json
│
└── README.md
```

<br />

## 🧠 ML Models

NexusFinance runs **6 different ML models** simultaneously for multi-perspective predictions:

| # | Model | Type | Best For |
|:--|:------|:-----|:---------|
| 1 | **LSTM** | Deep Learning | Long-term sequential patterns |
| 2 | **BiLSTM** | Deep Learning | Bidirectional context understanding |
| 3 | **GRU** | Deep Learning | Fast training with comparable accuracy |
| 4 | **Random Forest** | Ensemble | Robust predictions with feature importance |
| 5 | **XGBoost** | Gradient Boosting | High accuracy on tabular data |
| 6 | **Prophet** | Time Series | Trend + seasonality decomposition |

### Model Comparison Metrics

Each model is evaluated on:
- **RMSE** — Root Mean Square Error
- **MAE** — Mean Absolute Error  
- **MAPE** — Mean Absolute Percentage Error
- **R² Score** — Coefficient of Determination
- **Training Time** — Model training duration

<br />

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     CLIENT (Browser)                     │
│                                                         │
│  React 19 + Vite 8 + TailwindCSS 4 + Framer Motion     │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │ Landing  │ │Dashboard │ │Predictions│ │Analytics │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
│  ┌──────────┐ ┌──────────┐                              │
│  │Watchlist │ │ Profile  │                              │
│  └──────────┘ └──────────┘                              │
└────────────────────┬────────────────────────────────────┘
                     │ REST API
┌────────────────────┴────────────────────────────────────┐
│                   BACKEND (FastAPI)                      │
│                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ Stock Service │  │  ML Service  │  │ Auth Service │  │
│  │ (Yahoo Fin.) │  │ (6 Models)   │  │   (JWT)      │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│                                                         │
│  ┌──────────────┐  ┌──────────────┐                     │
│  │  Prediction  │  │  Portfolio   │                     │
│  │   Engine     │  │   Service    │                     │
│  └──────────────┘  └──────────────┘                     │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────┴────────────────────────────────────┐
│                    DATA LAYER                            │
│                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   MongoDB    │  │Yahoo Finance │  │  ML Model    │  │
│  │  (Storage)   │  │   (Data)     │  │  (Weights)   │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
```

<br />

## 🎨 Design System

### Color Palette

| Token | Color | Usage |
|:------|:------|:------|
| `bg-primary` | `#0A0A0A` | Main background |
| `accent-purple` | `#A855F7` | Primary accent |
| `accent-pink` | `#EC4899` | Secondary accent |
| `accent-emerald` | `#10B981` | Success / Positive |
| `accent-orange` | `#F97316` | Warning / Highlight |

### Design Principles

- **Dark Mode First** — Near-black backgrounds with subtle glass surfaces
- **Glassmorphism** — Cards with `backdrop-blur`, translucent borders, and colored glow shadows
- **Gradient Accents** — Purple→Pink, Emerald→Blue, Orange→Red gradients throughout
- **Micro-Animations** — Spring physics, stagger reveals, smooth transitions (200-400ms)
- **Consistent Spacing** — 4px grid system: 4, 8, 12, 16, 24, 32, 48, 64, 96px
- **Typography** — Inter (UI) + JetBrains Mono (data/numbers)

<br />

## 📊 Supported Stocks

### US Markets
| Symbol | Company |
|:-------|:--------|
| AAPL | Apple Inc. |
| TSLA | Tesla Inc. |
| AMZN | Amazon.com |
| NVDA | NVIDIA Corp. |
| MSFT | Microsoft Corp. |

### Indian Markets
| Symbol | Company |
|:-------|:--------|
| RELIANCE | Reliance Industries |
| INFY | Infosys Ltd. |
| TCS | Tata Consultancy Services |
| HDFCBANK | HDFC Bank |
| ICICIBANK | ICICI Bank |

<br />

## 🔮 Roadmap

- [x] Frontend UI — Landing, Dashboard, Predictions, Analytics, Watchlist, Profile
- [x] Design System — Glassmorphism, gradients, animations, responsive
- [x] Mock Data Engine — Realistic stock data for frontend development
- [ ] Backend API — FastAPI with MongoDB integration
- [ ] Yahoo Finance Integration — Real-time stock data fetching
- [ ] ML Pipeline — Train and serve 6 prediction models
- [ ] Authentication — JWT-based user auth
- [ ] Real-time WebSocket — Live price updates
- [ ] Deployment — Docker + cloud hosting

<br />

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

<br />

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

<br />

---

<p align="center">
  <sub>Built with ❤️ and AI by <strong>Kshitiz Bansal</strong></sub>
  <br />
  <sub>⚡ Powered by React • FastAPI • TensorFlow • MongoDB</sub>
</p>
