// Test script for financial advice service with car-related queries
import { getFinancialAdvice } from './services/geminiService.ts';

async function testCarScenario() {
  console.log('Testing car buying financial advice...');
  
  // Test car buying scenario
  const emptyHistory = [];
  const carMessage = "I want to buy a car. What financial advice can you give me?";
  
  try {
    console.log('Testing car buying scenario...');
    const response = await getFinancialAdvice(emptyHistory, carMessage);
    console.log('Response:', response);
    
    // Check if response is meaningful
    if (response && response.length > 100) {
      console.log('✅ Car buying advice test passed - received detailed response');
    } else {
      console.log('❌ Car buying advice test failed - response too short');
    }
  } catch (error) {
    console.error('Error with car buying scenario:', error.message);
  }
  
  // Test another financial question
  const investmentMessage = "What are the best investment options for a beginner in India?";
  
  try {
    console.log('\nTesting investment advice scenario...');
    const response2 = await getFinancialAdvice([], investmentMessage);
    console.log('Response:', response2.substring(0, 200) + '...');
    
    // Check if response is meaningful
    if (response2 && response2.length > 100) {
      console.log('✅ Investment advice test passed - received detailed response');
    } else {
      console.log('❌ Investment advice test failed - response too short');
    }
  } catch (error) {
    console.error('Error with investment scenario:', error.message);
  }
}

testCarScenario();