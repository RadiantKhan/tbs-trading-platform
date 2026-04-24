import React from 'react';
import { TrendingUp, Clock, Target, AlertCircle } from 'lucide-react';
import { formatPrice } from '../../lib/utils';

interface Signal {
  id: string;
  symbol: string;
  type: 'BUY' | 'SELL';
  strategy: string;
  confidence: number;
  entryPrice: number;
  targetPrice: number;
  stopLoss: number;
  timestamp: string;
  status: 'ACTIVE' | 'FILLED' | 'CANCELLED';
}

interface SignalsWidgetProps {
  signals?: Signal[];
}

export const SignalsWidget: React.FC<SignalsWidgetProps> = ({ signals }) => {
  // Mock data for demo
  const mockSignals: Signal[] = signals || [
    {
      id: '1',
      symbol: 'BTCUSDT',
      type: 'BUY',
      strategy: 'RSI Oversold',
      confidence: 8.5,
      entryPrice: 50000,
      targetPrice: 52000,
      stopLoss: 49000,
      timestamp: '2 min ago',
      status: 'ACTIVE',
    },
    {
      id: '2',
      symbol: 'ETHUSDT',
      type: 'SELL',
      strategy: 'MACD Divergence',
      confidence: 7.2,
      entryPrice: 3000,
      targetPrice: 2900,
      stopLoss: 3050,
      timestamp: '15 min ago',
      status: 'ACTIVE',
    },
    {
      id: '3',
      symbol: 'BNBUSDT',
      type: 'BUY',
      strategy: 'Bollinger Breakout',
      confidence: 9.1,
      entryPrice: 350,
      targetPrice: 365,
      stopLoss: 345,
      timestamp: '1 hour ago',
      status: 'FILLED',
    },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-neutral-100">Active Signals</h3>
        <span className="text-sm text-neutral-400">
          {mockSignals.filter(s => s.status === 'ACTIVE').length} active
        </span>
      </div>

      {/* Signals List */}
      <div className="flex-1 space-y-3 overflow-auto">
        {mockSignals.map((signal) => (
          <div
            key={signal.id}
            className="glass-card p-4 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-base font-bold text-neutral-100">
                  {signal.symbol}
                </span>
                <span
                  className={`px-2 py-0.5 text-xs font-medium rounded ${
                    signal.type === 'BUY'
                      ? 'bg-success-600/20 text-success-500'
                      : 'bg-danger-600/20 text-danger-500'
                  }`}
                >
                  {signal.type}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-primary-500" />
                <span className="text-sm font-medium text-primary-500">
                  {signal.confidence}/10
                </span>
              </div>
            </div>

            {/* Strategy */}
            <div className="text-xs text-neutral-400 mb-3">{signal.strategy}</div>

            {/* Prices */}
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div>
                <div className="text-neutral-500 mb-1">Entry</div>
                <div className="font-medium text-neutral-100 mono-numbers">
                  {formatPrice(signal.entryPrice, 'USD', 0)}
                </div>
              </div>
              <div>
                <div className="text-neutral-500 mb-1 flex items-center gap-1">
                  <Target className="w-3 h-3" />
                  Target
                </div>
                <div className="font-medium text-success-500 mono-numbers">
                  {formatPrice(signal.targetPrice, 'USD', 0)}
                </div>
              </div>
              <div>
                <div className="text-neutral-500 mb-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  Stop
                </div>
                <div className="font-medium text-danger-500 mono-numbers">
                  {formatPrice(signal.stopLoss, 'USD', 0)}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-neutral-800">
              <div className="flex items-center gap-1 text-xs text-neutral-500">
                <Clock className="w-3 h-3" />
                {signal.timestamp}
              </div>
              <span
                className={`text-xs font-medium ${
                  signal.status === 'ACTIVE'
                    ? 'text-primary-500'
                    : signal.status === 'FILLED'
                    ? 'text-success-500'
                    : 'text-neutral-500'
                }`}
              >
                {signal.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SignalsWidget;
