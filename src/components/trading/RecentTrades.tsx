import React from 'react';
import { Clock } from 'lucide-react';
import { formatPrice, formatCompact, cn } from '../../lib/utils';

interface Trade {
  id: string;
  price: number;
  amount: number;
  total: number;
  side: 'BUY' | 'SELL';
  timestamp: number;
}

interface RecentTradesProps {
  symbol?: string;
  trades?: Trade[];
  maxItems?: number;
}

export const RecentTrades: React.FC<RecentTradesProps> = ({
  symbol = 'BTC/USDT',
  trades,
  maxItems = 20,
}) => {
  // Generate mock trades
  const mockTrades: Trade[] = trades || Array.from({ length: maxItems }, (_, i) => {
    const basePrice = 50234.50;
    const side = Math.random() > 0.5 ? 'BUY' : 'SELL';
    const price = basePrice + (Math.random() - 0.5) * 100;
    const amount = Math.random() * 0.5 + 0.01;

    return {
      id: `trade-${i}`,
      price,
      amount,
      total: price * amount,
      side,
      timestamp: Date.now() - i * 1000 * Math.random() * 60,
    };
  });

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  return (
    <div className="h-full flex flex-col glass-card rounded-lg p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary-500" />
          <h3 className="text-lg font-semibold text-neutral-100">Recent Trades</h3>
        </div>
        <span className="text-sm text-neutral-400">{symbol}</span>
      </div>

      {/* Column Headers */}
      <div className="grid grid-cols-3 gap-2 text-xs text-neutral-500 mb-2 px-2">
        <div className="text-left">Price (USD)</div>
        <div className="text-right">Amount</div>
        <div className="text-right">Time</div>
      </div>

      {/* Trades List */}
      <div className="flex-1 overflow-y-auto space-y-0.5">
        {mockTrades.map((trade) => (
          <div
            key={trade.id}
            className={cn(
              'grid grid-cols-3 gap-2 text-xs py-1.5 px-2 rounded transition-colors',
              trade.side === 'BUY'
                ? 'hover:bg-success-500/5'
                : 'hover:bg-danger-500/5'
            )}
          >
            <div className={cn(
              'font-medium mono-numbers',
              trade.side === 'BUY' ? 'text-success-500' : 'text-danger-500'
            )}>
              {formatPrice(trade.price, 'USD', 2)}
            </div>
            <div className="text-right text-neutral-300 mono-numbers">
              {trade.amount.toFixed(4)}
            </div>
            <div className="text-right text-neutral-500 mono-numbers">
              {formatTime(trade.timestamp)}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Stats */}
      <div className="mt-3 pt-3 border-t border-neutral-800 grid grid-cols-2 gap-4 text-xs">
        <div>
          <div className="text-neutral-500 mb-1">Buy Volume</div>
          <div className="text-success-500 font-medium mono-numbers">
            {formatCompact(
              mockTrades
                .filter(t => t.side === 'BUY')
                .reduce((sum, t) => sum + t.amount, 0)
            )}
          </div>
        </div>
        <div>
          <div className="text-neutral-500 mb-1">Sell Volume</div>
          <div className="text-danger-500 font-medium mono-numbers">
            {formatCompact(
              mockTrades
                .filter(t => t.side === 'SELL')
                .reduce((sum, t) => sum + t.amount, 0)
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentTrades;
