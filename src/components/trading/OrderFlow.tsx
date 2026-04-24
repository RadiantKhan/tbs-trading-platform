/**
 * Order Flow Analysis Component
 * Real-time order flow and market microstructure analysis
 */
import React, { useState, useEffect } from 'react';
import './OrderFlow.css';

interface Trade {
  id: string;
  timestamp: number;
  price: number;
  size: number;
  side: 'buy' | 'sell';
}

interface OrderFlowMetrics {
  buyVolume: number;
  sellVolume: number;
  buyCount: number;
  sellCount: number;
  avgBuySize: number;
  avgSellSize: number;
  delta: number;
  cvd: number; // Cumulative Volume Delta
}

interface OrderFlowProps {
  trades: Trade[];
  timeWindow?: number; // seconds
  onMetricsUpdate?: (metrics: OrderFlowMetrics) => void;
}

export const OrderFlow: React.FC<OrderFlowProps> = ({
  trades,
  timeWindow = 300, // 5 minutes default
  onMetricsUpdate,
}) => {
  const [metrics, setMetrics] = useState<OrderFlowMetrics>({
    buyVolume: 0,
    sellVolume: 0,
    buyCount: 0,
    sellCount: 0,
    avgBuySize: 0,
    avgSellSize: 0,
    delta: 0,
    cvd: 0,
  });

  const [volumeProfile, setVolumeProfile] = useState<Array<{
    price: number;
    buyVolume: number;
    sellVolume: number;
  }>>([]);

  useEffect(() => {
    calculateMetrics();
  }, [trades, timeWindow]);

  const calculateMetrics = () => {
    const now = Date.now();
    const cutoff = now - timeWindow * 1000;
    const recentTrades = trades.filter(t => t.timestamp >= cutoff);

    const buyTrades = recentTrades.filter(t => t.side === 'buy');
    const sellTrades = recentTrades.filter(t => t.side === 'sell');

    const buyVolume = buyTrades.reduce((sum, t) => sum + t.size, 0);
    const sellVolume = sellTrades.reduce((sum, t) => sum + t.size, 0);

    const newMetrics: OrderFlowMetrics = {
      buyVolume,
      sellVolume,
      buyCount: buyTrades.length,
      sellCount: sellTrades.length,
      avgBuySize: buyTrades.length > 0 ? buyVolume / buyTrades.length : 0,
      avgSellSize: sellTrades.length > 0 ? sellVolume / sellTrades.length : 0,
      delta: buyVolume - sellVolume,
      cvd: trades.reduce((sum, t) => sum + (t.side === 'buy' ? t.size : -t.size), 0),
    };

    setMetrics(newMetrics);

    if (onMetricsUpdate) {
      onMetricsUpdate(newMetrics);
    }

    // Calculate volume profile
    calculateVolumeProfile(recentTrades);
  };

  const calculateVolumeProfile = (recentTrades: Trade[]) => {
    if (recentTrades.length === 0) return;

    const prices = recentTrades.map(t => t.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const priceRange = maxPrice - minPrice;
    const bucketSize = priceRange / 20; // 20 price levels

    const profile: Map<number, { buyVolume: number; sellVolume: number }> = new Map();

    recentTrades.forEach(trade => {
      const bucket = Math.floor((trade.price - minPrice) / bucketSize) * bucketSize + minPrice;
      const existing = profile.get(bucket) || { buyVolume: 0, sellVolume: 0 };

      if (trade.side === 'buy') {
        existing.buyVolume += trade.size;
      } else {
        existing.sellVolume += trade.size;
      }

      profile.set(bucket, existing);
    });

    const profileArray = Array.from(profile.entries())
      .map(([price, volumes]) => ({
        price,
        buyVolume: volumes.buyVolume,
        sellVolume: volumes.sellVolume,
      }))
      .sort((a, b) => b.price - a.price);

    setVolumeProfile(profileArray);
  };

  const formatNumber = (num: number, decimals: number = 2) => {
    return num.toFixed(decimals);
  };

  const formatVolume = (vol: number) => {
    if (vol >= 1000000) return `${(vol / 1000000).toFixed(2)}M`;
    if (vol >= 1000) return `${(vol / 1000).toFixed(2)}K`;
    return vol.toFixed(2);
  };

  const maxVolume = Math.max(
    ...volumeProfile.map(p => p.buyVolume + p.sellVolume),
    1
  );

  const deltaPercent = metrics.buyVolume + metrics.sellVolume > 0
    ? (metrics.delta / (metrics.buyVolume + metrics.sellVolume)) * 100
    : 0;

  return (
    <div className="orderflow-container">
      <div className="orderflow-header">
        <h3>Order Flow Analysis</h3>
        <div className="orderflow-timewindow">
          Last {timeWindow / 60} min
        </div>
      </div>

      <div className="orderflow-metrics">
        <div className="orderflow-metric">
          <div className="metric-label">Buy Volume</div>
          <div className="metric-value buy-color">
            {formatVolume(metrics.buyVolume)}
          </div>
          <div className="metric-sub">{metrics.buyCount} trades</div>
        </div>

        <div className="orderflow-metric">
          <div className="metric-label">Sell Volume</div>
          <div className="metric-value sell-color">
            {formatVolume(metrics.sellVolume)}
          </div>
          <div className="metric-sub">{metrics.sellCount} trades</div>
        </div>

        <div className="orderflow-metric">
          <div className="metric-label">Delta</div>
          <div className={`metric-value ${metrics.delta >= 0 ? 'buy-color' : 'sell-color'}`}>
            {metrics.delta >= 0 ? '+' : ''}{formatVolume(metrics.delta)}
          </div>
          <div className="metric-sub">{deltaPercent.toFixed(1)}%</div>
        </div>

        <div className="orderflow-metric">
          <div className="metric-label">CVD</div>
          <div className={`metric-value ${metrics.cvd >= 0 ? 'buy-color' : 'sell-color'}`}>
            {metrics.cvd >= 0 ? '+' : ''}{formatVolume(metrics.cvd)}
          </div>
          <div className="metric-sub">Cumulative</div>
        </div>
      </div>

      <div className="orderflow-profile">
        <div className="profile-header">
          <span>Volume Profile</span>
        </div>
        <div className="profile-chart">
          {volumeProfile.map((level, index) => {
            const totalVolume = level.buyVolume + level.sellVolume;

            return (
              <div key={index} className="profile-level">
                <div className="profile-price">
                  {formatNumber(level.price)}
                </div>
                <div className="profile-bars">
                  <div
                    className="profile-bar profile-bar-buy"
                    style={{ width: `${(level.buyVolume / maxVolume) * 100}%` }}
                    title={`Buy: ${formatVolume(level.buyVolume)}`}
                  />
                  <div
                    className="profile-bar profile-bar-sell"
                    style={{ width: `${(level.sellVolume / maxVolume) * 100}%` }}
                    title={`Sell: ${formatVolume(level.sellVolume)}`}
                  />
                </div>
                <div className="profile-volume">
                  {formatVolume(totalVolume)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="orderflow-stats">
        <div className="stat-row">
          <span className="stat-label">Avg Buy Size:</span>
          <span className="stat-value">{formatNumber(metrics.avgBuySize, 4)}</span>
        </div>
        <div className="stat-row">
          <span className="stat-label">Avg Sell Size:</span>
          <span className="stat-value">{formatNumber(metrics.avgSellSize, 4)}</span>
        </div>
        <div className="stat-row">
          <span className="stat-label">Buy/Sell Ratio:</span>
          <span className="stat-value">
            {metrics.sellVolume > 0
              ? formatNumber(metrics.buyVolume / metrics.sellVolume, 2)
              : 'N/A'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default OrderFlow;
