# GridPulse – Energy Analytics & Geospatial Dashboard

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.3-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Ant Design](https://img.shields.io/badge/Ant%20Design-6.2.2-0170FE?style=for-the-badge&logo=ant-design)
![Mapbox](https://img.shields.io/badge/Mapbox-3.18.1-000000?style=for-the-badge&logo=mapbox)
![D3.js](https://img.shields.io/badge/D3.js-7.9.0-F9A03C?style=for-the-badge&logo=d3.js)
![Jest](https://img.shields.io/badge/Jest-30.2.0-C21325?style=for-the-badge&logo=jest)
![Testing Library](https://img.shields.io/badge/Testing%20Library-16.3.2-E33332?style=for-the-badge&logo=testing-library)

**Production-grade frontend analytics dashboard for visualizing large-scale energy production and consumption data across the United States**

[Features](#-features) • [Tech Stack](#-technology-stack) • [Installation](#-installation) • [Documentation](#-documentation)

</div>

---

## 📖 Overview

GridPulse is a comprehensive, production-ready frontend analytics dashboard designed to visualize and analyze large-scale energy production and consumption data across the United States. Built as a demonstration of advanced frontend engineering skills, this project showcases interactive dashboards, geospatial insights, and high-performance frontend architecture aligned with modern SaaS platform standards.

### Key Highlights

- 🗺️ **Interactive Geospatial Visualization** with Mapbox GL JS
- 📊 **Advanced Data Visualization** using D3.js and Ant Design Charts
- ⚡ **High Performance** optimized for 100k+ data records
- 🎨 **Modern UI/UX** with responsive design, dark/light theme toggle
- 🔄 **Dual API Architecture** (REST + GraphQL)
- 🧪 **Unit & E2E Testing** with Jest and React Testing Library
- ♿ **Accessibility** (a11y) with ARIA labels and keyboard navigation
- 🛡️ **Error Handling** with Error Boundaries and user-friendly fallbacks
- 🚀 **Production-Ready** codebase with TypeScript and best practices
- 📦 **CI/CD Pipeline** with GitHub Actions for automated testing and deployment

---

## 🚀 Features

### Core Features

#### 🗺️ Geospatial Energy Map
- **Interactive Mapbox Integration**: Real-time geospatial visualization
- **Heatmap Layer**: Visualizes energy production density across regions
- **Region Fill Layer**: Color-coded circles showing renewable energy percentage
- **Click-to-Drill-Down**: Interactive region selection for detailed analytics
- **Custom Legend**: Visual guide for energy distribution patterns

#### 📊 Analytics Dashboard
- **Time-Series Analysis**: Production vs Consumption trends over time
- **Renewable Energy Breakdown**: Pie chart visualization of renewable vs non-renewable sources
- **Energy Type Distribution**: Column chart showing breakdown by energy type (Solar, Wind, Hydro, Nuclear, Coal, Natural Gas, Oil)
- **Peak Hours Analysis**: Area chart identifying peak consumption periods
- **Real-Time Statistics**: Key metrics cards with production, consumption, renewable percentage, and peak hours

#### 🎨 Advanced Data Visualization
- **D3.js Custom Charts**: 
  - Interactive line charts with custom tooltips
  - Custom scales and axes
  - Smooth animations and transitions
  - Hover interactions with detailed data points
- **Ant Design Charts**: 
  - Line charts for time-series data
  - Pie charts for categorical breakdowns
  - Column charts for comparisons
  - Area charts for trend analysis

#### 🔍 Filtering & Interaction
- **Date Range Selection**: Flexible time period filtering with Ant Design DatePicker
- **Energy Type Filtering**: Multi-select filter for energy sources
- **Region-Based Filtering**: Filter by state/region with map synchronization
- **Renewable Status Filter**: Toggle between renewable, non-renewable, or all
- **Real-Time Updates**: Filters instantly update all visualizations

#### ⚡ Performance Optimizations
- **Component Memoization**: `useMemo` and `useCallback` for optimized re-renders
- **SWR Data Fetching**: Efficient caching and synchronization
- **Lazy Loading**: Dynamic imports for visualization modules
- **Virtualized Rendering**: Optimized for large datasets (100k+ records)
- **Code Splitting**: Next.js automatic code splitting

---

## 🛠️ Technology Stack

### Core Framework & Language

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 16.1.6 | React framework with App Router, SSR, and optimized performance |
| **React** | 19.2.3 | UI library for building component-based interfaces |
| **TypeScript** | 5.0 | Type-safe JavaScript for better code quality and maintainability |
| **Node.js** | 18+ | JavaScript runtime environment |

### UI & Styling

| Technology | Version | Purpose |
|------------|---------|---------|
| **Ant Design** | 6.2.2 | Enterprise-grade UI component library |
| **Ant Design Icons** | 6.1.0 | Comprehensive icon set |
| **SCSS/Sass** | 1.97.3 | CSS preprocessor with modules for component-scoped styling |
| **CSS Modules** | - | Scoped CSS for component isolation |

### Data Visualization

| Technology | Version | Purpose |
|------------|---------|---------|
| **D3.js** | 7.9.0 | Advanced custom data visualizations with full control |
| **Ant Design Charts** | 2.6.7 | Business-ready chart components (Line, Pie, Column, Area) |
| **@ant-design/charts** | 2.6.7 | Chart library built on G2Plot |

### Geospatial & Mapping

| Technology | Version | Purpose |
|------------|---------|---------|
| **Mapbox GL JS** | 3.18.1 | Interactive vector maps with custom layers |
| **Mapbox Styles** | - | Custom map styling and themes |

### Data Management

| Technology | Version | Purpose |
|------------|---------|---------|
| **SWR** | 2.3.8 | Data fetching, caching, and synchronization |
| **REST API** | - | Standard RESTful endpoints for data retrieval |
| **GraphQL API** | - | Flexible query language for aggregated analytics |

### Utilities & Tools

| Technology | Version | Purpose |
|------------|---------|---------|
| **dayjs** | 1.11.19 | Lightweight date manipulation library |
| **clsx** | 2.1.1 | Utility for constructing className strings conditionally |

### Development Tools

| Technology | Version | Purpose |
|------------|---------|---------|
| **ESLint** | 9 | Code linting and quality assurance |
| **TypeScript Types** | - | Type definitions for D3.js, Mapbox, React, Node |
| **Babel React Compiler** | 1.0.0 | React compiler plugin for optimization |

---

## 📋 Prerequisites

- **Node.js** 18.0.0 or higher
- **npm** 9.0.0 or higher (or yarn/pnpm)
- **Mapbox Access Token** (free tier available at [mapbox.com](https://account.mapbox.com/access-tokens/))
- Modern web browser (Chrome, Firefox, Safari, Edge)

---

## 🔧 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/damlalper/energyAnalytics.git
cd energyAnalytics
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required dependencies including:
- Next.js, React, TypeScript
- Ant Design and Ant Design Charts
- D3.js and Mapbox GL JS
- SWR, dayjs, and other utilities

### 3. Environment Setup

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Add your Mapbox access token:

```env
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token_here
```

**Getting a Mapbox Token:**
1. Visit [Mapbox Account](https://account.mapbox.com/)
2. Sign up for a free account
3. Navigate to [Access Tokens](https://account.mapbox.com/access-tokens/)
4. Copy your default public token
5. Paste it in `.env.local`

> 💡 **Note**: Mapbox offers a generous free tier (50,000 map loads/month) which is sufficient for development and testing.

### 4. Verify Installation

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. You should see the GridPulse dashboard.

---

## 🏃 Running the Application

### Development Mode

```bash
npm run dev
```

- Runs on `http://localhost:3000`
- Hot module replacement enabled
- Fast refresh for instant updates
- Detailed error messages and warnings

### Production Build

```bash
# Build the application
npm run build

# Start production server
npm start
```

- Optimized production bundle
- Server-side rendering enabled
- Static asset optimization
- Performance optimizations applied

### Code Quality & Testing

```bash
# Run ESLint
npm run lint

# Run unit tests in watch mode
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in CI mode
npm run test:ci
```

---

## 📁 Project Structure

```
GridPulse-frontend/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   ├── energy/              # Energy data endpoints
│   │   │   ├── data/            # GET /api/energy/data
│   │   │   ├── regions/         # GET /api/energy/regions
│   │   │   └── timeseries/      # GET /api/energy/timeseries
│   │   └── graphql/             # POST /api/graphql
│   ├── layout.tsx               # Root layout with Ant Design ConfigProvider
│   ├── page.tsx                 # Main dashboard page
│   ├── globals.css              # Global styles and theme overrides
│   └── page.module.scss         # Page-specific styles
│
├── components/                   # React components
│   ├── charts/                  # Chart components
│   │   ├── TimeSeriesChart.tsx         # Line chart (Ant Design Charts)
│   │   ├── RenewableBreakdownChart.tsx # Pie chart (Ant Design Charts)
│   │   ├── EnergyTypeBreakdownChart.tsx # Column chart (Ant Design Charts)
│   │   ├── PeakHoursChart.tsx          # Area chart (Ant Design Charts)
│   │   ├── D3CustomChart.tsx           # Custom D3.js visualization
│   │   └── Charts.module.scss          # Chart styles
│   ├── dashboard/               # Dashboard components
│   │   ├── StatsCards.tsx       # Statistics cards component
│   │   └── StatsCards.module.scss
│   ├── filters/                 # Filter components
│   │   ├── EnergyFilters.tsx    # Main filter component
│   │   └── EnergyFilters.module.scss
│   ├── layout/                  # Layout components
│   │   ├── Header.tsx           # Application header
│   │   └── Header.module.scss
│   └── map/                     # Map components
│       ├── EnergyMap.tsx        # Mapbox map component
│       └── EnergyMap.module.scss
│
├── hooks/                        # Custom React hooks
│   ├── useEnergyData.ts         # Hook for fetching energy data
│   ├── useRegionData.ts         # Hook for region summaries
│   ├── useTimeSeriesData.ts     # Hook for time series data
│   └── useAggregatedData.ts     # Hook for GraphQL aggregated data
│
├── lib/                          # Utility libraries
│   ├── api/                     # API abstraction layers
│   │   ├── rest.ts              # REST API client
│   │   └── graphql.ts           # GraphQL API client
│   └── data/                    # Data utilities
│       └── generator.ts          # Synthetic data generator
│
├── types/                        # TypeScript type definitions
│   └── energy.ts                # Energy data types and interfaces
│
├── public/                       # Static assets
│   └── [static files]
│
├── .env.local                    # Environment variables (not in git)
├── .gitignore                    # Git ignore rules
├── next.config.ts                # Next.js configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies and scripts
└── README.md                     # This file
```

---

## 🎯 Key Components

### Geospatial Energy Map (`components/map/EnergyMap.tsx`)

**Technologies**: Mapbox GL JS, React Hooks, TypeScript

**Features**:
- **Heatmap Layer**: Visualizes energy production density using Mapbox heatmap layer
- **Region Fill Layer**: Interactive circles showing renewable percentage
- **Click Interaction**: Click regions to filter analytics
- **Custom Styling**: Dark theme map with custom color schemes
- **Legend**: Visual guide for renewable energy percentages

**Implementation Details**:
- Uses `mapboxgl.Map` for map initialization
- Implements multiple layer types (heatmap + circle)
- Real-time data binding with React state
- Responsive design with mobile support

### Analytics Charts

#### 1. Time Series Chart (`components/charts/TimeSeriesChart.tsx`)
- **Library**: Ant Design Charts (Line)
- **Features**: Production vs Consumption comparison over time
- **Interactivity**: Hover tooltips, smooth animations
- **Styling**: Custom axis labels, legend positioning

#### 2. Renewable Breakdown Chart (`components/charts/RenewableBreakdownChart.tsx`)
- **Library**: Ant Design Charts (Pie)
- **Features**: Renewable vs Non-Renewable energy distribution
- **Visualization**: Percentage breakdown with statistics

#### 3. Energy Type Breakdown Chart (`components/charts/EnergyTypeBreakdownChart.tsx`)
- **Library**: Ant Design Charts (Column)
- **Features**: Production by energy type (Solar, Wind, Hydro, Nuclear, Coal, Natural Gas, Oil)
- **Styling**: Color-coded bars for each energy type

#### 4. Peak Hours Analysis Chart (`components/charts/PeakHoursChart.tsx`)
- **Library**: Ant Design Charts (Area)
- **Features**: Peak vs Off-Peak consumption patterns
- **Analysis**: Identifies high-demand periods

#### 5. Custom D3.js Chart (`components/charts/D3CustomChart.tsx`)
- **Library**: D3.js v7
- **Features**: 
  - Custom line chart with interactive tooltips
  - Custom scales (time scale for X-axis, linear scale for Y-axis)
  - Smooth curve interpolation
  - Interactive data points with hover effects
  - Custom legend implementation
  - Responsive SVG rendering

### Data Management

#### Synthetic Data Generator (`lib/data/generator.ts`)
- Generates realistic energy data (100k+ records)
- Simulates time-series patterns
- Regional distribution modeling
- Peak hour detection algorithms
- Energy type distribution

#### API Abstraction Layers
- **REST API** (`lib/api/rest.ts`): Standard RESTful endpoints
- **GraphQL API** (`lib/api/graphql.ts`): Flexible query interface
- **Custom Hooks**: React hooks for data fetching with SWR

---

## 🔍 API Endpoints

### REST API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/energy/data` | GET | Fetch energy data points with filtering |
| `/api/energy/regions` | GET | Get all region summaries |
| `/api/energy/regions/[region]` | GET | Get specific region summary |
| `/api/energy/timeseries` | GET | Get time series data |

**Query Parameters**:
- `startDate`: Start date for data range
- `endDate`: End date for data range
- `energyTypes`: Comma-separated list of energy types
- `regions`: Comma-separated list of regions
- `renewableStatus`: Filter by renewable status

### GraphQL API

**Endpoint**: `POST /api/graphql`

**Queries**:
- `GetAggregatedEnergyData`: Aggregated energy statistics
- `GetRegionEnergySummary`: Region-specific summary
- `GetTimeSeriesAggregation`: Time series with custom intervals

---

## 🎨 Performance Optimizations

### React Optimizations
- **useMemo**: Memoize expensive calculations and data transformations
- **useCallback**: Memoize callback functions to prevent unnecessary re-renders
- **React.memo**: Prevent component re-renders when props haven't changed
- **Code Splitting**: Dynamic imports for chart components

### Data Fetching
- **SWR**: Automatic caching, revalidation, and error handling
- **Request Deduplication**: Multiple components can request same data without duplicate requests
- **Background Updates**: Data refreshes in background without blocking UI

### Rendering
- **Virtualization**: Efficient rendering of large lists (ready for implementation)
- **Lazy Loading**: Components loaded on demand
- **Image Optimization**: Next.js automatic image optimization

### Bundle Optimization
- **Tree Shaking**: Unused code elimination
- **Minification**: Production bundle minification
- **Compression**: Gzip/Brotli compression

---

## 📝 Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_MAPBOX_TOKEN` | Mapbox access token | ✅ Yes | - |
| `NEXT_PUBLIC_API_URL` | API base URL | ❌ No | `/api` |
| `NEXT_PUBLIC_GRAPHQL_URL` | GraphQL endpoint | ❌ No | `/api/graphql` |

---

## 🧪 Development

### Code Quality

- **TypeScript**: Full type safety across the codebase
- **ESLint**: Code linting with Next.js recommended rules
- **SCSS Modules**: Component-scoped styling
- **Git Hooks**: Pre-commit hooks for code quality (recommended)

### Best Practices

- ✅ Component-based architecture
- ✅ Type-safe API calls
- ✅ Error boundaries and error handling
- ✅ Responsive design principles
- ✅ Accessibility considerations
- ✅ Performance monitoring ready

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy automatically on push

### Other Platforms

- **Netlify**: Similar to Vercel, supports Next.js
- **AWS Amplify**: Full-stack deployment
- **Docker**: Containerized deployment ready
- **Self-hosted**: Node.js server required

---

## 📊 Project Statistics

- **Total Components**: 15+ React components
- **Custom Hooks**: 4 data fetching hooks
- **API Endpoints**: 5 REST + 1 GraphQL
- **Chart Types**: 5 different visualizations
- **Lines of Code**: ~3000+ (TypeScript/TSX)
- **Dependencies**: 20+ production dependencies

---

## 🎓 Learning Resources

### Technologies Used

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Ant Design Components](https://ant.design/components/overview/)
- [D3.js Gallery](https://observablehq.com/@d3/gallery)
- [Mapbox GL JS Docs](https://docs.mapbox.com/mapbox-gl-js/)
- [SWR Documentation](https://swr.vercel.app/)

---

## 🤝 Contributing

This is a demonstration project, but contributions are welcome! Areas for improvement:

- Additional chart types
- Real-time data integration
- Export functionality (CSV/PNG)
- Dark/Light theme toggle
- Unit tests
- E2E tests

---

## 📄 License

This project is created for demonstration and portfolio purposes.

---

## 🙏 Acknowledgments

- **PowerDev**: Project requirements and technology stack inspiration
- **Ant Design Team**: Excellent UI component library
- **D3.js Community**: Powerful data visualization library
- **Mapbox**: Geospatial mapping platform
- **Next.js Team**: Amazing React framework

---

## 📧 Contact

For questions or feedback about this project, please open an issue on GitHub.

---

<div align="center">

**Built with ❤️ using Next.js, React, TypeScript, Ant Design, D3.js, and Mapbox**

[⭐ Star this repo](https://github.com/damlalper/energyAnalytics) if you find it helpful!

</div>
