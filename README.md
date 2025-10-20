<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# FinTrack Pro - Personal Finance Tracker

A comprehensive personal finance management application with real-time stock market data.

## Features

- Expense tracking and categorization
- Budget management
- Savings goals with progress tracking
- Bill reminders
- Real-time stock market data
- Financial insights and analytics
- Responsive design for all devices

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key

3. Run the app:
   ```bash
   npm run dev
   ```

## Deployment Options

This application is designed to work with various hosting platforms:

### Static Hosting Platforms
- ✅ **Netlify** - See [DEPLOYMENT.md](DEPLOYMENT.md)
- ✅ **Vercel** - See [DEPLOYMENT.md](DEPLOYMENT.md)
- ✅ **GitHub Pages** - See [DEPLOYMENT.md](DEPLOYMENT.md)
- ✅ **InfinityFree** - See [INFINITYFREE_DEPLOYMENT.md](INFINITYFREE_DEPLOYMENT.md)

### Self-Hosting
- ✅ Can be hosted on any web server that serves static files
- ✅ No special server requirements
- ✅ Simple file upload deployment

## Important Note About Stock Data

The application now uses real-time stock data from the Market Data API using your provided API key:

1. **Real Stock Data** - No longer using simulated data
2. **Global Coverage** - Works with stocks from US, Indian, and other international markets
3. **Search Functionality** - Search for any stock symbol
4. **Real-time Updates** - Get current market data

## Project Structure

- `components/` - React components
- `services/` - API services and data fetching
- `context.tsx` - Global state management
- `App.tsx` - Main application component
- `index.tsx` - Entry point

## Technology Stack

- React with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- React Router for navigation
- Context API for state management

## Support

For issues with running or deploying the application, please refer to the documentation or open an issue in the repository.