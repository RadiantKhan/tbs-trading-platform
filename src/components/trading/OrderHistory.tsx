import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { formatPrice, formatPercent, cn } from '../../lib/utils';
import { Input } from '../ui/Input';
import { staggerContainer, staggerItem } from '../../lib/animations';

interface Order {
  id: string;
  symbol: string;
  type: 'MARKET' | 'LIMIT' | 'STOP_LIMIT';
  side: 'BUY' | 'SELL';
  price: number;
  amount: number;
  filled: number;
  status: 'FILLED' | 'PARTIAL' | 'CANCELLED' | 'PENDING';
  timestamp: string;
  fee: number;
}

interface OrderHistoryProps {
  orders?: Order[];
  maxItems?: number;
}

export const OrderHistory: React.FC<OrderHistoryProps> = ({
  orders,
  maxItems = 50,
}) => {
  const [filter, setFilter] = useState<'ALL' | 'FILLED' | 'CANCELLED' | 'PENDING'>('ALL');
  const [search, setSearch] = useState('');

  // Mock data
  const mockOrders: Order[] = orders || Array.from({ length: 20 }, (_, i) => {
    const symbols = ['BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'SOLUSDT'];
    const types: Array<'MARKET' | 'LIMIT' | 'STOP_LIMIT'> = ['MARKET', 'LIMIT', 'STOP_LIMIT'];
    const sides: Array<'BUY' | 'SELL'> = ['BUY', 'SELL'];
    const statuses: Array<'FILLED' | 'PARTIAL' | 'CANCELLED' | 'PENDING'> = ['FILLED', 'PARTIAL', 'CANCELLED', 'PENDING'];

    const price = 50000 + Math.random() * 1000;
    const amount = Math.random() * 0.5 + 0.1;

    return {
      id: `order-${i}`,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      type: types[Math.floor(Math.random() * types.length)],
      side: sides[Math.floor(Math.random() * sides.length)],
      price,
      amount,
      filled: amount * (Math.random() * 0.5 + 0.5),
      status: statuses[Math.floor(Math.random() * statuses.length)],
      timestamp: new Date(Date.now() - i * 3600000).toLocaleString(),
      fee: price * amount * 0.001,
    };
  });

  const filteredOrders = mockOrders
    .filter(order => filter === 'ALL' || order.status === filter)
    .filter(order => order.symbol.toLowerCase().includes(search.toLowerCase()))
    .slice(0, maxItems);

  const statusColors = {
    FILLED: 'bg-success-600/20 text-success-500',
    PARTIAL: 'bg-warning-600/20 text-warning-500',
    CANCELLED: 'bg-neutral-600/20 text-neutral-400',
    PENDING: 'bg-primary-600/20 text-primary-500',
  };

  return (
    <div className="glass-card rounded-lg p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary-500" />
          <h3 className="text-lg font-semibold text-neutral-100">Order History</h3>
          <span className="text-sm text-neutral-400">
            {filteredOrders.length} order{filteredOrders.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-4">
        {/* Search */}
        <div className="flex-1">
          <Input
            type="text"
            placeholder="Search symbol..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Status Filter */}
        <div className="flex gap-1 glass-card p-1 rounded">
          {(['ALL', 'FILLED', 'CANCELLED', 'PENDING'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={cn(
                'px-3 py-1.5 text-xs rounded transition-colors',
                filter === status
                  ? 'bg-primary-600 text-white'
                  : 'text-neutral-400 hover:text-neutral-100'
              )}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
        <motion.table
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="w-full text-sm"
        >
          <thead className="sticky top-0 bg-neutral-900/95 backdrop-blur-sm">
            <tr className="border-b border-neutral-800">
              <th className="text-left py-3 px-2 text-neutral-400 font-medium">Time</th>
              <th className="text-left py-3 px-2 text-neutral-400 font-medium">Symbol</th>
              <th className="text-left py-3 px-2 text-neutral-400 font-medium">Type</th>
              <th className="text-left py-3 px-2 text-neutral-400 font-medium">Side</th>
              <th className="text-right py-3 px-2 text-neutral-400 font-medium">Price</th>
              <th className="text-right py-3 px-2 text-neutral-400 font-medium">Amount</th>
              <th className="text-right py-3 px-2 text-neutral-400 font-medium">Filled</th>
              <th className="text-right py-3 px-2 text-neutral-400 font-medium">Fee</th>
              <th className="text-center py-3 px-2 text-neutral-400 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <motion.tr
                key={order.id}
                variants={staggerItem}
                className="border-b border-neutral-800/50 hover:bg-white/5 transition-colors"
              >
                <td className="py-3 px-2 text-neutral-400 text-xs">
                  {order.timestamp}
                </td>
                <td className="py-3 px-2">
                  <span className="font-medium text-neutral-100">{order.symbol}</span>
                </td>
                <td className="py-3 px-2 text-neutral-300">
                  {order.type}
                </td>
                <td className="py-3 px-2">
                  <span className={cn(
                    'px-2 py-0.5 text-xs font-medium rounded',
                    order.side === 'BUY'
                      ? 'bg-success-600/20 text-success-500'
                      : 'bg-danger-600/20 text-danger-500'
                  )}>
                    {order.side}
                  </span>
                </td>
                <td className="py-3 px-2 text-right text-neutral-100 mono-numbers">
                  {formatPrice(order.price, 'USD', 2)}
                </td>
                <td className="py-3 px-2 text-right text-neutral-300 mono-numbers">
                  {order.amount.toFixed(4)}
                </td>
                <td className="py-3 px-2 text-right text-neutral-300 mono-numbers">
                  {order.filled.toFixed(4)}
                  <span className="text-xs text-neutral-500 ml-1">
                    ({formatPercent((order.filled / order.amount) * 100)})
                  </span>
                </td>
                <td className="py-3 px-2 text-right text-neutral-400 mono-numbers">
                  {formatPrice(order.fee, 'USD', 2)}
                </td>
                <td className="py-3 px-2 text-center">
                  <span className={cn(
                    'px-2 py-0.5 text-xs font-medium rounded',
                    statusColors[order.status]
                  )}>
                    {order.status}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </motion.table>
      </div>

      {/* Summary */}
      <div className="mt-4 pt-4 border-t border-neutral-800 grid grid-cols-4 gap-4 text-xs">
        <div>
          <div className="text-neutral-500 mb-1">Total Orders</div>
          <div className="text-neutral-100 font-medium mono-numbers">
            {mockOrders.length}
          </div>
        </div>
        <div>
          <div className="text-neutral-500 mb-1">Filled</div>
          <div className="text-success-500 font-medium mono-numbers">
            {mockOrders.filter(o => o.status === 'FILLED').length}
          </div>
        </div>
        <div>
          <div className="text-neutral-500 mb-1">Cancelled</div>
          <div className="text-neutral-400 font-medium mono-numbers">
            {mockOrders.filter(o => o.status === 'CANCELLED').length}
          </div>
        </div>
        <div>
          <div className="text-neutral-500 mb-1">Total Fees</div>
          <div className="text-neutral-100 font-medium mono-numbers">
            {formatPrice(mockOrders.reduce((sum, o) => sum + o.fee, 0), 'USD', 2)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderHistory;
