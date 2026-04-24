import { BrowserRouter as Router } from 'react-router-dom'
import { DashboardPage } from './components/dashboard/DashboardPage'
import { TradingTerminalAdvanced } from './components/trading/TradingTerminalAdvanced'
import { NotificationProvider } from './components/ui/NotificationProvider'

function App() {
  // Simple demo app with our new components
  const showDashboard = window.location.pathname === '/' || window.location.pathname === '/dashboard'
  const showTrading = window.location.pathname === '/trading'

  return (
    <NotificationProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950">
          {/* Simple Navigation */}
          <nav className="glass-card mx-6 mt-6 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-neutral-100">TBS Trading Platform</h1>
              <div className="flex gap-4">
                <a
                  href="/"
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    showDashboard ? 'bg-primary-600 text-white' : 'text-neutral-400 hover:text-neutral-100'
                  }`}
                >
                  Dashboard
                </a>
                <a
                  href="/trading"
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    showTrading ? 'bg-primary-600 text-white' : 'text-neutral-400 hover:text-neutral-100'
                  }`}
                >
                  Trading
                </a>
              </div>
            </div>
          </nav>

          {/* Content */}
          <div className="p-6">
            {showDashboard && <DashboardPage />}
            {showTrading && <TradingTerminalAdvanced />}
            {!showDashboard && !showTrading && (
              <div className="text-center text-neutral-400 mt-20">
                <h2 className="text-2xl mb-4">Welcome to TBS Trading Platform</h2>
                <p>Navigate using the menu above</p>
              </div>
            )}
          </div>
        </div>
      </Router>
    </NotificationProvider>
  )
}

export default App

