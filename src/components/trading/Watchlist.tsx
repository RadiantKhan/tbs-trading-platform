import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Plus, TrendingUp, TrendingDown } from 'lucide-react';
import { formatPrice, formatPercent, formatCompact, cn } from '../../lib/utils';
import { Input } from '../ui/Input';
import { staggerContainer, staggerItem } from '../../lib/animations';

interface WatchlistItem {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  changePercent24h: number;
  volume24h: number;
  high24h: number;
  low24h: number;
  isFavorite: boolean;
}

interface WatchlistProps {
  items?: WatchlistItem[];
  onSelect?: (symbol: string) => void;
  onToggleFavorite?: (symbol: string) => void;
}

export const Watchlist: React.FC<WatchlistProps> = ({
  items,
  onSelect,
  onToggleFavorite,
}) => {
  const [search, setSearch] = useState('');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Mock data
  const mockItems: WatchlistItem[] = items || [
    {
      symbol: 'BTCUSDT',
      name: 'Bitcoin',
      price: 50234.50,
      change24h: 1234.50,
      changePercent24h: 2.52,
      volume24h: 28500000000,
      high24h: 50500,
      low24h: 48900,
      isFavorite: true,
    },
    {
      symbol: 'ETHUSDT',
      name: 'Ethereum',
      price: 3045.20,
      change24h: -45.80,
      changePercent24h: -1.48,
      volume24h: 15200000000,
      high24h: 3100,
      low24h: 3020,
      isFavorite: true,
    },
    {
      symbol: 'BNBUSDT',
      name: 'BNB',
      price: 352.80,
      change24h: 8.40,
      changePercent24h: 2.44,
      volume24h: 1200000000,
      high24h: 355,
      low24h: 345,
      isFavorite: false,
    },
    {
      symbol: 'SOLUSDT',
      name: 'Solana',
      price: 98.45,
      change24h: -2.15,
      changePercent24h: -2.14,
      volume24h: 850000000,
      high24h: 102,
      low24h: 97,
      isFavorite: true,
    },
    {
      symbol: 'ADAUSDT',
      name: 'Cardano',
      price: 0.4523,
      change24h: 0.0123,
      changePercent24h: 2.79,
      volume24h: 420000000,
      high24h: 0.46,
      low24h: 0.44,
      isFavorite: false,
    },
    {
      symbol: 'XRPUSDT',
      name: 'Ripple',
      price: 0.5234,
      change24h: -0.0156,
      changePercent24h: -2.89,
      volume24h: 680000000,
      high24h: 0.54,
      low24h: 0.52,
      isFavorite: false,
    },
  ];

  const filteredItems = mockItems
    .filter(item => {
      const matchesSearch = item.symbol.toLowerCase().includes(search.toLowerCase()) ||
                           item.name.toLowerCase().includes(search.toLowerCase());
      const matchesFavorite = !showFavoritesOnly || item.isFavorite;
      return matchesSearch && matchesFavorite;
    });

  return (
    <div className="h-full flex flex-col glass-card rounded-lg p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-neutral-100">Watchlist</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
            className={cn(
              'p-2 rounded transition-colors',
              showFavoritesOnly
                ? 'bg-warning-600/20 text-warning-500'
                : 'text-neutral-400 hover:text-neutral-100'
            )}
          >
            <Star className={cn('w-4 h-4', showFavoritesOnly && 'fill-current')} />
          </button>
          <button className="p-2 text-neutral-400 hover:text-neutral-100 transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="mb-3">
        <Input
          type="text"
          placeholder="Search markets..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto space-y-1">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence>
            {filteredItems.map((item) => {
              const isPositive = item.change24h >= 0;

              return (
                <motion.div
                  key={item.symbol}
                  variants={staggerItem}
                  exit={{ opacity: 0, x: -20 }}
                  onClick={() => onSelect?.(item.symbol)}
                  className="glass-card p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite?.(item.symbol);
                        }}
                        className="text-neutral-500 hover:text-warning-500 transition-colors"
                      >
                        <Star className={cn(
                          'w-3.5 h-3.5',
                          item.isFavorite && 'fill-warning-500 text-warning-500'
                        )} />
                      </button>
                      <div>
                        <div className="text-sm font-semibold text-neutral-100">
                          {item.symbol}
                        </div>
                        <div className="text-xs text-neutral-500">
                          {item.name}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-neutral-100 mono-numbers">
                        {formatPrice(item.price, 'USD', item.price < 1 ? 4 : 2)}
                      </div>
                      <div className={cn(
                        'flex items-center justify-end gap-1 text-xs font-medium',
                        isPositive ? 'text-success-500' : 'text-danger-500'
                      )}>
                        {isPositive ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        {formatPercent(item.changePercent24h)}
                      </div>
                    </div>
                  </div>

                  {/* Mini Chart Placeholder / Volume */}
                  <div className="flex items-center justify-between text-xs text-neutral-500">
                    <span>Vol: {formatCompact(item.volume24h)}</span>
                    <span className="mono-numbers">
                      H: {formatPrice(item.high24h, 'USD', 0)} /
                      L: {formatPrice(item.low24h, 'USD', 0)}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Summary */}
      <div className="mt-3 pt-3 border-t border-neutral-800 grid grid-cols-2 gap-3 text-xs">
        <div>
          <div className="text-neutral-500 mb-1">Gainers</div>
          <div className="text-success-500 font-medium mono-numbers">
            {mockItems.filter(i => i.change24h > 0).length}
          </div>
        </div>
        <div>
          <div className="text-neutral-500 mb-1">Losers</div>
          <div className="text-danger-500 font-medium mono-numbers">
            {mockItems.filter(i => i.change24h < 0).length}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Watchlist;
