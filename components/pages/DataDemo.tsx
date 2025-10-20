import React, { useState, useEffect } from 'react';
import Card from '../shared/Card';
import { getStockData } from '../../services/stockService';

const DataDemo: React.FC = () => {
  const [realData, setRealData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Try to fetch real data from the Market Data API
        try {
          const realStockData = await getStockData('AAPL'); // Using Apple as a test since it's reliably available
          setRealData(realStockData);
        } catch (realError) {
          console.log('Real data fetch failed:', realError);
          setError('Failed to load real data. Please check your internet connection.');
          setRealData(null);
        }
        
      } catch (err) {
        setError('Failed to load data demonstration');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const formatCurrency = (amount: number, currency: string = 'USD') => {
    if (currency === 'INR') {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2
      }).format(amount);
    } else {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2
      }).format(amount);
    }
  };

  const formatPercentage = (percent: number) => {
    return `${percent >= 0 ? '+' : ''}${percent.toFixed(2)}%`;
  };

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-3xl font-bold text-text-primary">Data Demonstration</h1>
      <p className="text-text-secondary">
        This page shows real-time stock market data using your API key.
      </p>
      
      {error && (
        <Card className="!p-0">
          <div className="p-6">
            <h2 className="text-xl font-bold text-danger">Error</h2>
            <p className="text-text-secondary">{error}</p>
          </div>
        </Card>
      )}
      
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        <Card className="!p-0">
          <div className="p-6">
            <h2 className="text-xl font-bold text-text-primary mb-4">Real-Time Stock Data</h2>
            {loading ? (
              <p className="text-text-secondary">Loading real data...</p>
            ) : realData ? (
              <div className="space-y-4">
                <div className="bg-success/10 p-4 rounded-lg border border-success/20">
                  <p className="text-success font-medium">✓ Connected to Market Data API</p>
                  <p className="text-text-secondary text-sm mt-1">
                    Getting real-time stock data using your API key
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Symbol:</span>
                    <span>{realData.symbol}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Name:</span>
                    <span>{realData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Price:</span>
                    <span className="font-bold">{formatCurrency(realData.price, realData.currency)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Change:</span>
                    <span className={realData.change >= 0 ? 'text-success' : 'text-danger'}>
                      {realData.change >= 0 ? '+' : ''}{formatCurrency(realData.change, realData.currency)} 
                      ({formatPercentage(realData.changePercent)})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Open:</span>
                    <span>{formatCurrency(realData.open, realData.currency)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">High:</span>
                    <span>{formatCurrency(realData.high, realData.currency)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Low:</span>
                    <span>{formatCurrency(realData.low, realData.currency)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Volume:</span>
                    <span>{realData.volume?.toLocaleString() || 'N/A'}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-warning/10 p-4 rounded-lg border border-warning/20">
                  <p className="text-warning font-medium">⚠ Connection Issue</p>
                  <p className="text-text-secondary text-sm mt-1">
                    Unable to connect to the Market Data API. Please check your internet connection.
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
      
      <Card className="!p-0">
        <div className="p-6">
          <h2 className="text-xl font-bold text-text-primary mb-4">Market Data API Integration</h2>
          <div className="space-y-4 text-text-secondary">
            <div className="bg-glass backdrop-blur-md p-4 rounded-lg border border-border">
              <h3 className="font-bold text-text-primary mb-2">Success!</h3>
              <p className="text-sm">
                You're now using the <span className="font-medium">Market Data API</span> with your provided API key.
                This solution provides real-time stock market data that works with static hosting platforms.
              </p>
            </div>
            
            <div>
              <h3 className="font-bold text-text-primary mb-2">How It Works:</h3>
              <ol className="list-decimal list-inside space-y-2">
                <li>
                  <span className="font-medium">Market Data API</span> - Accesses real-time stock data using your API key
                  <ul className="list-disc list-inside ml-6 mt-1 text-sm">
                    <li>Real-time data for stocks and indices</li>
                    <li>Works with both US and international stocks</li>
                    <li>No backend server required</li>
                  </ul>
                </li>
                <li>
                  <span className="font-medium">Frontend Integration</span> - TypeScript service connects directly to the API
                  <ul className="list-disc list-inside ml-6 mt-1 text-sm">
                    <li>Same interface as before</li>
                    <li>No code changes needed in components</li>
                    <li>Automatic currency formatting</li>
                  </ul>
                </li>
                <li>
                  <span className="font-medium">Search Functionality</span> - Search for any stock symbol
                  <ul className="list-disc list-inside ml-6 mt-1 text-sm">
                    <li>Use the search feature in the Stocks page</li>
                    <li>Enter any stock symbol (e.g., AAPL, MSFT, RELIANCE.NS)</li>
                    <li>Get real-time data for that stock</li>
                  </ul>
                </li>
              </ol>
            </div>
            
            <div className="bg-success/10 p-4 rounded-lg border border-success/20">
              <h3 className="font-bold text-success mb-2">Benefits</h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>✅ Real-time stock market data using your API key</li>
                <li>✅ Works with static hosting platforms (Netlify, Vercel, etc.)</li>
                <li>✅ No backend server required</li>
                <li>✅ Search functionality for any stock symbol</li>
                <li>✅ Automatic currency formatting</li>
                <li>✅ No code changes needed - everything works automatically</li>
              </ul>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default DataDemo;