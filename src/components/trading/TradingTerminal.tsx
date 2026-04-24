import React from 'react';
import { TradingChart } from './TradingChart';
import { OrderBook } from './OrderBook';
import { OrderForm } from './OrderForm';
import { RecentTrades } from './RecentTrades';

interface TradingTerminalProps {
  symbol?: string;
}

export const TradingTerminal: React.FC<TradingTerminalProps> = ({
  symbol = 'BTC/USDT',
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-neutral-100 mb-1">Trading Terminal</h1>
        <p className="text-neutral-400">Professional trading interface</p>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-12 gap-4 h-[calc(100vh-180px)]">
        {/* Left Column - Chart */}
        <div className="col-span-8 flex flex-col gap-4">
          {/* Chart */}
          <div className="flex-1">
            <TradingChart symbol={symbol} height={600} />
          </div>
        </div>

        {/* Right Column - Order Book, Trades, Order Form */}
        <div className="col-span-4 flex flex-col gap-4">
          {/* Order Book */}
          <div className="h-[400px]">
            <OrderBook symbol={symbol} />
          </div>

          {/* Recent Trades */}
          <div className="h-[300px]">
            <RecentTrades symbol={symbol} maxItems={15} />
          </div>

          {/* Order Form */}
          <div className="flex-1">
            <OrderForm symbol={symbol} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TradingTerminal;
