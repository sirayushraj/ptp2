// Simple test script to verify API connectivity for Indian stocks
const API_KEY = 'J8RpsXMi5J5YMlwbWptCklkP5I2ALsJ0hz2ETNdV';
const BASE_URL = 'https://api.marketdata.app/v1/stocks';

async function testApi() {
  try {
    console.log('Testing Market Data API with Bearer Token Authentication for Indian Stocks...');
    
    // Test Indian stocks
    const indianStocks = ['RELIANCE.NS', 'TCS.NS', 'HDFCBANK.NS', 'INFY.NS', 'HINDUNILVR.NS'];
    
    for (const stock of indianStocks) {
      console.log(`\nTesting ${stock}...`);
      const response = await fetch(`${BASE_URL}/quotes/${stock}/`, {
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Accept': 'application/json'
        }
      });
      console.log(`${stock} response status:`, response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log(`${stock} data:`, JSON.stringify(data, null, 2));
      } else {
        const errorText = await response.text();
        console.log(`Failed to fetch ${stock}:`, response.status, response.statusText);
        console.log('Error details:', errorText);
      }
    }
    
    console.log('\nAPI test completed.');
  } catch (error) {
    console.error('API test failed:', error);
  }
}

testApi();