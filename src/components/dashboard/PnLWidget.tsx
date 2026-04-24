import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { formatPrice } from '../../lib/utils';

interface PnLData {
  timestamp: string;
  value: number;
  pnl: number;
}

interface PnLWidgetProps {
  data?: PnLData[];
  timeframe?: '1D' | '1W' | '1M' | '3M' | '1Y' | 'ALL';
}

export const PnLWidget: React.FC<PnLWidgetProps> = ({ data, timeframe = '1D' }) => {
  // Mock data for demo
  const mockData: PnLData[] = data || Array.from({ length: 24 }, (_, i) => ({
    timestamp: `${i}:00`,
    value: 100000 + Math.random() * 10000 - 5000,
    pnl: Math.random() * 2000 - 1000,
  }));

  const totalPnL = mockData[mockData.length - 1].pnl;
  const isPositive = totalPnL >= 0;

  const timeframes = ['1D', '1W', '1M', '3M', '1Y', 'ALL'];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-neutral-100">P&L Chart</h3>
          <div className="flex items-center gap-2 mt-1">
            <span className={`text-xl font-bold mono-numbers ${isPositive ? 'text-success-500' : 'text-danger-500'}`}>
              {formatPrice(totalPnL)}
            </span>
            {isPositive ? (
              <TrendingUp className="w-5 h-5 text-success-500" />
            ) : (
              <TrendingDown className="w-5 h-5 text-danger-500" />
            )}
          </div>
        </div>

        {/* Timeframe Selector */}
        <div className="flex gap-1 glass-card p-1 rounded-lg">
          {timeframes.map((tf) => (
            <button
              key={tf}
              className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                tf === timeframe
                  ? 'bg-primary-600 text-white'
                  : 'text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={mockData}>
            <defs>
              <linearGradient id="pnlGradient" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor={isPositive ? '#22c55e' : '#ef4444'}
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor={isPositive ? '#22c55e' : '#ef4444'}
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a3449" />
            <XAxis
              dataKey="timestamp"
              stroke="#64748b"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="#64748b"
              style={{ fontSize: '12px' }}
              tickFormatter={(value) => formatPrice(value, 'USD', 0)}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(17, 24, 39, 0.9)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                backdropFilter: 'blur(10px)',
              }}
              labelStyle={{ color: '#f8fafc' }}
              formatter={(value: number) => [formatPrice(value), 'P&L']}
            />
            <Area
              type="monotone"
              dataKey="pnl"
              stroke={isPositive ? '#22c55e' : '#ef4444'}
              strokeWidth={2}
              fill="url(#pnlGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PnLWidget;
