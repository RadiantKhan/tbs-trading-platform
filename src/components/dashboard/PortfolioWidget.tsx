import React from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { formatPrice, formatPercent, getValueColor } from '../../lib/utils';

interface PortfolioData {
  totalValue: number;
  totalPnL: number;
  totalPnLPercent: number;
  dayPnL: number;
  dayPnLPercent: number;
  positions: number;
}

interface PortfolioWidgetProps {
  data?: PortfolioData;
}

export const PortfolioWidget: React.FC<PortfolioWidgetProps> = ({ data }) => {
  // Mock data for demo
  const portfolioData: PortfolioData = data || {
    totalValue: 125430.50,
    totalPnL: 15430.50,
    totalPnLPercent: 14.05,
    dayPnL: 2340.25,
    dayPnLPercent: 1.90,
    positions: 8,
  };

  return (
    <div className="h-full flex flex-col gap-4">
      {/* Total Value */}
      <div className="glass-card p-4 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-neutral-400">Total Portfolio Value</span>
          <DollarSign className="w-4 h-4 text-primary-500" />
        </div>
        <div className="text-2xl font-bold text-neutral-100 mono-numbers">
          {formatPrice(portfolioData.totalValue)}
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className={`text-sm font-medium ${getValueColor(portfolioData.totalPnL)}`}>
            {formatPrice(portfolioData.totalPnL)}
          </span>
          <span className={`text-sm ${getValueColor(portfolioData.totalPnLPercent)}`}>
            ({formatPercent(portfolioData.totalPnLPercent)})
          </span>
        </div>
      </div>

      {/* Day P&L */}
      <div className="glass-card p-4 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-neutral-400">Today's P&L</span>
          {portfolioData.dayPnL >= 0 ? (
            <TrendingUp className="w-4 h-4 text-success-500" />
          ) : (
            <TrendingDown className="w-4 h-4 text-danger-500" />
          )}
        </div>
        <div className={`text-xl font-bold mono-numbers ${getValueColor(portfolioData.dayPnL)}`}>
          {formatPrice(portfolioData.dayPnL)}
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className={`text-sm ${getValueColor(portfolioData.dayPnLPercent)}`}>
            {formatPercent(portfolioData.dayPnLPercent)}
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card p-3 rounded-lg">
          <div className="text-xs text-neutral-400 mb-1">Open Positions</div>
          <div className="text-lg font-bold text-neutral-100 mono-numbers">
            {portfolioData.positions}
          </div>
        </div>
        <div className="glass-card p-3 rounded-lg">
          <div className="text-xs text-neutral-400 mb-1">Win Rate</div>
          <div className="text-lg font-bold text-success-500 mono-numbers">
            68.5%
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioWidget;
