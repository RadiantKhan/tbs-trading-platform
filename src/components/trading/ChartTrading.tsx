/**
 * Chart Trading Component
 * TradingView-style chart with click-to-trade functionality
 */
import React, { useState, useEffect, useRef } from 'react';
import './ChartTrading.css';

interface Candle {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface Order {
  id: string;
  price: number;
  side: 'buy' | 'sell';
  type: 'limit' | 'stop';
}

interface ChartTradingProps {
  symbol: string;
  candles: Candle[];
  currentPrice: number;
  orders?: Order[];
  positions?: Array<{ entryPrice: number; side: 'long' | 'short' }>;
  onOrderPlace?: (price: number, side: 'buy' | 'sell', type: 'limit' | 'stop') => void;
  onOrderCancel?: (orderId: string) => void;
  interval?: string;
}

export const ChartTrading: React.FC<ChartTradingProps> = ({
  symbol,
  candles,
  currentPrice,
  orders = [],
  positions = [],
  onOrderPlace,
  interval = '1h',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredPrice, setHoveredPrice] = useState<number | null>(null);
  const [clickMode, setClickMode] = useState<'limit' | 'stop' | null>(null);
  const [showCrosshair, setShowCrosshair] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const chartPadding = { top: 40, right: 80, bottom: 60, left: 60 };

  useEffect(() => {
    drawChart();
  }, [candles, currentPrice, orders, positions, hoveredPrice, mousePos, showCrosshair]);

  const drawChart = () => {
    const canvas = canvasRef.current;
    if (!canvas || candles.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.fillStyle = '#0a0e17';
    ctx.fillRect(0, 0, width, height);

    // Calculate price range
    const prices = candles.flatMap(c => [c.high, c.low]);
    const maxPrice = Math.max(...prices, currentPrice);
    const minPrice = Math.min(...prices, currentPrice);
    const priceRange = maxPrice - minPrice;
    const padding = priceRange * 0.1;

    const chartWidth = width - chartPadding.left - chartPadding.right;
    const chartHeight = height - chartPadding.top - chartPadding.bottom;

    // Price to Y coordinate
    const priceToY = (price: number) => {
      return chartPadding.top + chartHeight * (1 - (price - (minPrice - padding)) / (priceRange + 2 * padding));
    };

    // Draw grid
    ctx.strokeStyle = '#1a1f2e';
    ctx.lineWidth = 1;
    const gridLines = 10;
    for (let i = 0; i <= gridLines; i++) {
      const y = chartPadding.top + (chartHeight / gridLines) * i;
      ctx.beginPath();
      ctx.moveTo(chartPadding.left, y);
      ctx.lineTo(width - chartPadding.right, y);
      ctx.stroke();

      // Price labels
      const price = maxPrice + padding - (priceRange + 2 * padding) * (i / gridLines);
      ctx.fillStyle = '#8b949e';
      ctx.font = '11px Roboto Mono';
      ctx.textAlign = 'left';
      ctx.fillText(price.toFixed(2), width - chartPadding.right + 8, y + 4);
    }

    // Draw candles
    const candleWidth = Math.max(2, chartWidth / candles.length - 2);
    candles.forEach((candle, index) => {
      const x = chartPadding.left + (chartWidth / candles.length) * index + candleWidth / 2;
      const openY = priceToY(candle.open);
      const closeY = priceToY(candle.close);
      const highY = priceToY(candle.high);
      const lowY = priceToY(candle.low);

      const isBullish = candle.close >= candle.open;
      ctx.strokeStyle = isBullish ? '#10b981' : '#ef4444';
      ctx.fillStyle = isBullish ? '#10b981' : '#ef4444';

      // Wick
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, highY);
      ctx.lineTo(x, lowY);
      ctx.stroke();

      // Body
      const bodyHeight = Math.abs(closeY - openY);
      const bodyY = Math.min(openY, closeY);
      if (bodyHeight < 1) {
        ctx.fillRect(x - candleWidth / 2, bodyY, candleWidth, 1);
      } else {
        ctx.fillRect(x - candleWidth / 2, bodyY, candleWidth, bodyHeight);
      }
    });

    // Draw current price line
    const currentY = priceToY(currentPrice);
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(chartPadding.left, currentY);
    ctx.lineTo(width - chartPadding.right, currentY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Current price label
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(width - chartPadding.right + 2, currentY - 12, 70, 24);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px Roboto Mono';
    ctx.textAlign = 'center';
    ctx.fillText(currentPrice.toFixed(2), width - chartPadding.right + 37, currentY + 4);

    // Draw orders
    orders.forEach(order => {
      const y = priceToY(order.price);
      const color = order.side === 'buy' ? '#10b981' : '#ef4444';

      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(chartPadding.left, y);
      ctx.lineTo(width - chartPadding.right, y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Order marker
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(chartPadding.left - 10, y, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw positions
    positions.forEach(position => {
      const y = priceToY(position.entryPrice);
      const color = position.side === 'long' ? '#10b981' : '#ef4444';

      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(chartPadding.left, y);
      ctx.lineTo(width - chartPadding.right, y);
      ctx.stroke();

      // Position label
      ctx.fillStyle = color;
      ctx.fillRect(chartPadding.left - 50, y - 10, 40, 20);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px Roboto Mono';
      ctx.textAlign = 'center';
      ctx.fillText(position.side.toUpperCase(), chartPadding.left - 30, y + 4);
    });

    // Draw crosshair
    if (showCrosshair && hoveredPrice !== null) {
      const y = priceToY(hoveredPrice);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 2]);

      // Horizontal line
      ctx.beginPath();
      ctx.moveTo(chartPadding.left, y);
      ctx.lineTo(width - chartPadding.right, y);
      ctx.stroke();

      // Vertical line
      ctx.beginPath();
      ctx.moveTo(mousePos.x, chartPadding.top);
      ctx.lineTo(mousePos.x, height - chartPadding.bottom);
      ctx.stroke();
      ctx.setLineDash([]);

      // Price label
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.fillRect(width - chartPadding.right + 2, y - 12, 70, 24);
      ctx.fillStyle = '#000000';
      ctx.font = 'bold 12px Roboto Mono';
      ctx.textAlign = 'center';
      ctx.fillText(hoveredPrice.toFixed(2), width - chartPadding.right + 37, y + 4);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || candles.length === 0) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePos({ x, y });

    // Calculate hovered price
    const chartHeight = canvas.height - chartPadding.top - chartPadding.bottom;
    const prices = candles.flatMap(c => [c.high, c.low]);
    const maxPrice = Math.max(...prices, currentPrice);
    const minPrice = Math.min(...prices, currentPrice);
    const priceRange = maxPrice - minPrice;
    const padding = priceRange * 0.1;

    const relativeY = y - chartPadding.top;
    const price = maxPrice + padding - (priceRange + 2 * padding) * (relativeY / chartHeight);

    setHoveredPrice(price);
    setShowCrosshair(true);
  };

  const handleMouseLeave = () => {
    setShowCrosshair(false);
    setHoveredPrice(null);
  };

  const handleClick = () => {
    if (!clickMode || hoveredPrice === null || !onOrderPlace) return;

    const side = hoveredPrice > currentPrice ? 'sell' : 'buy';
    onOrderPlace(hoveredPrice, side, clickMode);
    setClickMode(null);
  };

  return (
    <div className="chart-trading-container">
      <div className="chart-header">
        <div className="chart-title">
          <span className="chart-symbol">{symbol}</span>
          <span className="chart-interval">{interval}</span>
        </div>
        <div className="chart-controls">
          <button
            className={`chart-btn ${clickMode === 'limit' ? 'active' : ''}`}
            onClick={() => setClickMode(clickMode === 'limit' ? null : 'limit')}
          >
            Limit Order
          </button>
          <button
            className={`chart-btn ${clickMode === 'stop' ? 'active' : ''}`}
            onClick={() => setClickMode(clickMode === 'stop' ? null : 'stop')}
          >
            Stop Order
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={1200}
        height={600}
        className="chart-canvas"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        style={{ cursor: clickMode ? 'crosshair' : 'default' }}
      />

      {clickMode && (
        <div className="chart-hint">
          Click on chart to place {clickMode} order
        </div>
      )}
    </div>
  );
};

export default ChartTrading;
