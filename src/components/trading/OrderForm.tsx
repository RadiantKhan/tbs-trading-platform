import React, { useState } from 'react';
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { cn, formatPrice } from '../../lib/utils';

interface OrderFormProps {
  symbol?: string;
  lastPrice?: number;
  balance?: number;
  onSubmit?: (order: OrderData) => void;
}

interface OrderData {
  side: 'BUY' | 'SELL';
  type: 'MARKET' | 'LIMIT' | 'STOP_LIMIT' | 'TRAILING_STOP';
  price?: number;
  amount: number;
  total: number;
  stopPrice?: number;
  trailingPercent?: number;
}

export const OrderForm: React.FC<OrderFormProps> = ({
  symbol = 'BTC/USDT',
  lastPrice = 50234.50,
  balance = 10000,
  onSubmit,
}) => {
  const [side, setSide] = useState<'BUY' | 'SELL'>('BUY');
  const [orderType, setOrderType] = useState<'MARKET' | 'LIMIT' | 'STOP_LIMIT' | 'TRAILING_STOP'>('LIMIT');
  const [price, setPrice] = useState<string>(lastPrice.toString());
  const [amount, setAmount] = useState<string>('');
  const [stopPrice, setStopPrice] = useState<string>('');
  const [trailingPercent, setTrailingPercent] = useState<string>('1');

  const orderTypes = [
    { value: 'MARKET', label: 'Market' },
    { value: 'LIMIT', label: 'Limit' },
    { value: 'STOP_LIMIT', label: 'Stop Limit' },
    { value: 'TRAILING_STOP', label: 'Trailing Stop' },
  ];

  const calculateTotal = () => {
    const priceNum = parseFloat(price) || 0;
    const amountNum = parseFloat(amount) || 0;
    return priceNum * amountNum;
  };

  const calculateMaxAmount = () => {
    const priceNum = parseFloat(price) || lastPrice;
    return side === 'BUY' ? balance / priceNum : balance;
  };

  const handlePercentageClick = (percent: number) => {
    const maxAmount = calculateMaxAmount();
    setAmount((maxAmount * (percent / 100)).toFixed(6));
  };

  const handleSubmit = () => {
    const orderData: OrderData = {
      side,
      type: orderType,
      amount: parseFloat(amount),
      total: calculateTotal(),
      ...(orderType !== 'MARKET' && { price: parseFloat(price) }),
      ...(orderType === 'STOP_LIMIT' && { stopPrice: parseFloat(stopPrice) }),
      ...(orderType === 'TRAILING_STOP' && { trailingPercent: parseFloat(trailingPercent) }),
    };

    onSubmit?.(orderData);
  };

  const total = calculateTotal();
  const isValid = parseFloat(amount) > 0 && (orderType === 'MARKET' || parseFloat(price) > 0);

  return (
    <div className="h-full flex flex-col glass-card rounded-lg p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-neutral-100">Place Order</h3>
        <span className="text-sm text-neutral-400">{symbol}</span>
      </div>

      {/* Side Toggle */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        <button
          onClick={() => setSide('BUY')}
          className={cn(
            'py-2 rounded-lg font-medium transition-all',
            side === 'BUY'
              ? 'bg-success-600 text-white shadow-glow-success'
              : 'glass-card text-neutral-400 hover:text-neutral-100'
          )}
        >
          <div className="flex items-center justify-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Buy
          </div>
        </button>
        <button
          onClick={() => setSide('SELL')}
          className={cn(
            'py-2 rounded-lg font-medium transition-all',
            side === 'SELL'
              ? 'bg-danger-600 text-white shadow-glow-danger'
              : 'glass-card text-neutral-400 hover:text-neutral-100'
          )}
        >
          <div className="flex items-center justify-center gap-2">
            <TrendingDown className="w-4 h-4" />
            Sell
          </div>
        </button>
      </div>

      {/* Order Type Selector */}
      <div className="mb-4">
        <label className="text-xs text-neutral-400 mb-2 block">Order Type</label>
        <div className="grid grid-cols-2 gap-2">
          {orderTypes.map((type) => (
            <button
              key={type.value}
              onClick={() => setOrderType(type.value as any)}
              className={cn(
                'py-2 px-3 text-xs rounded-lg transition-colors',
                orderType === type.value
                  ? 'bg-primary-600 text-white'
                  : 'glass-card text-neutral-400 hover:text-neutral-100'
              )}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Input (not for Market orders) */}
      {orderType !== 'MARKET' && (
        <div className="mb-4">
          <Input
            label="Price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0.00"
            helperText={`Last: ${formatPrice(lastPrice, 'USD', 2)}`}
          />
        </div>
      )}

      {/* Stop Price (for Stop Limit) */}
      {orderType === 'STOP_LIMIT' && (
        <div className="mb-4">
          <Input
            label="Stop Price"
            type="number"
            value={stopPrice}
            onChange={(e) => setStopPrice(e.target.value)}
            placeholder="0.00"
            helperText="Order triggers when price reaches this level"
          />
        </div>
      )}

      {/* Trailing Percent (for Trailing Stop) */}
      {orderType === 'TRAILING_STOP' && (
        <div className="mb-4">
          <Input
            label="Trailing Percent"
            type="number"
            value={trailingPercent}
            onChange={(e) => setTrailingPercent(e.target.value)}
            placeholder="1.0"
            helperText="Stop follows price at this percentage distance"
          />
        </div>
      )}

      {/* Amount Input */}
      <div className="mb-3">
        <Input
          label="Amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
        />
      </div>

      {/* Percentage Buttons */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        {[25, 50, 75, 100].map((percent) => (
          <button
            key={percent}
            onClick={() => handlePercentageClick(percent)}
            className="py-1.5 text-xs glass-card rounded hover:bg-white/5 text-neutral-400 hover:text-neutral-100 transition-colors"
          >
            {percent}%
          </button>
        ))}
      </div>

      {/* Total */}
      <div className="mb-4 glass-card p-3 rounded-lg">
        <div className="flex items-center justify-between text-sm">
          <span className="text-neutral-400">Total</span>
          <span className="text-neutral-100 font-medium mono-numbers">
            {formatPrice(total, 'USD', 2)}
          </span>
        </div>
      </div>

      {/* Balance */}
      <div className="mb-4 text-xs">
        <div className="flex items-center justify-between text-neutral-400">
          <span>Available Balance</span>
          <span className="mono-numbers">{formatPrice(balance, 'USD', 2)}</span>
        </div>
      </div>

      {/* Submit Button */}
      <Button
        variant={side === 'BUY' ? 'success' : 'danger'}
        size="lg"
        onClick={handleSubmit}
        disabled={!isValid}
        className="w-full"
      >
        {side === 'BUY' ? 'Buy' : 'Sell'} {symbol.split('/')[0]}
      </Button>

      {/* Warning for Market Orders */}
      {orderType === 'MARKET' && (
        <div className="mt-3 flex items-start gap-2 text-xs text-warning-500 glass-card p-2 rounded">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span>Market orders execute immediately at the best available price</span>
        </div>
      )}

      {/* Order Summary */}
      <div className="mt-4 pt-4 border-t border-neutral-800 space-y-2 text-xs">
        <div className="flex justify-between text-neutral-400">
          <span>Est. Fee (0.1%)</span>
          <span className="mono-numbers">{formatPrice(total * 0.001, 'USD', 2)}</span>
        </div>
        <div className="flex justify-between text-neutral-100 font-medium">
          <span>Total Cost</span>
          <span className="mono-numbers">{formatPrice(total * 1.001, 'USD', 2)}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderForm;
