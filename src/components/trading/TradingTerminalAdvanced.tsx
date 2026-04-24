import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TradingChart } from './TradingChart';
import { OrderBook } from './OrderBook';
import { OrderForm } from './OrderForm';
import { RecentTrades } from './RecentTrades';
import { PositionsTable } from './PositionsTable';
import { OrderHistory } from './OrderHistory';
import { Watchlist } from './Watchlist';
import { fadeIn } from '../../lib/animations';

interface TradingTerminalAdvancedProps {
  symbol?: string;
}

export const TradingTerminalAdvanced: React.FC<TradingTerminalAdvancedProps> = ({
  symbol: initialSymbol = 'BTC/USDT',
}) => {
  const [symbol, setSymbol] = useState(initialSymbol);
  const [activeTab, setActiveTab] = useState<'positions' | 'history'>('positions');

  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 p-6"
    >
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-neutral-100 mb-1">Advanced Trading Terminal</h1>
        <p className="text-neutral-400">Professional trading interface with full market access</p>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-12 gap-4">
        {/* Left Sidebar - Watchlist */}
        <div className="col-span-2 h-[calc(100vh-180px)]">
          <Watchlist onSelect={setSymbol} />
        </div>

        {/* Center - Chart and Tables */}
        <div className="col-span-7 flex flex-col gap-4">
          {/* Chart */}
          <div className="h-[500px]">
            <TradingChart symbol={symbol} height={500} />
          </div>

          {/* Tabs */}
          <div className="flex gap-2 glass-card p-1 rounded-lg w-fit">
            <button
              onClick={() => setActiveTab('positions')}
              className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
                activeTab === 'positions'
                  ? 'bg-primary-600 text-white'
                  : 'text-neutral-400 hover:text-neutral-100'
              }`}
            >
              Open Positions
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
                activeTab === 'history'
                  ? 'bg-primary-600 text-white'
                  : 'text-neutral-400 hover:text-neutral-100'
              }`}
            >
              Order History
            </button>
          </div>

          {/* Positions or History */}
          <div className="flex-1">
            {activeTab === 'positions' ? (
              <PositionsTable />
            ) : (
              <OrderHistory />
            )}
          </div>
        </div>

        {/* Right Sidebar - Order Book, Trades, Order Form */}
        <div className="col-span-3 flex flex-col gap-4 h-[calc(100vh-180px)]">
          {/* Order Book */}
          <div className="h-[350px]">
            <OrderBook symbol={symbol} />
          </div>

          {/* Recent Trades */}
          <div className="h-[250px]">
            <RecentTrades symbol={symbol} maxItems={12} />
          </div>

          {/* Order Form */}
          <div className="flex-1">
            <OrderForm symbol={symbol} />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TradingTerminalAdvanced;
