# Personal Ledger

A modern, production-ready financial tracking application built with React, showcasing best practices in component architecture, performance optimization, and code organization.

## 🎯 Features

- **Financial Dashboard**: Real-time overview of income, expenses, savings, and net worth
- **Transaction Management**: Add, view, and delete transactions with category tracking
- **Goal Tracking**: Set and monitor financial goals with progress visualization
- **Analytics**: Interactive charts for cashflow analysis and spending breakdown
- **Responsive Design**: Beautiful dark theme interface optimized for all devices
- **Performance Optimized**: Lazy loading, code splitting, and memoization

## 🏗️ Architecture

### Modern React Best Practices
- **Functional Components**: Pure functions with Hooks
- **Custom Hooks**: Business logic isolated in reusable hooks
  - `useLedgerData()`: Memoized financial calculations
  - `useModalState()`: Centralized modal and form state
  - `useTransactionActions()`: Transaction handlers
  - `useGoalActions()`: Goal management handlers

### Code Organization
```
src/
├── components/
│   ├── Ledger.jsx (main container - 275 lines)
│   ├── shared/ (reusable UI components)
│   ├── tabs/ (feature-specific tab components)
│   └── modals/ (modal dialogs)
├── hooks/ (custom React hooks)
├── constants.js (app-wide constants)
└── utils/ (styling utilities)
```

### Performance Features
- ✅ **Lazy Loading**: Components code-split with React.lazy()
- ✅ **Suspense Boundaries**: Loading states for async components
- ✅ **Memoization**: useMemo for expensive calculations
- ✅ **Callback Optimization**: useCallback for event handlers

## 🚀 Getting Started

### Prerequisites
- Node.js v20+
- npm v11+

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
App runs on `http://localhost:5173/`

### Build
```bash
npm run build
```

### Linting
```bash
npm run lint
```

## 📦 Dependencies
- **React 19.2.0**: UI framework
- **React DOM 19.2.0**: DOM rendering
- **Recharts 2.10.3**: Charting library
- **Vite 5.4.21**: Build tool (ESM, HMR)
- **ESLint 9.39.1**: Code quality

## ✨ Highlights

| Aspect | Implementation |
|--------|-----------------|
| Main Component | Reduced from 1,097 → 275 lines |
| Custom Hooks | 4 specialized hooks for logic reuse |
| Lazy Components | 8 components code-split |
| Linting | 0 errors, 0 warnings |
| Performance | Memoized calculations, optimized renders |

## 📄 License

Personal project - Educational purposes.

---

**Built with React best practices for scalability and maintainability.**



# personal-ledger
A dashboard to track your personal income and expenses built in ReactJs
