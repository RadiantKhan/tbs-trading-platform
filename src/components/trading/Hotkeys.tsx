/**
 * Hotkeys Manager
 * Global keyboard shortcuts for trading terminal
 */
import { useEffect, useCallback } from 'react';

export interface HotkeyConfig {
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  action: () => void;
  description: string;
  category: string;
}

export const useHotkeys = (hotkeys: HotkeyConfig[], enabled: boolean = true) => {
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (!enabled) return;

    // Don't trigger if user is typing in input
    const target = event.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
      return;
    }

    const matchingHotkey = hotkeys.find(hotkey => {
      const keyMatch = event.key.toLowerCase() === hotkey.key.toLowerCase();
      const ctrlMatch = hotkey.ctrl ? event.ctrlKey || event.metaKey : !event.ctrlKey && !event.metaKey;
      const shiftMatch = hotkey.shift ? event.shiftKey : !event.shiftKey;
      const altMatch = hotkey.alt ? event.altKey : !event.altKey;

      return keyMatch && ctrlMatch && shiftMatch && altMatch;
    });

    if (matchingHotkey) {
      event.preventDefault();
      matchingHotkey.action();
    }
  }, [hotkeys, enabled]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
};

// Default trading hotkeys
export const defaultTradingHotkeys = (actions: {
  buyMarket: () => void;
  sellMarket: () => void;
  buyLimit: () => void;
  sellLimit: () => void;
  cancelAll: () => void;
  closePosition: () => void;
  switchSymbol: () => void;
  toggleChart: () => void;
  toggleOrderbook: () => void;
  focusPrice: () => void;
  focusQuantity: () => void;
}): HotkeyConfig[] => [
  // Order placement
  {
    key: 'b',
    action: actions.buyMarket,
    description: 'Buy Market',
    category: 'Orders',
  },
  {
    key: 's',
    action: actions.sellMarket,
    description: 'Sell Market',
    category: 'Orders',
  },
  {
    key: 'b',
    shift: true,
    action: actions.buyLimit,
    description: 'Buy Limit',
    category: 'Orders',
  },
  {
    key: 's',
    shift: true,
    action: actions.sellLimit,
    description: 'Sell Limit',
    category: 'Orders',
  },
  {
    key: 'Escape',
    action: actions.cancelAll,
    description: 'Cancel All Orders',
    category: 'Orders',
  },
  {
    key: 'c',
    action: actions.closePosition,
    description: 'Close Position',
    category: 'Position',
  },

  // Navigation
  {
    key: 'Tab',
    action: actions.switchSymbol,
    description: 'Switch Symbol',
    category: 'Navigation',
  },
  {
    key: '1',
    ctrl: true,
    action: actions.toggleChart,
    description: 'Toggle Chart',
    category: 'Navigation',
  },
  {
    key: '2',
    ctrl: true,
    action: actions.toggleOrderbook,
    description: 'Toggle Orderbook',
    category: 'Navigation',
  },

  // Focus
  {
    key: 'p',
    action: actions.focusPrice,
    description: 'Focus Price Input',
    category: 'Focus',
  },
  {
    key: 'q',
    action: actions.focusQuantity,
    description: 'Focus Quantity Input',
    category: 'Focus',
  },
];

// Hotkey display component
export const HotkeyDisplay: React.FC<{ hotkey: HotkeyConfig }> = ({ hotkey }) => {
  const keys = [];
  if (hotkey.ctrl) keys.push('Ctrl');
  if (hotkey.shift) keys.push('Shift');
  if (hotkey.alt) keys.push('Alt');
  keys.push(hotkey.key.toUpperCase());

  return (
    <div className="hotkey-display">
      <div className="hotkey-keys">
        {keys.map((key, index) => (
          <span key={index}>
            <kbd className="hotkey-key">{key}</kbd>
            {index < keys.length - 1 && <span className="hotkey-plus">+</span>}
          </span>
        ))}
      </div>
      <div className="hotkey-description">{hotkey.description}</div>
    </div>
  );
};

// Hotkeys help modal
export const HotkeysHelp: React.FC<{ hotkeys: HotkeyConfig[]; onClose: () => void }> = ({
  hotkeys,
  onClose,
}) => {
  const categories = Array.from(new Set(hotkeys.map(h => h.category)));

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <div className="hotkeys-modal-overlay" onClick={onClose}>
      <div className="hotkeys-modal" onClick={e => e.stopPropagation()}>
        <div className="hotkeys-header">
          <h2>Keyboard Shortcuts</h2>
          <button className="hotkeys-close" onClick={onClose}>×</button>
        </div>

        <div className="hotkeys-content">
          {categories.map(category => (
            <div key={category} className="hotkeys-category">
              <h3 className="hotkeys-category-title">{category}</h3>
              <div className="hotkeys-list">
                {hotkeys
                  .filter(h => h.category === category)
                  .map((hotkey, index) => (
                    <HotkeyDisplay key={index} hotkey={hotkey} />
                  ))}
              </div>
            </div>
          ))}
        </div>

        <div className="hotkeys-footer">
          <p>Press <kbd>?</kbd> to toggle this help</p>
        </div>
      </div>
    </div>
  );
};

export default useHotkeys;
