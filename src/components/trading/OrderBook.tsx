import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { formatPrice, formatCompact, cn } from '../../lib/utils';

interface OrderBookEntry {
  price: number;
  amount: number;
  total: number;
}

interface OrderBookProps {
  symbol?: string;
  bids?: OrderBookEntry[];
  asks?: OrderBookEntry[];
  lastPrice?: number;
  precision?: number;
}

export const OrderBook: React.FC<OrderBookProps> = ({
  symbol = 'BTC/USDT',
  bids,
  asks,
  lastPrice = 50234.50,
  precision = 2,
}) => {
  const [grouping, setGrouping] = useState<number>(0.01);
  const [view, setView] = useState<'both' | 'bids' | 'asks'>('both');

  // Mock data
  const mockBids: OrderBookEntry[] = bids || Array.from({ length: 15 }, (_, i) => {
    const price = lastPrice - (i + 1) * 10;
    const amount = Math.random() * 2 + 0.1;
    return {
      price,
      amount,
      total: amount * price,
    };
  });

  const mockAsks: OrderBookEntry[] = asks || Array.from({ length: 15 }, (_, i) => {
    const price = lastPrice + (i + 1) * 10;
    const amount = Math.random() * 2 + 0.1;
    return {
      price,
      amount,
      total: amount * price,
    };
  });

  const maxBidTotal = Math.max(...mockBids.map(b => b.total));
  const maxAskTotal = Math.max(...mockAsks.map(a => a.total));

  const priceChange = 1234.50;
  const priceChangePercent = 2.52;
  const isPositive = priceChange >= 0;

  const groupingOptions = [0.01, 0.1, 1, 10, 100];

  return (
    <div className="h-full flex flex-col glass-card rounded-lg p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary-500" />
          <h3 className="text-lg font-semibold text-neutral-100">Order Book</h3>
          <span className="text-sm text-neutral-400">{symbol}</span>
        </div>

        {/* View Toggle */}
        <div className="flex gap-1 glass-card p-1 rounded">
          <button
            onClick={() => setView('both')}
            className={cn(
              'px-2 py-1 text-xs rounded transition-colors',
              view === 'both' ? 'bg-primary-600 text-white' : 'text-neutral-400 hover:text-neutral-100'
            )}
          >
            Both
          </button>
          <button
            onClick={() => setView('bids')}
            className={cn(
              'px-2 py-1 text-xs rounded transition-colors',
              view === 'bids' ? 'bg-success-600 text-white' : 'text-neutral-400 hover:text-neutral-100'
            )}
          >
            Bids
          </button>
          <button
            onClick={() => setView('asks')}
            className={cn(
              'px-2 py-1 text-xs rounded transition-colors',
              view === 'asks' ? 'bg-danger-600 text-white' : 'text-neutral-400 hover:text-neutral-100'
            )}
          >
            Asks
          </button>
        </div>
      </div>

      {/* Grouping Selector */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs text-neutral-400">Group:</span>
        <div className="flex gap-1">
          {groupingOptions.map((g) => (
            <button
              key={g}
              onClick={() => setGrouping(g)}
              className={cn(
                'px-2 py-0.5 text-xs rounded transition-colors',
                g === grouping
                  ? 'bg-neutral-700 text-neutral-100'
                  : 'text-neutral-500 hover:text-neutral-100 hover:bg-neutral-800'
              )}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Column Headers */}
      <div className="grid grid-cols-3 gap-2 text-xs text-neutral-500 mb-2 px-2">
        <div className="text-left">Price (USD)</div>
        <div className="text-right">Amount</div>
        <div className="text-right">Total</div>
      </div>

      {/* Order Book Content */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Asks (Sell Orders) */}
        {(view === 'both' || view === 'asks') && (
          <div className="flex-1 overflow-y-auto flex flex-col-reverse">
            {mockAsks.slice(0, view === 'both' ? 8 : 15).map((ask, index) => (
              <div
                key={`ask-${index}`}
                className="relative grid grid-cols-3 gap-2 text-xs py-1 px-2 hover:bg-danger-500/10 cursor-pointer transition-colors"
              >
                {/* Background bar */}
                <div
                  className="absolute right-0 top-0 h-full bg-danger-500/10"
                  style={{ width: `${(ask.total / maxAskTotal) * 100}%` }}
                />

                <div className="relative text-danger-500 font-medium mono-numbers">
                  {formatPrice(ask.price, 'USD', precision)}
                </div>
                <div className="relative text-right text-neutral-300 mono-numbers">
                  {ask.amount.toFixed(4)}
                </div>
                <div className="relative text-right text-neutral-400 mono-numbers">
                  {formatCompact(ask.total)}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Current Price */}
        {view === 'both' && (
          <div className="my-2 glass-card p-2 rounded">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-neutral-100 mono-numbers">
                  {formatPrice(lastPrice, 'USD', precision)}
                </span>
                {isPositive ? (
                  <TrendingUp className="w-4 h-4 text-success-500" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-danger-500" />
                )}
              </div>
              <div className={cn(
                'text-sm font-medium mono-numbers',
                isPositive ? 'text-success-500' : 'text-danger-500'
              )}>
                {isPositive ? '+' : ''}{formatPrice(priceChange)} ({isPositive ? '+' : ''}{priceChangePercent.toFixed(2)}%)
              </div>
            </div>
          </div>
        )}

        {/* Bids (Buy Orders) */}
        {(view === 'both' || view === 'bids') && (
          <div className="flex-1 overflow-y-auto">
            {mockBids.slice(0, view === 'both' ? 8 : 15).map((bid, index) => (
              <div
                key={`bid-${index}`}
                className="relative grid grid-cols-3 gap-2 text-xs py-1 px-2 hover:bg-success-500/10 cursor-pointer transition-colors"
              >
                {/* Background bar */}
                <div
                  className="absolute right-0 top-0 h-full bg-success-500/10"
                  style={{ width: `${(bid.total / maxBidTotal) * 100}%` }}
                />

                <div className="relative text-success-500 font-medium mono-numbers">
                  {formatPrice(bid.price, 'USD', precision)}
                </div>
                <div className="relative text-right text-neutral-300 mono-numbers">
                  {bid.amount.toFixed(4)}
                </div>
                <div className="relative text-right text-neutral-400 mono-numbers">
                  {formatCompact(bid.total)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Stats */}
      <div className="mt-3 pt-3 border-t border-neutral-800 grid grid-cols-2 gap-4 text-xs">
        <div>
          <div className="text-neutral-500 mb-1">Bid Volume</div>
          <div className="text-success-500 font-medium mono-numbers">
            {formatCompact(mockBids.reduce((sum, b) => sum + b.amount, 0))}
          </div>
        </div>
        <div>
          <div className="text-neutral-500 mb-1">Ask Volume</div>
          <div className="text-danger-500 font-medium mono-numbers">
            {formatCompact(mockAsks.reduce((sum, a) => sum + a.amount, 0))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderBook;
