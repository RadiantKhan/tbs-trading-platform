/**
 * Depth of Market (DOM) Component
 * Professional order book visualization with click-to-trade
 */
import React, { useState, useEffect, useCallback } from 'react';
import './DOM.css';

interface OrderBookLevel {
  price: number;
  size: number;
  total: number;
}

interface DOMProps {
  symbol: string;
  bids: OrderBookLevel[];
  asks: OrderBookLevel[];
  lastPrice: number;
  onPriceClick?: (price: number, side: 'buy' | 'sell') => void;
  precision?: number;
}

export const DOM: React.FC<DOMProps> = ({
  symbol,
  bids,
  asks,
  lastPrice,
  onPriceClick,
  precision = 2,
}) => {
  const [hoveredPrice, setHoveredPrice] = useState<number | null>(null);
  const [maxTotal, setMaxTotal] = useState<number>(0);

  useEffect(() => {
    const allTotals = [...bids, ...asks].map(level => level.total);
    setMaxTotal(Math.max(...allTotals, 1));
  }, [bids, asks]);

  const handlePriceClick = useCallback((price: number, side: 'buy' | 'sell') => {
    if (onPriceClick) {
      onPriceClick(price, side);
    }
  }, [onPriceClick]);

  const formatNumber = (num: number, decimals: number = precision) => {
    return num.toFixed(decimals);
  };

  const getBarWidth = (total: number) => {
    return (total / maxTotal) * 100;
  };

  const spread = asks.length > 0 && bids.length > 0
    ? asks[0].price - bids[0].price
    : 0;
  const spreadPercent = lastPrice > 0
    ? (spread / lastPrice) * 100
    : 0;

  return (
    <div className="dom-container">
      <div className="dom-header">
        <div className="dom-title">
          <span className="dom-symbol">{symbol}</span>
          <span className="dom-type">Order Book</span>
        </div>
        <div className="dom-spread">
          <span className="spread-label">Spread:</span>
          <span className="spread-value">{formatNumber(spread)}</span>
          <span className="spread-percent">({spreadPercent.toFixed(3)}%)</span>
        </div>
      </div>

      <div className="dom-columns">
        <div className="dom-column-header">
          <span>Price</span>
          <span>Size</span>
          <span>Total</span>
        </div>
      </div>

      <div className="dom-book">
        {/* Asks (Sell orders) */}
        <div className="dom-asks">
          {[...asks].reverse().map((level, index) => (
            <div
              key={`ask-${index}`}
              className={`dom-level dom-ask ${hoveredPrice === level.price ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredPrice(level.price)}
              onMouseLeave={() => setHoveredPrice(null)}
              onClick={() => handlePriceClick(level.price, 'buy')}
            >
              <div
                className="dom-bar dom-bar-ask"
                style={{ width: `${getBarWidth(level.total)}%` }}
              />
              <span className="dom-price dom-price-ask">
                {formatNumber(level.price)}
              </span>
              <span className="dom-size">{formatNumber(level.size, 4)}</span>
              <span className="dom-total">{formatNumber(level.total, 4)}</span>
            </div>
          ))}
        </div>

        {/* Last Price */}
        <div className="dom-last-price">
          <div className="last-price-value">
            {formatNumber(lastPrice)}
          </div>
          <div className="last-price-label">Last Price</div>
        </div>

        {/* Bids (Buy orders) */}
        <div className="dom-bids">
          {bids.map((level, index) => (
            <div
              key={`bid-${index}`}
              className={`dom-level dom-bid ${hoveredPrice === level.price ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredPrice(level.price)}
              onMouseLeave={() => setHoveredPrice(null)}
              onClick={() => handlePriceClick(level.price, 'sell')}
            >
              <div
                className="dom-bar dom-bar-bid"
                style={{ width: `${getBarWidth(level.total)}%` }}
              />
              <span className="dom-price dom-price-bid">
                {formatNumber(level.price)}
              </span>
              <span className="dom-size">{formatNumber(level.size, 4)}</span>
              <span className="dom-total">{formatNumber(level.total, 4)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="dom-footer">
        <div className="dom-stats">
          <div className="stat">
            <span className="stat-label">Bid Volume:</span>
            <span className="stat-value bid-color">
              {formatNumber(bids.reduce((sum, b) => sum + b.size, 0), 2)}
            </span>
          </div>
          <div className="stat">
            <span className="stat-label">Ask Volume:</span>
            <span className="stat-value ask-color">
              {formatNumber(asks.reduce((sum, a) => sum + a.size, 0), 2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DOM;
