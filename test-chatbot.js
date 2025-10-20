// Simple test to check if the chatbot service is working
import { getFinancialAdvice } from './services/geminiService.ts';

async function testChatbot() {
  console.log('Testing chatbot service...');
  
  // Test with empty history
  const emptyHistory = [];
  const testMessage = "What is a good savings rate for someone in India?";
  
  try {
    console.log('Testing with empty history...');
    const response1 = await getFinancialAdvice(emptyHistory, testMessage);
    console.log('Response 1:', response1);
    console.log('---');
  } catch (error) {
    console.error('Error with empty history:', error.message);
  }
  
  // Test with some history
  const history = [
    { sender: 'user', text: 'Hello' },
    { sender: 'bot', text: 'Hi there! How can I help you with your finances today?' }
  ];
  const followUpMessage = "Can you explain the 50/30/20 rule?";
  
  try {
    console.log('Testing with conversation history...');
    const response2 = await getFinancialAdvice(history, followUpMessage);
    console.log('Response 2:', response2);
  } catch (error) {
    console.error('Error with conversation history:', error.message);
  }
  
  // Test specific car buying scenario
  const carScenario = [];
  const carMessage = "I want to buy a car. What financial advice can you give me?";
  
  try {
    console.log('Testing car buying scenario...');
    const response3 = await getFinancialAdvice(carScenario, carMessage);
    console.log('Response 3:', response3);
  } catch (error) {
    console.error('Error with car buying scenario:', error.message);
  }
}

testChatbot();