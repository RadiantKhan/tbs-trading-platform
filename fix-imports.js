const fs = require('fs');

const fixes = [
  ['src/components/trading/ChartTrading.tsx', /import \{ useState, useEffect, useRef, useCallback \} from 'react';/, "import { useState, useEffect, useRef } from 'react';"],
  ['src/components/trading/OrderBook.tsx', /import React, \{ useState, useMemo \} from 'react';/, "import React, { useState } from 'react';"],
  ['src/components/trading/OrderForm.tsx', /import \{ TrendingUp, TrendingDown, DollarSign, Percent \} from 'lucide-react';/, "import { TrendingUp, TrendingDown } from 'lucide-react';"],
  ['src/components/trading/OrderForm.tsx', /import \{ formatPrice, formatPercent \} from '..\/..\/lib\/utils';/, "import { formatPrice } from '../../lib/utils';"],
  ['src/components/trading/OrderHistory.tsx', /import \{ Clock, Filter, Search, X \} from 'lucide-react';/, "import { Clock, X } from 'lucide-react';"],
  ['src/components/trading/PositionsTable.tsx', /import \{ X, TrendingUp, TrendingDown, Clock, DollarSign \} from 'lucide-react';/, "import { X } from 'lucide-react';"],
  ['src/components/trading/PositionsTable.tsx', /import \{ fadeInUp, staggerContainer \} from '..\/..\/lib\/animations';/, "import { staggerContainer } from '../../lib/animations';"],
  ['src/components/trading/RecentTrades.tsx', /import \{ TrendingUp, TrendingDown, Clock \} from 'lucide-react';/, "import { Clock } from 'lucide-react';"],
  ['src/components/trading/Watchlist.tsx', /import \{ Star, Plus, X, TrendingUp, TrendingDown, Search \} from 'lucide-react';/, "import { Star, Plus, X, TrendingUp, TrendingDown } from 'lucide-react';"],
  ['src/hooks/useKeyboardShortcut.ts', /import \{ useEffect, useCallback \} from 'react';/, "import { useEffect } from 'react';"],
];

fixes.forEach(([file, search, replace]) => {
  try {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace(search, replace);
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Fixed: ${file}`);
  } catch (e) {
    console.log(`Skip: ${file}`);
  }
});
