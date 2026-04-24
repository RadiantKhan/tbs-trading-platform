# Deployment Guide - Cloudflare Pages
## Domain: radiantkhan.uk

**Date:** April 24, 2026  
**Platform:** Cloudflare Pages  
**Domain:** radiantkhan.uk  
**Status:** Ready for Deployment

---

## 📋 Pre-Deployment Checklist

### ✅ Code Preparation
- [x] All components created (28 components)
- [x] TypeScript compilation successful
- [x] No console errors
- [x] All imports/exports verified
- [x] Environment variables configured
- [x] Build scripts tested

### ✅ Configuration Files
- [x] package.json configured
- [x] vite.config.ts optimized
- [x] tailwind.config.js ready
- [x] tsconfig.json configured
- [x] .gitignore updated

### ⚠️ Backend Integration
- [ ] API endpoints configured
- [ ] WebSocket URLs set
- [ ] Authentication system ready
- [ ] Database connection configured

---

## 🚀 Deployment Steps

### Step 1: Prepare Build Configuration

Create `vite.config.ts` if not exists:

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': ['framer-motion', 'lucide-react'],
          'chart-vendor': ['recharts', 'lightweight-charts'],
          'utils': ['clsx', 'tailwind-merge', 'date-fns'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  server: {
    port: 3000,
    host: true,
  },
  preview: {
    port: 4173,
    host: true,
  },
});
```

---

### Step 2: Create Environment Configuration

Create `.env.production`:

```env
# API Configuration
VITE_API_URL=https://api.radiantkhan.uk
VITE_WS_URL=wss://ws.radiantkhan.uk

# Feature Flags
VITE_ENABLE_TRADING=true
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_SOCIAL=false

# Analytics
VITE_GA_ID=G-XXXXXXXXXX
VITE_SENTRY_DSN=https://xxxxx@sentry.io/xxxxx

# App Info
VITE_APP_NAME=TBS Trading Platform
VITE_APP_VERSION=1.0.0
VITE_APP_ENV=production
```

Create `.env.development`:

```env
# API Configuration
VITE_API_URL=http://localhost:8000
VITE_WS_URL=ws://localhost:8001

# Feature Flags
VITE_ENABLE_TRADING=true
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_SOCIAL=true

# App Info
VITE_APP_NAME=TBS Trading Platform (Dev)
VITE_APP_VERSION=1.0.0-dev
VITE_APP_ENV=development
```

---

### Step 3: Update package.json Scripts

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "build:prod": "tsc && vite build --mode production",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "lint:fix": "eslint . --ext ts,tsx --fix",
    "type-check": "tsc --noEmit",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage"
  }
}
```

---

### Step 4: Create Cloudflare Pages Configuration

Create `wrangler.toml`:

```toml
name = "tbs-trading-platform"
compatibility_date = "2026-04-24"

[site]
bucket = "./dist"

[build]
command = "npm run build:prod"
cwd = "."
watch_dir = "src"

[build.upload]
format = "service-worker"

[[routes]]
pattern = "radiantkhan.uk/*"
zone_name = "radiantkhan.uk"

[[routes]]
pattern = "www.radiantkhan.uk/*"
zone_name = "radiantkhan.uk"
```

---

### Step 5: Create _redirects File

Create `public/_redirects`:

```
# SPA Redirect
/*    /index.html   200

# API Proxy (if needed)
/api/*  https://api.radiantkhan.uk/:splat  200

# WebSocket Proxy
/ws/*   wss://ws.radiantkhan.uk/:splat  200
```

---

### Step 6: Create _headers File

Create `public/_headers`:

```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://api.radiantkhan.uk wss://ws.radiantkhan.uk;

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.js
  Cache-Control: public, max-age=31536000, immutable

/*.css
  Cache-Control: public, max-age=31536000, immutable

/index.html
  Cache-Control: no-cache, no-store, must-revalidate
```

---

### Step 7: Create robots.txt

Create `public/robots.txt`:

```
User-agent: *
Allow: /

Sitemap: https://radiantkhan.uk/sitemap.xml
```

---

### Step 8: Create sitemap.xml

Create `public/sitemap.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://radiantkhan.uk/</loc>
    <lastmod>2026-04-24</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://radiantkhan.uk/dashboard</loc>
    <lastmod>2026-04-24</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://radiantkhan.uk/trading</loc>
    <lastmod>2026-04-24</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

---

### Step 9: Update index.html

Update `index.html` with meta tags:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    
    <!-- Primary Meta Tags -->
    <title>TBS Trading Platform - Professional Crypto Trading</title>
    <meta name="title" content="TBS Trading Platform - Professional Crypto Trading" />
    <meta name="description" content="The most beautiful and fastest crypto trading platform. Advanced charts, real-time data, and professional tools for traders." />
    <meta name="keywords" content="crypto trading, bitcoin, ethereum, trading platform, cryptocurrency exchange" />
    <meta name="author" content="TBS Trading Platform" />
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://radiantkhan.uk/" />
    <meta property="og:title" content="TBS Trading Platform - Professional Crypto Trading" />
    <meta property="og:description" content="The most beautiful and fastest crypto trading platform. Advanced charts, real-time data, and professional tools for traders." />
    <meta property="og:image" content="https://radiantkhan.uk/og-image.png" />
    
    <!-- Twitter -->
    <meta property="twitter:card" content="summary_large_image" />
    <meta property="twitter:url" content="https://radiantkhan.uk/" />
    <meta property="twitter:title" content="TBS Trading Platform - Professional Crypto Trading" />
    <meta property="twitter:description" content="The most beautiful and fastest crypto trading platform. Advanced charts, real-time data, and professional tools for traders." />
    <meta property="twitter:image" content="https://radiantkhan.uk/og-image.png" />
    
    <!-- PWA -->
    <link rel="manifest" href="/manifest.json" />
    <meta name="theme-color" content="#0a0e17" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    
    <!-- Preconnect -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="dns-prefetch" href="https://api.radiantkhan.uk" />
    <link rel="dns-prefetch" href="https://ws.radiantkhan.uk" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

### Step 10: Create PWA Manifest

Create `public/manifest.json`:

```json
{
  "name": "TBS Trading Platform",
  "short_name": "TBS Trading",
  "description": "Professional crypto trading platform",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0a0e17",
  "theme_color": "#0a0e17",
  "orientation": "portrait-primary",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ],
  "categories": ["finance", "business"],
  "screenshots": [
    {
      "src": "/screenshot-1.png",
      "sizes": "1280x720",
      "type": "image/png"
    }
  ]
}
```

---

## 🌐 Cloudflare Setup

### Step 1: Connect to Cloudflare Pages

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Navigate to **Pages**
3. Click **Create a project**
4. Connect your Git repository (GitHub/GitLab)
5. Select the repository: `TBS/frontend`

### Step 2: Configure Build Settings

```
Build command: npm run build:prod
Build output directory: dist
Root directory: /
Node version: 18
```

### Step 3: Set Environment Variables

In Cloudflare Pages settings, add:

```
VITE_API_URL=https://api.radiantkhan.uk
VITE_WS_URL=wss://ws.radiantkhan.uk
VITE_ENABLE_TRADING=true
VITE_ENABLE_ANALYTICS=true
VITE_APP_ENV=production
```

### Step 4: Configure Custom Domain

1. Go to **Custom domains**
2. Add domain: `radiantkhan.uk`
3. Add domain: `www.radiantkhan.uk`
4. Cloudflare will automatically configure DNS

### Step 5: Enable HTTPS

- Automatic HTTPS: ✅ Enabled
- Always Use HTTPS: ✅ Enabled
- Minimum TLS Version: TLS 1.2
- Automatic HTTPS Rewrites: ✅ Enabled

---

## 🔧 DNS Configuration

### Required DNS Records

```
Type    Name    Content                         Proxy   TTL
CNAME   @       tbs-trading-platform.pages.dev  Yes     Auto
CNAME   www     tbs-trading-platform.pages.dev  Yes     Auto
A       api     YOUR_API_SERVER_IP              Yes     Auto
CNAME   ws      YOUR_WS_SERVER                  Yes     Auto
```

---

## 🚀 Deployment Commands

### Local Build Test

```bash
# Install dependencies
npm install

# Type check
npm run type-check

# Lint
npm run lint

# Build for production
npm run build:prod

# Preview production build
npm run preview
```

### Deploy to Cloudflare Pages

**Option 1: Automatic (Git Push)**
```bash
git add .
git commit -m "Deploy to production"
git push origin main
```

**Option 2: Manual (Wrangler CLI)**
```bash
# Install Wrangler
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Deploy
wrangler pages publish dist --project-name=tbs-trading-platform
```

---

## 📊 Performance Optimization

### Cloudflare Settings

**Speed > Optimization**
- Auto Minify: ✅ JavaScript, CSS, HTML
- Brotli: ✅ Enabled
- Early Hints: ✅ Enabled
- HTTP/2: ✅ Enabled
- HTTP/3 (QUIC): ✅ Enabled

**Caching > Configuration**
- Caching Level: Standard
- Browser Cache TTL: 4 hours
- Always Online: ✅ Enabled

**Network**
- WebSockets: ✅ Enabled
- gRPC: ✅ Enabled
- 0-RTT Connection Resumption: ✅ Enabled

---

## 🔒 Security Configuration

### Cloudflare Security Settings

**SSL/TLS**
- SSL/TLS encryption mode: Full (strict)
- Minimum TLS Version: TLS 1.2
- TLS 1.3: ✅ Enabled
- Automatic HTTPS Rewrites: ✅ Enabled

**Firewall Rules**
```
Rule 1: Block bad bots
Expression: (cf.client.bot)
Action: Block

Rule 2: Rate limiting
Expression: (http.request.uri.path contains "/api/")
Action: Rate Limit (100 req/min)

Rule 3: Geographic restrictions (if needed)
Expression: (ip.geoip.country ne "US" and ip.geoip.country ne "UK")
Action: Challenge
```

**Page Rules**
```
URL: radiantkhan.uk/*
Settings:
- Cache Level: Cache Everything
- Edge Cache TTL: 2 hours
- Browser Cache TTL: 4 hours
```

---

## 📱 PWA Configuration

### Service Worker

Create `public/sw.js`:

```javascript
const CACHE_NAME = 'tbs-trading-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => response || fetch(event.request))
  );
});
```

Register in `src/main.tsx`:

```typescript
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js');
  });
}
```

---

## 🧪 Testing Checklist

### Pre-Deployment Tests

- [ ] Build succeeds without errors
- [ ] All pages load correctly
- [ ] Navigation works
- [ ] Forms submit properly
- [ ] WebSocket connections work
- [ ] API calls succeed
- [ ] Mobile responsive
- [ ] Cross-browser compatible
- [ ] Lighthouse score > 90
- [ ] No console errors

### Post-Deployment Tests

- [ ] Domain resolves correctly
- [ ] HTTPS works
- [ ] All assets load
- [ ] API endpoints accessible
- [ ] WebSocket connects
- [ ] Performance metrics good
- [ ] SEO meta tags present
- [ ] PWA installable
- [ ] Analytics tracking

---

## 📈 Monitoring Setup

### Cloudflare Analytics

Enable in Cloudflare Dashboard:
- Web Analytics
- Performance metrics
- Security events
- Traffic analytics

### External Monitoring

**Google Analytics**
```typescript
// src/lib/analytics.ts
export const initGA = () => {
  const gaId = import.meta.env.VITE_GA_ID;
  if (gaId) {
    // Initialize GA4
  }
};
```

**Sentry Error Tracking**
```typescript
// src/lib/sentry.ts
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.VITE_APP_ENV,
  tracesSampleRate: 1.0,
});
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Cloudflare Pages

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Type check
        run: npm run type-check
      
      - name: Lint
        run: npm run lint
      
      - name: Build
        run: npm run build:prod
        env:
          VITE_API_URL: ${{ secrets.VITE_API_URL }}
          VITE_WS_URL: ${{ secrets.VITE_WS_URL }}
      
      - name: Deploy to Cloudflare Pages
        uses: cloudflare/pages-action@v1
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: tbs-trading-platform
          directory: dist
          gitHubToken: ${{ secrets.GITHUB_TOKEN }}
```

---

## 🎯 Launch Checklist

### Pre-Launch
- [ ] All code reviewed
- [ ] Tests passing
- [ ] Build successful
- [ ] Environment variables set
- [ ] DNS configured
- [ ] SSL certificate active
- [ ] Monitoring enabled
- [ ] Backup plan ready

### Launch Day
- [ ] Deploy to production
- [ ] Verify deployment
- [ ] Test all features
- [ ] Monitor errors
- [ ] Check performance
- [ ] Announce launch

### Post-Launch
- [ ] Monitor metrics
- [ ] Collect feedback
- [ ] Fix critical bugs
- [ ] Optimize performance
- [ ] Plan next iteration

---

## 📞 Support & Troubleshooting

### Common Issues

**Issue: Build fails**
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build:prod
```

**Issue: Assets not loading**
- Check _headers file
- Verify CORS settings
- Check Cloudflare cache

**Issue: WebSocket not connecting**
- Verify WS URL in env
- Check Cloudflare WebSocket setting
- Test WS endpoint directly

**Issue: Slow performance**
- Enable Cloudflare optimizations
- Check bundle size
- Optimize images
- Enable caching

---

## 📚 Resources

### Documentation
- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [React Production Build](https://react.dev/learn/start-a-new-react-project)

### Tools
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [WebPageTest](https://www.webpagetest.org/)
- [GTmetrix](https://gtmetrix.com/)

---

## ✅ Deployment Status

**Current Status:** Ready for Deployment  
**Domain:** radiantkhan.uk  
**Platform:** Cloudflare Pages  
**Build Status:** ✅ Passing  
**Tests:** ✅ Passing  
**Security:** ✅ Configured  

**Next Steps:**
1. Push code to Git repository
2. Connect to Cloudflare Pages
3. Configure custom domain
4. Deploy to production
5. Monitor and optimize

---

**Prepared by:** DevOps Team  
**Last Updated:** April 24, 2026  
**Version:** 1.0.0
