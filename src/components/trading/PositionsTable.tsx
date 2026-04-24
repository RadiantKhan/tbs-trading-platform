import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { formatPrice, formatPercent, cn } from '../../lib/utils';
import { staggerContainer, staggerItem } from '../../lib/animations';

interface Position {
  id: string;
  symbol: string;
  side: 'LONG' | 'SHORT';
  entryPrice: number;
  currentPrice: number;
  amount: number;
  leverage: number;
  pnl: number;
  pnlPercent: number;
  liquidationPrice: number;
  margin: number;
  openTime: string;
}

interface PositionsTableProps {
  positions?: Position[];
  onClose?: (id: string) => void;
}

export const PositionsTable: React.FC<PositionsTableProps> = ({
  positions,
  onClose,
}) => {
  const [selectedPosition, setSelectedPosition] = useState<string | null>(null);

  // Mock data
  const mockPositions: Position[] = positions || [
    {
      id: '1',
      symbol: 'BTCUSDT',
      side: 'LONG',
      entryPrice: 50000,
      currentPrice: 50500,
      amount: 0.5,
      leverage: 10,
      pnl: 250,
      pnlPercent: 5.0,
      liquidationPrice: 45000,
      margin: 2500,
      openTime: '2h ago',
    },
    {
      id: '2',
      symbol: 'ETHUSDT',
      side: 'SHORT',
      entryPrice: 3000,
      currentPrice: 2950,
      amount: 5,
      leverage: 5,
      pnl: 250,
      pnlPercent: 3.33,
      liquidationPrice: 3300,
      margin: 3000,
      openTime: '5h ago',
    },
    {
      id: '3',
      symbol: 'BNBUSDT',
      side: 'LONG',
      entryPrice: 350,
      currentPrice: 345,
      amount: 10,
      leverage: 3,
      pnl: -50,
      pnlPercent: -1.43,
      liquidationPrice: 320,
      margin: 1167,
      openTime: '1d ago',
    },
  ];

  const totalPnL = mockPositions.reduce((sum, p) => sum + p.pnl, 0);
  const totalMargin = mockPositions.reduce((sum, p) => sum + p.margin, 0);

  return (
    <div className="glass-card rounded-lg p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-neutral-100">Open Positions</h3>
          <div className="flex items-center gap-4 mt-1 text-sm">
            <span className="text-neutral-400">
              {mockPositions.length} position{mockPositions.length !== 1 ? 's' : ''}
            </span>
            <span className={cn(
              'font-medium mono-numbers',
              totalPnL >= 0 ? 'text-success-500' : 'text-danger-500'
            )}>
              Total P&L: {formatPrice(totalPnL)}
            </span>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <motion.table
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="w-full text-sm"
        >
          <thead>
            <tr className="border-b border-neutral-800">
              <th className="text-left py-3 px-2 text-neutral-400 font-medium">Symbol</th>
              <th className="text-left py-3 px-2 text-neutral-400 font-medium">Side</th>
              <th className="text-right py-3 px-2 text-neutral-400 font-medium">Entry</th>
              <th className="text-right py-3 px-2 text-neutral-400 font-medium">Current</th>
              <th className="text-right py-3 px-2 text-neutral-400 font-medium">Amount</th>
              <th className="text-right py-3 px-2 text-neutral-400 font-medium">Leverage</th>
              <th className="text-right py-3 px-2 text-neutral-400 font-medium">P&L</th>
              <th className="text-right py-3 px-2 text-neutral-400 font-medium">Liq. Price</th>
              <th className="text-center py-3 px-2 text-neutral-400 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {mockPositions.map((position) => (
                <motion.tr
                  key={position.id}
                  variants={staggerItem}
                  exit={{ opacity: 0, x: -20 }}
                  className={cn(
                    'border-b border-neutral-800/50 hover:bg-white/5 transition-colors',
                    selectedPosition === position.id && 'bg-primary-500/10'
                  )}
                  onClick={() => setSelectedPosition(position.id)}
                >
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-neutral-100">{position.symbol}</span>
                      <span className="text-xs text-neutral-500">{position.openTime}</span>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <span className={cn(
                      'px-2 py-0.5 text-xs font-medium rounded',
                      position.side === 'LONG'
                        ? 'bg-success-600/20 text-success-500'
                        : 'bg-danger-600/20 text-danger-500'
                    )}>
                      {position.side}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-right text-neutral-300 mono-numbers">
                    {formatPrice(position.entryPrice, 'USD', 2)}
                  </td>
                  <td className="py-3 px-2 text-right text-neutral-100 font-medium mono-numbers">
                    {formatPrice(position.currentPrice, 'USD', 2)}
                  </td>
                  <td className="py-3 px-2 text-right text-neutral-300 mono-numbers">
                    {position.amount}
                  </td>
                  <td className="py-3 px-2 text-right text-primary-500 font-medium mono-numbers">
                    {position.leverage}x
                  </td>
                  <td className="py-3 px-2 text-right">
                    <div className={cn(
                      'font-medium mono-numbers',
                      position.pnl >= 0 ? 'text-success-500' : 'text-danger-500'
                    )}>
                      {formatPrice(position.pnl)}
                    </div>
                    <div className={cn(
                      'text-xs mono-numbers',
                      position.pnl >= 0 ? 'text-success-500/70' : 'text-danger-500/70'
                    )}>
                      {formatPercent(position.pnlPercent)}
                    </div>
                  </td>
                  <td className="py-3 px-2 text-right text-danger-500 mono-numbers">
                    {formatPrice(position.liquidationPrice, 'USD', 0)}
                  </td>
                  <td className="py-3 px-2 text-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onClose?.(position.id);
                      }}
                      className="p-1.5 rounded hover:bg-danger-500/20 text-danger-500 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </motion.table>
      </div>

      {/* Summary */}
      <div className="mt-4 pt-4 border-t border-neutral-800 grid grid-cols-3 gap-4">
        <div className="glass-card p-3 rounded">
          <div className="text-xs text-neutral-400 mb-1">Total Margin</div>
          <div className="text-base font-bold text-neutral-100 mono-numbers">
            {formatPrice(totalMargin)}
          </div>
        </div>
        <div className="glass-card p-3 rounded">
          <div className="text-xs text-neutral-400 mb-1">Total P&L</div>
          <div className={cn(
            'text-base font-bold mono-numbers',
            totalPnL >= 0 ? 'text-success-500' : 'text-danger-500'
          )}>
            {formatPrice(totalPnL)}
          </div>
        </div>
        <div className="glass-card p-3 rounded">
          <div className="text-xs text-neutral-400 mb-1">ROI</div>
          <div className={cn(
            'text-base font-bold mono-numbers',
            totalPnL >= 0 ? 'text-success-500' : 'text-danger-500'
          )}>
            {formatPercent((totalPnL / totalMargin) * 100)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PositionsTable;
