import React, { useEffect, useRef, useState } from 'react';
import { createChart, IChartApi, ISeriesApi, CandlestickData, Time } from 'lightweight-charts';
import { TrendingUp, Maximize2, Settings } from 'lucide-react';
import { cn } from '../../lib/utils';

interface TradingChartProps {
  symbol?: string;
  data?: CandlestickData<Time>[];
  height?: number;
}

export const TradingChart: React.FC<TradingChartProps> = ({
  symbol = 'BTC/USDT',
  data,
  height = 500,
}) => {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candlestickSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const [timeframe, setTimeframe] = useState<string>('1H');
  const [chartType, setChartType] = useState<'candlestick' | 'line'>('candlestick');

  const timeframes = ['1m', '5m', '15m', '1H', '4H', '1D', '1W'];

  // Generate mock data
  const generateMockData = (): CandlestickData<Time>[] => {
    const mockData: CandlestickData<Time>[] = [];
    let basePrice = 50000;
    const now = Math.floor(Date.now() / 1000);
    const interval = 3600; // 1 hour

    for (let i = 100; i >= 0; i--) {
      const time = (now - i * interval) as Time;
      const open = basePrice + (Math.random() - 0.5) * 1000;
      const close = open + (Math.random() - 0.5) * 500;
      const high = Math.max(open, close) + Math.random() * 200;
      const low = Math.min(open, close) - Math.random() * 200;

      mockData.push({
        time,
        open,
        high,
        low,
        close,
      });

      basePrice = close;
    }

    return mockData;
  };

  useEffect(() => {
    if (!chartContainerRef.current) return;

    // Create chart
    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height,
      layout: {
        background: { color: 'transparent' },
        textColor: '#94a3b8',
      },
      grid: {
        vertLines: { color: 'rgba(42, 52, 73, 0.5)' },
        horzLines: { color: 'rgba(42, 52, 73, 0.5)' },
      },
      crosshair: {
        mode: 1,
        vertLine: {
          color: '#6366f1',
          width: 1,
          style: 2,
          labelBackgroundColor: '#6366f1',
        },
        horzLine: {
          color: '#6366f1',
          width: 1,
          style: 2,
          labelBackgroundColor: '#6366f1',
        },
      },
      rightPriceScale: {
        borderColor: 'rgba(42, 52, 73, 0.8)',
        textColor: '#94a3b8',
      },
      timeScale: {
        borderColor: 'rgba(42, 52, 73, 0.8)',
        timeVisible: true,
        secondsVisible: false,
      },
    });

    chartRef.current = chart;

    // Add candlestick series
    const candlestickSeries = chart.addCandlestickSeries({
      upColor: '#22c55e',
      downColor: '#ef4444',
      borderUpColor: '#22c55e',
      borderDownColor: '#ef4444',
      wickUpColor: '#22c55e',
      wickDownColor: '#ef4444',
    });

    candlestickSeriesRef.current = candlestickSeries;

    // Set data
    const chartData = data || generateMockData();
    candlestickSeries.setData(chartData);

    // Fit content
    chart.timeScale().fitContent();

    // Handle resize
    const handleResize = () => {
      if (chartContainerRef.current && chartRef.current) {
        chartRef.current.applyOptions({
          width: chartContainerRef.current.clientWidth,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [data, height]);

  return (
    <div className="h-full flex flex-col glass-card rounded-lg p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary-500" />
            <h3 className="text-lg font-semibold text-neutral-100">{symbol}</h3>
          </div>

          {/* Chart Type Toggle */}
          <div className="flex gap-1 glass-card p-1 rounded">
            <button
              onClick={() => setChartType('candlestick')}
              className={cn(
                'px-2 py-1 text-xs rounded transition-colors',
                chartType === 'candlestick' ? 'bg-primary-600 text-white' : 'text-neutral-400 hover:text-neutral-100'
              )}
            >
              Candles
            </button>
            <button
              onClick={() => setChartType('line')}
              className={cn(
                'px-2 py-1 text-xs rounded transition-colors',
                chartType === 'line' ? 'bg-primary-600 text-white' : 'text-neutral-400 hover:text-neutral-100'
              )}
            >
              Line
            </button>
          </div>
        </div>

        {/* Timeframe Selector */}
        <div className="flex items-center gap-2">
          <div className="flex gap-1 glass-card p-1 rounded">
            {timeframes.map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={cn(
                  'px-2 py-1 text-xs rounded transition-colors',
                  tf === timeframe
                    ? 'bg-primary-600 text-white'
                    : 'text-neutral-400 hover:text-neutral-100'
                )}
              >
                {tf}
              </button>
            ))}
          </div>

          <button className="p-2 glass-card rounded hover:bg-white/5 transition-colors">
            <Settings className="w-4 h-4 text-neutral-400" />
          </button>
          <button className="p-2 glass-card rounded hover:bg-white/5 transition-colors">
            <Maximize2 className="w-4 h-4 text-neutral-400" />
          </button>
        </div>
      </div>

      {/* Chart Container */}
      <div ref={chartContainerRef} className="flex-1 rounded-lg overflow-hidden" />

      {/* Chart Info */}
      <div className="mt-3 pt-3 border-t border-neutral-800 grid grid-cols-5 gap-4 text-xs">
        <div>
          <div className="text-neutral-500 mb-1">Open</div>
          <div className="text-neutral-100 font-medium mono-numbers">50,234.50</div>
        </div>
        <div>
          <div className="text-neutral-500 mb-1">High</div>
          <div className="text-success-500 font-medium mono-numbers">50,500.00</div>
        </div>
        <div>
          <div className="text-neutral-500 mb-1">Low</div>
          <div className="text-danger-500 font-medium mono-numbers">49,800.00</div>
        </div>
        <div>
          <div className="text-neutral-500 mb-1">Close</div>
          <div className="text-neutral-100 font-medium mono-numbers">50,234.50</div>
        </div>
        <div>
          <div className="text-neutral-500 mb-1">Volume</div>
          <div className="text-neutral-100 font-medium mono-numbers">28.5B</div>
        </div>
      </div>
    </div>
  );
};

export default TradingChart;
