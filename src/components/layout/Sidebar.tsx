import { Link, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';
import {
  LayoutDashboard,
  TrendingUp,
  Terminal,
  ArrowLeftRight,
  Wallet,
  Bot,
  FileText,
  Settings,
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Signals', href: '/signals', icon: TrendingUp },
  { name: 'Terminal', href: '/terminal', icon: Terminal },
  { name: 'Arbitrage', href: '/arbitrage', icon: ArrowLeftRight },
  { name: 'Portfolio', href: '/portfolio', icon: Wallet },
  { name: 'AI Assistant', href: '/ai', icon: Bot },
  { name: 'Reports', href: '/reports', icon: FileText },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="w-64 h-screen bg-surface-primary border-r border-border-primary flex flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-border-primary">
        <h1 className="text-xl font-bold text-text-primary">TradingBot</h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              to={item.href}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary-600 text-white'
                  : 'text-text-secondary hover:bg-surface-secondary hover:text-text-primary'
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* User section */}
      <div className="p-4 border-t border-border-primary">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-medium">
            U
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text-primary truncate">User</p>
            <p className="text-xs text-text-tertiary truncate">user@example.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};
