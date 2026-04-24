import React from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { formatPrice, formatPercent, formatCompact } from '../../lib/utils';

interface MarketData {
  symbol: string;
  price: number;
  change24h: number;
  changePercent24h: number;
  volume24h: number;
  high24h: number;
  low24h: number;
}

interface MarketOverviewWidgetProps {
  markets?: MarketData[];
}

export const MarketOverviewWidget: React.FC<MarketOverviewWidgetProps> = ({ markets }) => {
  // Mock data for demo
  const mockMarkets: MarketData[] = markets || [
    {
      symbol: 'BTC/USDT',
      price: 50234.50,
      change24h: 1234.50,
      changePercent24h: 2.52,
      volume24h: 28500000000,
      high24h: 50500,
      low24h: 48900,
    },
    {
      symbol: 'ETH/USDT',
      price: 3045.20,
      change24h: -45.80,
      changePercent24h: -1.48,
      volume24h: 15200000000,
      high24h: 3100,
      low24h: 3020,
    },
    {
      symbol: 'BNB/USDT',
      price: 352.80,
      change24h: 8.40,
      changePercent24h: 2.44,
      volume24h: 1200000000,
      high24h: 355,
      low24h: 345,
    },
    {
      symbol: 'SOL/USDT',
      price: 98.45,
      change24h: -2.15,
      changePercent24h: -2.14,
      volume24h: 850000000,
      high24h: 102,
      low24h: 97,
    },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-neutral-100">Market Overview</h3>
        <Activity className="w-5 h-5 text-primary-500" />
      </div>

      {/* Markets List */}
      <div className="flex-1 space-y-2 overflow-auto">
        {mockMarkets.map((market) => {
          const isPositive = market.change24h >= 0;

          return (
            <div
              key={market.symbol}
              className="glass-card p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              {/* Symbol and Price */}
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="text-sm font-semibold text-neutral-100">
                    {market.symbol}
                  </div>
                  <div className="text-xs text-neutral-500 mt-0.5">
                    Vol: {formatCompact(market.volume24h)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-base font-bold text-neutral-100 mono-numbers">
                    {formatPrice(market.price, 'USD', 2)}
                  </div>
                  <div className={`flex items-center justify-end gap-1 text-xs font-medium ${
                    isPositive ? 'text-success-500' : 'text-danger-500'
                  }`}>
                    {isPositive ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {formatPercent(market.changePercent24h)}
                  </div>
                </div>
              </div>

              {/* 24h Range */}
              <div className="relative h-1 bg-neutral-800 rounded-full overflow-hidden">
                <div
                  className={`absolute h-full rounded-full ${
                    isPositive ? 'bg-success-500' : 'bg-danger-500'
                  }`}
                  style={{
                    left: '0%',
                    width: `${((market.price - market.low24h) / (market.high24h - market.low24h)) * 100}%`,
                  }}
                />
              </div>
              <div className="flex items-center justify-between mt-1 text-xs text-neutral-500 mono-numbers">
                <span>{formatPrice(market.low24h, 'USD', 0)}</span>
                <span>24h</span>
                <span>{formatPrice(market.high24h, 'USD', 0)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MarketOverviewWidget;
