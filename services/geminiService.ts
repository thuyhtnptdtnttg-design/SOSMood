import { GoogleGenAI, ChatSession, Chat } from "@google/genai";
import { MODE_INSTRUCTIONS, DEFAULT_MODE } from '../constants';
import { AIMode } from "../types";

let chatSession: Chat | null = null;
let genAI: GoogleGenAI | null = null;
let currentInstruction = MODE_INSTRUCTIONS[DEFAULT_MODE];

const getGenAI = (): GoogleGenAI => {
  if (!genAI) {
    if (!process.env.API_KEY) {
      throw new Error("API Key not found in environment variables");
    }
    genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return genAI;
};

export const initializeChat = (instruction?: string): Chat => {
  const ai = getGenAI();
  
  if (instruction) {
    currentInstruction = instruction;
  }

  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: currentInstruction,
      temperature: 0.7, // Slightly creative but balanced for advice
      topK: 40,
    },
  });
  return chatSession;
};

export const sendMessageStream = async (message: string): Promise<AsyncIterable<string>> => {
  if (!chatSession) {
    // If no session exists, initialize with default or last set instruction
    initializeChat(currentInstruction);
  }

  if (!chatSession) {
    throw new Error("Failed to initialize chat session.");
  }

  try {
    const result = await chatSession.sendMessageStream({ message });
    
    // Create an async generator to yield text chunks
    async function* streamGenerator() {
      for await (const chunk of result) {
        if (chunk.text) {
          yield chunk.text;
        }
      }
    }

    return streamGenerator();

  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    // If token expired or session invalid, try to re-init once
    chatSession = null;
    throw error;
  }
};