# Deployment Guide for FinTrack Pro

This guide explains how to deploy the FinTrack Pro application to static hosting platforms like Netlify or Vercel.

## Why This Solution Works for Static Hosting

The updated version of FinTrack Pro is completely static and doesn't require any backend server, making it compatible with static hosting platforms like:

- Netlify
- Vercel
- GitHub Pages
- Firebase Hosting

## Prerequisites

1. Node.js installed on your system
2. A GitHub/GitLab/Bitbucket account
3. An account with your chosen hosting platform (Netlify or Vercel)

## Deployment Steps

### Option 1: Deploy with Netlify

1. **Build the project locally**:
   ```bash
   npm install
   npm run build
   ```

2. **Deploy to Netlify**:
   - Go to [Netlify](https://netlify.com)
   - Sign in or create an account
   - Click "New site from Git"
   - Connect your Git provider (GitHub, GitLab, or Bitbucket)
   - Select your repository
   - Set the build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

### Option 2: Deploy with Vercel

1. **Build the project locally**:
   ```bash
   npm install
   npm run build
   ```

2. **Deploy to Vercel**:
   - Go to [Vercel](https://vercel.com)
   - Sign in or create an account
   - Click "New Project"
   - Import your Git repository
   - Set the build settings:
     - Framework preset: Vite
     - Build command: `npm run build`
     - Output directory: `dist`
   - Click "Deploy"

### Option 3: Manual Deployment

1. **Build the project**:
   ```bash
   npm install
   npm run build
   ```

2. **Upload the dist folder**:
   - The build process creates a `dist` folder with all static files
   - Upload the contents of this folder to your hosting provider

## Key Features That Work After Deployment

- ✅ All financial tracking features (expenses, budgets, goals, reminders)
- ✅ Real-time stock market data using your API key
- ✅ Market indices tracking (S&P 500, Dow Jones, NASDAQ, etc.)
- ✅ Top gainers and losers
- ✅ Stock search functionality
- ✅ Responsive design that works on mobile and desktop
- ✅ Onboarding survey for new users

## Important Note About Stock Data

The application now uses **real-time stock data** from the Market Data API using your provided API key:

1. **Real Stock Data** - No longer using simulated data
2. **Global Coverage** - Works with stocks from US, Indian, and other international markets
3. **Search Functionality** - Search for any stock symbol
4. **Real-time Updates** - Get current market data

### How Stock Data Works

The application uses your API key to fetch real-time stock data:

- **No additional configuration needed** - Your API key is already embedded in the code
- **Works with all markets** - US, Indian, European, and other international stocks
- **Automatic currency formatting** - ₹ for Indian stocks, $ for US stocks, etc.
- **Search any symbol** - Enter any valid stock symbol in the search field

## Customization

You can customize the stock symbols by modifying the `services/stockService.ts` file:

```typescript
// Add or modify the list of default stocks
const defaultStocks = ['AAPL', 'MSFT', 'GOOGL', 'TSLA', 'AMZN'];
```

## Troubleshooting

### Stock Data Not Loading

If stock data isn't loading after deployment:

1. Check browser console for JavaScript errors
2. Verify internet connection
3. The Market Data API should work without any additional configuration

### Build Issues

If you encounter build issues:

1. Ensure all dependencies are installed: `npm install`
2. Check for TypeScript errors: `npm run build`
3. Verify Node.js version compatibility

## Support

For issues with deployment or customization, please open an issue in the repository or contact support.