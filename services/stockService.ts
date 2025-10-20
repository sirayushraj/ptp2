// Services for stock market data - now using the real Market Data API
const API_KEY = 'J8RpsXMi5J5YMlwbWptCklkP5I2ALsJ0hz2ETNdV';
const BASE_URL = 'https://api.marketdata.app/v1/stocks';

export type StockData = {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  currency: string;
  previousClose: number;
  open: number;
  high: number;
  low: number;
  volume: number;
};

export type MarketIndex = {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  currency: string;
  previousClose: number;
  open: number;
  high: number;
  low: number;
};

/**
 * Fetch stock data for a given symbol
 * @param symbol Stock symbol (e.g., 'RELIANCE.NS', 'TCS.NS', 'AAPL')
 * @returns Promise<StockData>
 */
export const getStockData = async (symbol: string): Promise<StockData> => {
  try {
    console.log(`Fetching data for symbol: ${symbol}`);
    
    const response = await fetch(`${BASE_URL}/quotes/${symbol}/`, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Accept': 'application/json'
      }
    });

    // Check if response is OK
    if (!response.ok) {
      throw new Error(`Failed to fetch stock data: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log(`Raw data for ${symbol}:`, data);
    
    // Check if we have valid data
    if (data.s !== 'ok' || !data.symbol || data.symbol.length === 0) {
      throw new Error(`No data found for symbol: ${symbol}`);
    }
    
    // Extract data from arrays (API returns arrays for each field)
    const index = 0; // Get first result
    
    // Determine currency based on symbol
    const currency = symbol.includes('.NS') || symbol.includes('.BO') ? 'INR' : 'USD';
    
    // Create a mapping of common stock symbols to company names
    const companyNameMap: Record<string, string> = {
      'AAPL': 'Apple Inc.',
      'MSFT': 'Microsoft Corporation',
      'GOOGL': 'Alphabet Inc.',
      'TSLA': 'Tesla Inc.',
      'AMZN': 'Amazon.com Inc.',
      'META': 'Meta Platforms Inc.',
      'NVDA': 'NVIDIA Corporation',
      'NFLX': 'Netflix Inc.',
      'RELIANCE.NS': 'Reliance Industries Limited',
      'TCS.NS': 'Tata Consultancy Services Limited',
      'INFY.NS': 'Infosys Limited',
      'HDFCBANK.NS': 'HDFC Bank Limited',
      'ICICIBANK.NS': 'ICICI Bank Limited',
      'SBIN.NS': 'State Bank of India'
    };
    
    // Extract values with proper fallbacks
    const price = data.last?.[index] || data.mid?.[index] || 0;
    const change = data.change?.[index] || 0;
    const changePercent = data.changepct?.[index] || 0;
    const volume = data.volume?.[index] || 0;
    const previousClose = data.prevclose?.[index] || 0;
    const open = data.open?.[index] || 0;
    const high = data.high?.[index] || 0;
    const low = data.low?.[index] || 0;
    
    // Validate that we have at least a price
    if (price <= 0) {
      throw new Error(`Invalid price data for symbol: ${symbol}`);
    }
    
    return {
      symbol: data.symbol[index] || symbol,
      name: companyNameMap[symbol] || data.symbol[index] || symbol,
      price: price,
      change: change,
      changePercent: changePercent,
      currency: currency,
      previousClose: previousClose,
      open: open,
      high: high,
      low: low,
      volume: volume
    };
  } catch (error) {
    console.error(`Error fetching stock data for ${symbol}:`, error);
    // Re-throw the error so it can be handled by the calling function
    throw error;
  }
};

/**
 * Search for stocks by name or symbol
 * @param query Search term (e.g., 'Reliance', 'TCS', 'AAPL')
 * @returns Promise<StockData[]>
 */
export const searchStocks = async (query: string): Promise<StockData[]> => {
  try {
    console.log(`Searching for stocks with query: ${query}`);
    
    // For the search API, we'll use the search endpoint
    const response = await fetch(`${BASE_URL}/search/${encodeURIComponent(query)}/`, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to search stocks: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log(`Search results for "${query}":`, data);
    
    // Check if we have valid data
    if (data.s !== 'ok' || !data.symbol || data.symbol.length === 0) {
      // Return some default stocks if search returns no results
      const defaultStocks = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'META', 'NVDA', 'TSLA', 'NFLX'];
      const stockDataPromises = defaultStocks.map(symbol => 
        getStockData(symbol).catch(() => ({
          symbol,
          name: symbol,
          price: 0,
          change: 0,
          changePercent: 0,
          currency: 'USD',
          previousClose: 0,
          open: 0,
          high: 0,
          low: 0,
          volume: 0
        }))
      );
      return await Promise.all(stockDataPromises);
    }
    
    // Get detailed data for the first 5 results
    const stockSymbols = data.symbol.slice(0, 5);
    const stockDataPromises = stockSymbols.map((symbol: string) => 
      getStockData(symbol).catch(() => ({
        symbol,
        name: symbol,
        price: 0,
        change: 0,
        changePercent: 0,
        currency: symbol.includes('.NS') || symbol.includes('.BO') ? 'INR' : 'USD',
        previousClose: 0,
        open: 0,
        high: 0,
        low: 0,
        volume: 0
      }))
    );
    const stockData = await Promise.all(stockDataPromises);
    
    // Filter out stocks with no data
    return stockData.filter(stock => stock.price > 0);
  } catch (error) {
    console.error('Error searching stocks:', error);
    // Return some default stocks if search fails
    const defaultStocks = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'META', 'NVDA', 'TSLA', 'NFLX'];
    const stockDataPromises = defaultStocks.map(symbol => 
      getStockData(symbol).catch(() => ({
        symbol,
        name: symbol,
        price: 0,
        change: 0,
        changePercent: 0,
        currency: 'USD',
        previousClose: 0,
        open: 0,
        high: 0,
        low: 0,
        volume: 0
      }))
    );
    return await Promise.all(stockDataPromises);
  }
};

/**
 * Get major market indices
 * @returns Promise<MarketIndex[]>
 */
export const getMarketIndices = async (): Promise<MarketIndex[]> => {
  try {
    // Common market indices that should work with this API
    const indices = [
      { symbol: 'AAPL', name: 'Apple Inc.' },
      { symbol: 'MSFT', name: 'Microsoft Corp.' },
      { symbol: 'GOOGL', name: 'Alphabet Inc.' }
    ];
    
    // Get data for each index
    const indexDataPromises = indices.map(async (index) => {
      try {
        const response = await fetch(`${BASE_URL}/quotes/${index.symbol}/`, {
          headers: {
            'Authorization': `Bearer ${API_KEY}`,
            'Accept': 'application/json'
          }
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch index data: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        
        if (data.s !== 'ok' || !data.symbol || data.symbol.length === 0) {
          throw new Error(`No data found for index: ${index.symbol}`);
        }
        
        // Extract data from arrays
        const dataIndex = 0;
        
        // Extract values with proper fallbacks
        const price = data.last?.[dataIndex] || data.mid?.[dataIndex] || 0;
        const change = data.change?.[dataIndex] || 0;
        const changePercent = data.changepct?.[dataIndex] || 0;
        const previousClose = data.prevclose?.[dataIndex] || 0;
        const open = data.open?.[dataIndex] || 0;
        const high = data.high?.[dataIndex] || 0;
        const low = data.low?.[dataIndex] || 0;
        
        // Validate that we have at least a price
        if (price <= 0) {
          throw new Error(`Invalid price data for index: ${index.symbol}`);
        }
        
        return {
          symbol: data.symbol[dataIndex] || index.symbol,
          name: index.name,
          price: price,
          change: change,
          changePercent: changePercent,
          currency: 'USD',
          previousClose: previousClose,
          open: open,
          high: high,
          low: low
        };
      } catch (error) {
        console.error(`Error fetching data for ${index.symbol}:`, error);
        // Return default data if there's an error
        return {
          symbol: index.symbol,
          name: index.name,
          price: 0,
          change: 0,
          changePercent: 0,
          currency: 'USD',
          previousClose: 0,
          open: 0,
          high: 0,
          low: 0
        };
      }
    });
    
    const indexData = await Promise.all(indexDataPromises);
    // Filter out indices with no data
    return indexData.filter(index => index.price > 0);
  } catch (error) {
    console.error('Error fetching market indices:', error);
    // Return some default data if all fails
    return [
      { symbol: 'AAPL', name: 'Apple Inc.', price: 0, change: 0, changePercent: 0, currency: 'USD', previousClose: 0, open: 0, high: 0, low: 0 },
      { symbol: 'MSFT', name: 'Microsoft Corp.', price: 0, change: 0, changePercent: 0, currency: 'USD', previousClose: 0, open: 0, high: 0, low: 0 },
      { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 0, change: 0, changePercent: 0, currency: 'USD', previousClose: 0, open: 0, high: 0, low: 0 },
      { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 0, change: 0, changePercent: 0, currency: 'USD', previousClose: 0, open: 0, high: 0, low: 0 },
      { symbol: 'META', name: 'Meta Platforms Inc.', price: 0, change: 0, changePercent: 0, currency: 'USD', previousClose: 0, open: 0, high: 0, low: 0 }
    ];
  }
};

/**
 * Get top gainers in the market
 * @returns Promise<StockData[]>
 */
export const getTopGainers = async (): Promise<StockData[]> => {
  try {
    console.log('Fetching top gainers...');
    
    // Use all confirmed working symbols to show more variety
    const defaultStocks = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'META', 'NVDA', 'TSLA', 'NFLX', 'PYPL', 'ADBE', 'INTC', 'ORCL'];
    const stockDataPromises = defaultStocks.map(symbol => 
      getStockData(symbol).catch(error => {
        console.error(`Failed to fetch data for ${symbol}:`, error);
        // Return a fallback object if the stock fetch fails
        return {
          symbol,
          name: symbol,
          price: 0,
          change: 0,
          changePercent: 0,
          currency: symbol.includes('.NS') || symbol.includes('.BO') ? 'INR' : 'USD',
          previousClose: 0,
          open: 0,
          high: 0,
          low: 0,
          volume: 0
        };
      })
    );
    
    const stockData = await Promise.all(stockDataPromises);
    
    // Filter out stocks with no data and sort by change percentage (descending) and take top 5
    const validStocks = stockData.filter(stock => stock.price > 0 && !isNaN(stock.changePercent));
    return validStocks
      .sort((a, b) => b.changePercent - a.changePercent)
      .slice(0, 5);
  } catch (error) {
    console.error('Error fetching top gainers:', error);
    // Fallback to some default stocks
    const defaultStocks = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'META', 'NVDA', 'TSLA', 'NFLX'];
    const stockDataPromises = defaultStocks.map(symbol => 
      getStockData(symbol).catch(() => ({
        symbol,
        name: symbol,
        price: 0,
        change: 0,
        changePercent: 0,
        currency: 'USD',
        previousClose: 0,
        open: 0,
        high: 0,
        low: 0,
        volume: 0
      }))
    );
    return await Promise.all(stockDataPromises);
  }
};
