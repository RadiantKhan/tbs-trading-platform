import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Plus, Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/Dialog';
import { formatPrice, cn } from '../../lib/utils';
import { staggerContainer, staggerItem } from '../../lib/animations';
import { useNotifications } from '../ui/NotificationProvider';

interface PriceAlert {
  id: string;
  symbol: string;
  targetPrice: number;
  condition: 'ABOVE' | 'BELOW';
  currentPrice: number;
  isActive: boolean;
  createdAt: string;
}

interface PriceAlertsProps {
  alerts?: PriceAlert[];
  onAdd?: (alert: Omit<PriceAlert, 'id' | 'createdAt'>) => void;
  onRemove?: (id: string) => void;
  onToggle?: (id: string) => void;
}

export const PriceAlerts: React.FC<PriceAlertsProps> = ({
  alerts,
  onAdd,
  onRemove,
  onToggle,
}) => {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newAlert, setNewAlert] = useState({
    symbol: 'BTCUSDT',
    targetPrice: '',
    condition: 'ABOVE' as 'ABOVE' | 'BELOW',
  });

  const { success } = useNotifications();

  // Mock data
  const mockAlerts: PriceAlert[] = alerts || [
    {
      id: '1',
      symbol: 'BTCUSDT',
      targetPrice: 52000,
      condition: 'ABOVE',
      currentPrice: 50234.50,
      isActive: true,
      createdAt: '2h ago',
    },
    {
      id: '2',
      symbol: 'ETHUSDT',
      targetPrice: 2900,
      condition: 'BELOW',
      currentPrice: 3045.20,
      isActive: true,
      createdAt: '5h ago',
    },
    {
      id: '3',
      symbol: 'BTCUSDT',
      targetPrice: 48000,
      condition: 'BELOW',
      currentPrice: 50234.50,
      isActive: false,
      createdAt: '1d ago',
    },
  ];

  const handleAddAlert = () => {
    if (!newAlert.targetPrice) return;

    const alert = {
      symbol: newAlert.symbol,
      targetPrice: parseFloat(newAlert.targetPrice),
      condition: newAlert.condition,
      currentPrice: 50234.50, // Mock current price
      isActive: true,
    };

    onAdd?.(alert);
    success('Alert created', `Price alert for ${alert.symbol} at ${formatPrice(alert.targetPrice)}`);
    setIsAddDialogOpen(false);
    setNewAlert({ symbol: 'BTCUSDT', targetPrice: '', condition: 'ABOVE' });
  };

  const getProgress = (alert: PriceAlert) => {
    if (alert.condition === 'ABOVE') {
      return Math.min((alert.currentPrice / alert.targetPrice) * 100, 100);
    } else {
      return Math.min(((alert.targetPrice / alert.currentPrice) * 100), 100);
    }
  };

  return (
    <div className="glass-card rounded-lg p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-primary-500" />
          <h3 className="text-lg font-semibold text-neutral-100">Price Alerts</h3>
          <span className="text-sm text-neutral-400">
            {mockAlerts.filter(a => a.isActive).length} active
          </span>
        </div>
        <Button
          variant="glass"
          size="sm"
          onClick={() => setIsAddDialogOpen(true)}
        >
          <Plus className="w-4 h-4 mr-1" />
          Add Alert
        </Button>
      </div>

      {/* Alerts List */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="space-y-3"
      >
        <AnimatePresence>
          {mockAlerts.map((alert) => {
            const progress = getProgress(alert);
            const isTriggered = alert.condition === 'ABOVE'
              ? alert.currentPrice >= alert.targetPrice
              : alert.currentPrice <= alert.targetPrice;

            return (
              <motion.div
                key={alert.id}
                variants={staggerItem}
                exit={{ opacity: 0, x: -20 }}
                className={cn(
                  'glass-card p-4 rounded-lg transition-all',
                  !alert.isActive && 'opacity-50',
                  isTriggered && 'ring-2 ring-warning-500'
                )}
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className={cn(
                      'p-1.5 rounded',
                      alert.condition === 'ABOVE'
                        ? 'bg-success-600/20 text-success-500'
                        : 'bg-danger-600/20 text-danger-500'
                    )}>
                      {alert.condition === 'ABOVE' ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-neutral-100">
                        {alert.symbol}
                      </div>
                      <div className="text-xs text-neutral-500">
                        {alert.createdAt}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onToggle?.(alert.id)}
                      className={cn(
                        'w-10 h-5 rounded-full transition-colors relative',
                        alert.isActive ? 'bg-primary-600' : 'bg-neutral-700'
                      )}
                    >
                      <div className={cn(
                        'absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform',
                        alert.isActive ? 'left-5' : 'left-0.5'
                      )} />
                    </button>
                    <button
                      onClick={() => onRemove?.(alert.id)}
                      className="p-1 text-neutral-400 hover:text-danger-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Prices */}
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <div className="text-xs text-neutral-500 mb-1">Current Price</div>
                    <div className="text-sm font-medium text-neutral-100 mono-numbers">
                      {formatPrice(alert.currentPrice, 'USD', 2)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-neutral-500 mb-1">Target Price</div>
                    <div className="text-sm font-medium text-primary-500 mono-numbers">
                      {formatPrice(alert.targetPrice, 'USD', 2)}
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="relative h-2 bg-neutral-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className={cn(
                      'absolute h-full rounded-full',
                      alert.condition === 'ABOVE' ? 'bg-success-500' : 'bg-danger-500'
                    )}
                  />
                </div>
                <div className="text-xs text-neutral-500 mt-1 text-right">
                  {progress.toFixed(1)}% to target
                </div>

                {isTriggered && (
                  <div className="mt-2 text-xs text-warning-500 font-medium">
                    ⚠️ Alert triggered!
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Add Alert Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Price Alert</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <Input
              label="Symbol"
              value={newAlert.symbol}
              onChange={(e) => setNewAlert({ ...newAlert, symbol: e.target.value })}
              placeholder="BTCUSDT"
            />
            <Input
              label="Target Price"
              type="number"
              value={newAlert.targetPrice}
              onChange={(e) => setNewAlert({ ...newAlert, targetPrice: e.target.value })}
              placeholder="0.00"
            />
            <div>
              <label className="text-sm text-neutral-400 mb-2 block">Condition</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setNewAlert({ ...newAlert, condition: 'ABOVE' })}
                  className={cn(
                    'py-3 rounded-lg font-medium transition-all',
                    newAlert.condition === 'ABOVE'
                      ? 'bg-success-600 text-white'
                      : 'glass-card text-neutral-400 hover:text-neutral-100'
                  )}
                >
                  <TrendingUp className="w-4 h-4 mx-auto mb-1" />
                  Above
                </button>
                <button
                  onClick={() => setNewAlert({ ...newAlert, condition: 'BELOW' })}
                  className={cn(
                    'py-3 rounded-lg font-medium transition-all',
                    newAlert.condition === 'BELOW'
                      ? 'bg-danger-600 text-white'
                      : 'glass-card text-neutral-400 hover:text-neutral-100'
                  )}
                >
                  <TrendingDown className="w-4 h-4 mx-auto mb-1" />
                  Below
                </button>
              </div>
            </div>
            <Button
              variant="default"
              size="lg"
              onClick={handleAddAlert}
              className="w-full"
            >
              Create Alert
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PriceAlerts;
