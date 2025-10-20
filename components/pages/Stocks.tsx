import React, { useState, useEffect } from 'react';
import { useData } from '../../context';
import Card from '../shared/Card';
import { getTopGainers, type StockData } from '../../services/stockService';

const Stocks: React.FC = () => {
  const { state } = useData();
  const [topGainers, setTopGainers] = useState<StockData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Format currency based on currency type
  const formatCurrency = (amount: number, currency: string = 'INR') => {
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

  // Format percentage
  const formatPercentage = (percent: number) => {
    return `${percent >= 0 ? '+' : ''}${percent.toFixed(2)}%`;
  };

  // Fetch top gainers and losers
  useEffect(() => {
    const fetchTopMovers = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('Fetching top gainers...');
        
        // Only fetch top gainers now
        const gainers = await getTopGainers();
        
        console.log('Received gainers:', gainers);
        
        // Filter out any stocks with invalid data
        const validGainers = gainers.filter(stock => stock.price > 0 && stock.symbol);
        
        setTopGainers(validGainers);
        
        console.log('Valid gainers:', validGainers);
      } catch (error) {
        console.error('Error fetching top movers:', error);
        setError(`Failed to load market data: ${error instanceof Error ? error.message : 'Unknown error'}. Please check your internet connection.`);
      } finally {
        setLoading(false);
      }
    };

    fetchTopMovers();
  }, []);

  // Function to manually refresh data
  const refreshData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Only fetch top gainers now
      const gainers = await getTopGainers();
      
      // Filter out any stocks with invalid data
      const validGainers = gainers.filter(stock => stock.price > 0 && stock.symbol);
      
      setTopGainers(validGainers);
    } catch (error) {
      console.error('Error refreshing data:', error);
      setError(`Failed to refresh market data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  // Search functionality removed as requested

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-text-primary">Stock Market</h1>
        <button 
          onClick={refreshData}
          disabled={loading}
          className="bg-accent hover:bg-accent/80 text-white font-medium px-4 py-2 rounded-lg transition-all disabled:opacity-50 flex items-center gap-2"
        >
          {loading ? (
            <>
              <span className="animate-spin">↻</span>
              Refreshing...
            </>
          ) : (
            <>
              <span>↻</span>
              Refresh Data
            </>
          )}
        </button>
      </div>
      
      {/* Info about Indian stocks */}
      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
        <p className="text-blue-300">
          <strong>Note:</strong> Due to API limitations, this demo shows international stocks. 
          For real Indian stock data, a premium API subscription would be required.
        </p>
      </div>
      
      {/* Search Section - Removed as requested */}
      
      {/* Top Gainers */}
      <Card title="Top Gainers" className="!p-0">
        {loading ? (
          <div className="p-6 text-center text-text-secondary">Loading top gainers...</div>
        ) : error ? (
          <div className="p-6 text-center text-danger">
            <p>{error}</p>
            <button 
              onClick={refreshData} 
              className="mt-2 bg-accent hover:bg-accent/80 text-white font-medium px-4 py-2 rounded-lg transition-all"
            >
              Retry
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 font-medium text-text-secondary">Symbol</th>
                  <th className="text-left p-4 font-medium text-text-secondary">Name</th>
                  <th className="text-right p-4 font-medium text-text-secondary">Price</th>
                  <th className="text-right p-4 font-medium text-text-secondary">Change</th>
                </tr>
              </thead>
              <tbody>
                {topGainers.length > 0 ? (
                  topGainers.map((stock) => (
                    <tr key={stock.symbol} className="border-b border-border last:border-0 hover:bg-white/5">
                      <td className="p-4 font-medium">{stock.symbol}</td>
                      <td className="p-4">{stock.name}</td>
                      <td className="p-4 text-right">{formatCurrency(stock.price, stock.currency)}</td>
                      <td className="p-4 text-right">
                        <span className="font-medium text-success">
                          +{formatCurrency(stock.change, stock.currency)} (+{formatPercentage(stock.changePercent)})
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="p-4 text-center text-text-secondary">
                      No gainers data available at the moment
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      
      {/* Educational Content */}
      <Card title="Understanding Indian Stock Market">
        <div className="space-y-4 text-text-secondary">
          <p>
            The Indian stock market is where investors buy and sell shares of publicly traded Indian companies. 
            Major indices include Nifty 50 and BSE Sensex. Stock prices fluctuate based on company performance, 
            economic conditions, and investor sentiment.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/5 p-4 rounded-lg">
              <h3 className="font-bold text-text-primary mb-2">Key Indian Indices</h3>
              <ul className="space-y-1 text-sm">
                <li><span className="font-medium">Nifty 50:</span> Top 50 companies on NSE</li>
                <li><span className="font-medium">BSE Sensex:</span> Top 30 companies on BSE</li>
                <li><span className="font-medium">Nifty Bank:</span> Banking sector index</li>
              </ul>
            </div>
            <div className="bg-white/5 p-4 rounded-lg">
              <h3 className="font-bold text-text-primary mb-2">Investment Tips</h3>
              <ul className="space-y-1 text-sm">
                <li>• Diversify across sectors and market caps</li>
                <li>• Invest for the long term (5+ years)</li>
                <li>• Consider index funds for beginners</li>
              </ul>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Stocks;