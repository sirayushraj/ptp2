import { GoogleGenerativeAI } from "@google/generative-ai";

// Test the Gemini API with your key
const API_KEY = 'AIzaSyBzY_ME9CTKlNI74E5BPb5VRYheIJ1yRI4';
const genAI = new GoogleGenerativeAI(API_KEY);

async function testModel(modelName) {
  try {
    console.log(`Testing model: ${modelName}`);
    
    const model = genAI.getGenerativeModel({ model: modelName });
    
    const prompt = "Say hello world in one word";
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log(`✅ ${modelName} Response: ${text}`);
    return true;
  } catch (error) {
    console.error(`❌ Error with ${modelName}:`, error.message);
    return false;
  }
}

async function testAvailableModels() {
  console.log('Testing available models...');
  
  // Test different models that might be available
  const modelsToTest = [
    "gemini-2.0-flash",
    "gemini-2.5-flash",
    "gemini-2.5-flash-preview-05-20",
    "gemini-2.5-pro-preview-03-25",
    "gemini-pro"
  ];
  
  for (const model of modelsToTest) {
    await testModel(model);
    console.log('---');
  }
}

testAvailableModels();