import { GoogleGenerativeAI } from "@google/generative-ai";

// Test the Gemini API with your key
const API_KEY = 'AIzaSyBzY_ME9CTKlNI74E5BPb5VRYheIJ1yRI4';
const genAI = new GoogleGenerativeAI(API_KEY);

async function testGemini() {
  try {
    console.log('Testing Gemini API...');
    
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-preview-05-20" });
    
    const prompt = "Say hello world";
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log('API Response:', text);
    console.log('✅ Gemini API is working correctly');
  } catch (error) {
    console.error('❌ Error testing Gemini API:', error.message);
    console.error('Error details:', error);
  }
}

testGemini();