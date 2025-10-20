import { GoogleGenerativeAI } from "@google/generative-ai";

// Test the Gemini API with your key
const API_KEY = 'AIzaSyBzY_ME9CTKlNI74E5BPb5VRYheIJ1yRI4';
const genAI = new GoogleGenerativeAI(API_KEY);

async function listModels() {
  try {
    console.log('Listing available models...');
    
    // This might not work with the older version, but let's try
    const result = await genAI.listModels();
    console.log('Available models:', result.models);
  } catch (error) {
    console.error('❌ Error listing models:', error.message);
    console.error('Error details:', error);
    
    // Let's try a simple fetch request to see if the API key works
    console.log('Trying direct API call...');
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`
      );
      
      const data = await response.json();
      console.log('API Response:', JSON.stringify(data, null, 2));
    } catch (fetchError) {
      console.error('❌ Error with direct API call:', fetchError.message);
    }
  }
}

listModels();