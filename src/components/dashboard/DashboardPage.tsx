import React, { useState } from 'react';
import { Plus, Save, RotateCcw } from 'lucide-react';
import { DashboardGrid, useDashboardLayout, Widget } from './DashboardGrid';
import { PortfolioWidget } from './PortfolioWidget';
import { PnLWidget } from './PnLWidget';
import { SignalsWidget } from './SignalsWidget';
import { MarketOverviewWidget } from './MarketOverviewWidget';
import { Button } from '../ui/Button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/Dialog';

const availableWidgets: Widget[] = [
  {
    id: 'portfolio',
    type: 'portfolio',
    title: 'Portfolio Overview',
    component: PortfolioWidget,
    defaultSize: { w: 3, h: 2 },
    minSize: { w: 2, h: 2 },
  },
  {
    id: 'pnl',
    type: 'pnl',
    title: 'P&L Chart',
    component: PnLWidget,
    defaultSize: { w: 6, h: 2 },
    minSize: { w: 4, h: 2 },
  },
  {
    id: 'signals',
    type: 'signals',
    title: 'Active Signals',
    component: SignalsWidget,
    defaultSize: { w: 3, h: 2 },
    minSize: { w: 3, h: 2 },
  },
  {
    id: 'market',
    type: 'market',
    title: 'Market Overview',
    component: MarketOverviewWidget,
    defaultSize: { w: 3, h: 2 },
    minSize: { w: 3, h: 2 },
  },
];

export const DashboardPage: React.FC = () => {
  const [activeWidgets, setActiveWidgets] = useState<Widget[]>([
    availableWidgets[0],
    availableWidgets[1],
    availableWidgets[2],
    availableWidgets[3],
  ]);
  const [isAddWidgetOpen, setIsAddWidgetOpen] = useState(false);

  const { layout, saveLayout, resetLayout } = useDashboardLayout(
    activeWidgets.map((widget, index) => ({
      i: widget.id,
      x: (index % 2) * 6,
      y: Math.floor(index / 2) * 2,
      w: widget.defaultSize.w,
      h: widget.defaultSize.h,
      minW: widget.minSize?.w,
      minH: widget.minSize?.h,
    })) as any
  );

  const handleAddWidget = (widget: Widget) => {
    if (!activeWidgets.find((w) => w.id === widget.id)) {
      setActiveWidgets([...activeWidgets, widget]);
      setIsAddWidgetOpen(false);
    }
  };

  const handleRemoveWidget = (widgetId: string) => {
    setActiveWidgets(activeWidgets.filter((w) => w.id !== widgetId));
  };

  const handleSaveLayout = () => {
    localStorage.setItem('dashboard-layout', JSON.stringify(layout));
    localStorage.setItem('dashboard-widgets', JSON.stringify(activeWidgets.map(w => w.id)));
  };

  const handleResetLayout = () => {
    resetLayout();
    setActiveWidgets([
      availableWidgets[0],
      availableWidgets[1],
      availableWidgets[2],
      availableWidgets[3],
    ]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-neutral-100 mb-1">Trading Dashboard</h1>
          <p className="text-neutral-400">Monitor your portfolio and market signals</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="glass"
            size="md"
            onClick={() => setIsAddWidgetOpen(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Widget
          </Button>
          <Button
            variant="outline"
            size="md"
            onClick={handleSaveLayout}
          >
            <Save className="w-4 h-4 mr-2" />
            Save Layout
          </Button>
          <Button
            variant="ghost"
            size="md"
            onClick={handleResetLayout}
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>
      </div>

      {/* Dashboard Grid */}
      <DashboardGrid
        widgets={activeWidgets}
        layout={layout}
        onLayoutChange={saveLayout}
        onRemoveWidget={handleRemoveWidget}
      />

      {/* Add Widget Dialog */}
      <Dialog open={isAddWidgetOpen} onOpenChange={setIsAddWidgetOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Widget</DialogTitle>
            <DialogDescription>
              Choose a widget to add to your dashboard
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3 mt-4">
            {availableWidgets.map((widget) => {
              const isActive = activeWidgets.find((w) => w.id === widget.id);
              return (
                <button
                  key={widget.id}
                  onClick={() => handleAddWidget(widget)}
                  disabled={!!isActive}
                  className={`glass-card p-4 rounded-lg text-left transition-all ${
                    isActive
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:bg-white/10 cursor-pointer'
                  }`}
                >
                  <div className="text-sm font-semibold text-neutral-100 mb-1">
                    {widget.title}
                  </div>
                  <div className="text-xs text-neutral-400">
                    {widget.defaultSize.w}x{widget.defaultSize.h} grid
                  </div>
                  {isActive && (
                    <div className="text-xs text-primary-500 mt-2">Already added</div>
                  )}
                </button>
              );
            })}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DashboardPage;
