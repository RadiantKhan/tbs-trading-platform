import React, { useState, useCallback } from 'react';
import ReactGridLayout, { Layout } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { GripVertical, X, Settings } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface Widget {
  id: string;
  type: string;
  title: string;
  component: React.ComponentType<any>;
  defaultSize: { w: number; h: number };
  minSize?: { w: number; h: number };
}

export interface DashboardLayout {
  id: string;
  name: string;
  layouts: Layout[];
  widgets: string[];
}

interface DashboardGridProps {
  widgets: Widget[];
  layout: Layout;
  onLayoutChange: (layout: Layout) => void;
  onRemoveWidget: (widgetId: string) => void;
  cols?: number;
  rowHeight?: number;
  className?: string;
}

export const DashboardGrid: React.FC<DashboardGridProps> = ({
  widgets,
  layout,
  onLayoutChange,
  onRemoveWidget,
  cols = 12,
  rowHeight = 60,
  className,
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleLayoutChange = useCallback(
    (newLayout: Layout) => {
      onLayoutChange(newLayout);
    },
    [onLayoutChange]
  );

  const GridLayoutAny = ReactGridLayout as any;

  return (
    <div className={cn('relative', className)}>
      <GridLayoutAny
        className="layout"
        layout={layout}
        cols={cols}
        rowHeight={rowHeight}
        width={1200}
        onLayoutChange={handleLayoutChange}
        onDragStart={() => setIsDragging(true)}
        onDragStop={() => setIsDragging(false)}
        draggableHandle=".drag-handle"
        compactType="vertical"
        preventCollision={false}
        isDraggable={true}
        isResizable={true}
      >
        {widgets.map((widget) => {
          const layoutItem = layout.find((l: any) => l.i === widget.id);
          if (!layoutItem) return null;

          return (
            <div
              key={widget.id}
              className={cn(
                'glass-card overflow-hidden transition-all duration-200',
                isDragging && 'opacity-50'
              )}
            >
              {/* Widget Header */}
              <div className="flex items-center justify-between p-4 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <button className="drag-handle cursor-move p-1 hover:bg-neutral-800 rounded">
                    <GripVertical className="w-4 h-4 text-neutral-400" />
                  </button>
                  <h3 className="text-sm font-semibold text-neutral-100">
                    {widget.title}
                  </h3>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    className="p-1 hover:bg-neutral-800 rounded transition-colors"
                    onClick={() => {}}
                  >
                    <Settings className="w-4 h-4 text-neutral-400" />
                  </button>
                  <button
                    className="p-1 hover:bg-danger-600 rounded transition-colors"
                    onClick={() => onRemoveWidget(widget.id)}
                  >
                    <X className="w-4 h-4 text-neutral-400 hover:text-white" />
                  </button>
                </div>
              </div>

              {/* Widget Content */}
              <div className="p-4 h-[calc(100%-60px)] overflow-auto">
                <widget.component />
              </div>
            </div>
          );
        })}
      </GridLayoutAny>
    </div>
  );
};

// Hook for managing dashboard layouts
export const useDashboardLayout = (initialLayout: Layout) => {
  const [layout, setLayout] = useState<Layout>(initialLayout);

  const saveLayout = useCallback((newLayout: Layout) => {
    setLayout(newLayout);
    localStorage.setItem('dashboard-layout', JSON.stringify(newLayout));
  }, []);

  const loadLayout = useCallback(() => {
    const saved = localStorage.getItem('dashboard-layout');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setLayout(parsed);
        return parsed;
      } catch (e) {
        console.error('Failed to load layout:', e);
      }
    }
    return initialLayout;
  }, [initialLayout]);

  const resetLayout = useCallback(() => {
    setLayout(initialLayout);
    localStorage.removeItem('dashboard-layout');
  }, [initialLayout]);

  return {
    layout,
    saveLayout,
    loadLayout,
    resetLayout,
  };
};

export default DashboardGrid;
