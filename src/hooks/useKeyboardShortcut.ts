import { useEffect, useRef } from 'react';

interface KeyboardShortcut {
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  meta?: boolean;
  handler: () => void;
  description?: string;
}

export const useKeyboardShortcut = (shortcuts: KeyboardShortcut[]) => {
  const shortcutsRef = useRef(shortcuts);

  useEffect(() => {
    shortcutsRef.current = shortcuts;
  }, [shortcuts]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const activeElement = document.activeElement;
      const isInputFocused =
        activeElement?.tagName === 'INPUT' ||
        activeElement?.tagName === 'TEXTAREA' ||
        activeElement?.hasAttribute('contenteditable');

      // Skip if user is typing in an input field
      if (isInputFocused) return;

      for (const shortcut of shortcutsRef.current) {
        const keyMatch = event.key.toLowerCase() === shortcut.key.toLowerCase();
        const ctrlMatch = shortcut.ctrl ? event.ctrlKey || event.metaKey : !event.ctrlKey && !event.metaKey;
        const shiftMatch = shortcut.shift ? event.shiftKey : !event.shiftKey;
        const altMatch = shortcut.alt ? event.altKey : !event.altKey;

        if (keyMatch && ctrlMatch && shiftMatch && altMatch) {
          event.preventDefault();
          shortcut.handler();
          break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
};

export const useKeyPress = (targetKey: string, handler: () => void) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === targetKey) {
        handler();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [targetKey, handler]);
};

export const useEscapeKey = (handler: () => void) => {
  useKeyPress('Escape', handler);
};

// Common trading shortcuts
export const TRADING_SHORTCUTS = {
  BUY: { key: 'b', description: 'Quick buy' },
  SELL: { key: 's', description: 'Quick sell' },
  CANCEL_ALL: { key: 'c', shift: true, description: 'Cancel all orders' },
  FOCUS_PRICE: { key: 'p', description: 'Focus price input' },
  FOCUS_AMOUNT: { key: 'a', description: 'Focus amount input' },
  TOGGLE_CHART: { key: 't', description: 'Toggle chart type' },
  ZOOM_IN: { key: '+', description: 'Zoom in chart' },
  ZOOM_OUT: { key: '-', description: 'Zoom out chart' },
  REFRESH: { key: 'r', ctrl: true, description: 'Refresh data' },
};

// Hook for trading shortcuts
export const useTradingShortcuts = (handlers: {
  onBuy?: () => void;
  onSell?: () => void;
  onCancelAll?: () => void;
  onFocusPrice?: () => void;
  onFocusAmount?: () => void;
  onToggleChart?: () => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onRefresh?: () => void;
}) => {
  const shortcuts: KeyboardShortcut[] = [];

  if (handlers.onBuy) {
    shortcuts.push({
      key: 'b',
      handler: handlers.onBuy,
      description: 'Quick buy',
    });
  }

  if (handlers.onSell) {
    shortcuts.push({
      key: 's',
      handler: handlers.onSell,
      description: 'Quick sell',
    });
  }

  if (handlers.onCancelAll) {
    shortcuts.push({
      key: 'c',
      shift: true,
      handler: handlers.onCancelAll,
      description: 'Cancel all orders',
    });
  }

  if (handlers.onFocusPrice) {
    shortcuts.push({
      key: 'p',
      handler: handlers.onFocusPrice,
      description: 'Focus price input',
    });
  }

  if (handlers.onFocusAmount) {
    shortcuts.push({
      key: 'a',
      handler: handlers.onFocusAmount,
      description: 'Focus amount input',
    });
  }

  if (handlers.onToggleChart) {
    shortcuts.push({
      key: 't',
      handler: handlers.onToggleChart,
      description: 'Toggle chart type',
    });
  }

  if (handlers.onZoomIn) {
    shortcuts.push({
      key: '+',
      handler: handlers.onZoomIn,
      description: 'Zoom in chart',
    });
  }

  if (handlers.onZoomOut) {
    shortcuts.push({
      key: '-',
      handler: handlers.onZoomOut,
      description: 'Zoom out chart',
    });
  }

  if (handlers.onRefresh) {
    shortcuts.push({
      key: 'r',
      ctrl: true,
      handler: handlers.onRefresh,
      description: 'Refresh data',
    });
  }

  useKeyboardShortcut(shortcuts);
};
