import React, { useState, useEffect } from 'react';
import { getMarketIndices, searchStocks } from '../../services/stockService';
import Card from '../shared/Card';

const ApiTest: React.FC = () => {
  const [indices, setIndices] = useState<any[]>([]);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const testApi = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Test getMarketIndices
        const indicesData = await getMarketIndices();
        setIndices(indicesData);
        
        // Test searchStocks
        const searchResultsData = await searchStocks('RELIANCE');
        setSearchResults(searchResultsData);
      } catch (err) {
        console.error('API Test Error:', err);
        setError(err instanceof Error ? err.message : 'Unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    testApi();
  }, []);

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-3xl font-bold text-text-primary">API Integration Test</h1>
      
      {error && (
        <Card className="!p-0">
          <div className="p-6">
            <h2 className="text-xl font-bold text-danger">Error</h2>
            <p className="text-text-secondary">{error}</p>
          </div>
        </Card>
      )}
      
      <Card className="!p-0">
        <div className="p-6">
          <h2 className="text-xl font-bold text-text-primary mb-4">Market Indices Test</h2>
          {loading ? (
            <p className="text-text-secondary">Loading...</p>
          ) : indices.length > 0 ? (
            <div>
              <p className="text-success mb-2">Success! Retrieved {indices.length} indices</p>
              <ul className="space-y-2">
                {indices.map((index, i) => (
                  <li key={i} className="flex justify-between border-b border-border pb-2">
                    <span>{index.name} ({index.symbol})</span>
                    <span>{index.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-text-secondary">No data retrieved</p>
          )}
        </div>
      </Card>
      
      <Card className="!p-0">
        <div className="p-6">
          <h2 className="text-xl font-bold text-text-primary mb-4">Stock Search Test</h2>
          {loading ? (
            <p className="text-text-secondary">Loading...</p>
          ) : searchResults.length > 0 ? (
            <div>
              <p className="text-success mb-2">Success! Found {searchResults.length} stocks</p>
              <ul className="space-y-2">
                {searchResults.map((stock, i) => (
                  <li key={i} className="flex justify-between border-b border-border pb-2">
                    <span>{stock.name} ({stock.symbol})</span>
                    <span>{stock.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-text-secondary">No data retrieved</p>
          )}
        </div>
      </Card>
    </div>
  );
};

export default ApiTest;