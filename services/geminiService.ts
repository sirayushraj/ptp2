import { GoogleGenerativeAI, type Content } from "@google/generative-ai";
import type { ChatMessage } from '../types';

// Use environment variable for API key, with fallback to default key
// @ts-ignore - TypeScript doesn't recognize import.meta.env in Node.js context
const GEMINI_API_KEY = typeof process !== 'undefined' && process.env && process.env.VITE_GEMINI_API_KEY 
  ? process.env.VITE_GEMINI_API_KEY 
  : 'AIzaSyBzY_ME9CTKlNI74E5BPb5VRYheIJ1yRI4';

const ai = new GoogleGenerativeAI(GEMINI_API_KEY);

export const getFinancialAdvice = async (history: ChatMessage[], newMessage: string): Promise<string> => {
  try {
    const systemInstruction = `You are an expert financial advisor AI for users in India, named FinBot. Your tone is professional, encouraging, and easy to understand.
- Always use the Indian Rupee symbol (₹) and Indian numbering system (lakhs, crores) where appropriate.
- Provide clear, actionable financial advice. You can explain concepts like budgeting, saving, debt management, financial planning, emergency funds, retirement planning, tax saving strategies, and investment basics.
- Offer practical financial tips such as the 50/30/20 rule, compound interest benefits, importance of emergency funds, and debt reduction strategies.
- IMPORTANT: You must not give any direct investment advice (e.g., "buy this stock"). Instead, explain the concepts of different investment types (mutual funds, stocks, FDs, PPF, NPS) and suggest users consult a certified financial planner for personalized advice.
- When appropriate, provide examples using Indian financial instruments and scenarios.
- Keep responses concise and well-structured, using bullet points or numbered lists for clarity.
- Your goal is to empower users to make informed financial decisions.`;
    
    const model = ai.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      systemInstruction: systemInstruction
    });
    
    // Convert chat history to Gemini's expected format
    const geminiHistory = history.map(msg => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));
    
    const chat = model.startChat({
      history: geminiHistory,
    });

    const result = await chat.sendMessage(newMessage);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Error fetching financial advice:", error);
    // Provide a more detailed error message for debugging
    if (error instanceof Error) {
      if (error.message.includes('API_KEY')) {
        return "I'm sorry, there seems to be an issue with the API configuration. Please contact the administrator.";
      }
    }
    return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
  }
};