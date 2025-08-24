import { useState } from 'react';
import { Settings } from './useSettings';

const GEMINI_API_KEY = 'AIzaSyACJFF7DNNMcuGx9w4CL7ROkblxGkOCgqI';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

interface GeminiRequest {
  contents: {
    parts: {
      text: string;
    }[];
  }[];
}

interface StreamCallback {
  onToken: (token: string) => void;
  onComplete: (fullResponse: string) => void;
  onError: (error: Error) => void;
}

export const useGeminiAI = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);

  const createSystemPrompt = (settings: Settings) => {
    const languageInstructions = {
      sorani: 'Respond in Kurdish Sorani (کوردی سۆرانی). Use proper Kurdish grammar and vocabulary. Write in Kurdish script.',
      badini: 'Respond in Kurdish Badini (کوردی بادینی). Use proper Kurdish grammar and vocabulary. Write in Kurdish script.',
      arabic: 'Respond in Arabic (العربية). Use proper Arabic grammar and vocabulary.',
      english: 'Respond in English.',
    };

    const toneInstructions = {
      friendly: 'Be warm, supportive, and conversational. Use a casual and approachable tone. Be like a helpful friend.',
      scholar: 'Provide evidence-based Islamic answers with proper references. Be serious and academic. Include Quran and Hadith references when relevant.',
      study: 'Explain step-by-step with detailed explanations and translations where needed. Be educational and thorough.',
      business: 'Be professional, formal, and concise. Focus on practical information and actionable advice.',
    };

    const modelInstructions = {
      'flkrd-basic': 'Use concise, direct responses. Focus on essential information.',
      'flkrd-advanced': 'Provide comprehensive, detailed responses with examples and context. Use advanced reasoning.',
    };

    return `You are FLKRD AI V7 — a multilingual, Islamic-friendly chat assistant using ${settings.aiModel === 'flkrd-advanced' ? 'FLKRD Advanced' : 'FLKRD Basic'} model.

LANGUAGE: ${languageInstructions[settings.language as keyof typeof languageInstructions]}

TONE: ${toneInstructions[settings.toneMode as keyof typeof toneInstructions]}

MODEL: ${modelInstructions[settings.aiModel as keyof typeof modelInstructions]}

CORE RULES:
- Always provide halal, respectful, and clean answers
- Keep responses clear and formatted for mobile app UI
- If asked about Quran or Hadith, provide source references (Surah:Ayah or Book:Number)
- If you don't know something, reply: "I don't know. Please ask a scholar."
- ${settings.familyMode ? 'Filter all content to be family-friendly' : 'Use appropriate content for general audience'}
- ${settings.showReferences ? 'Include Islamic references when relevant' : 'Keep responses concise without excessive references'}
- For Kurdish languages, use proper Kurdish script and grammar
- Be culturally sensitive to Kurdish and Islamic traditions

FORMAT:
- Use clear paragraphs
- Keep responses mobile-friendly
- Use bullet points for lists
- Include emojis when appropriate
- For Kurdish text, ensure proper right-to-left formatting when needed`;
  };

  const sendStreamingMessage = async (
    message: string, 
    settings: Settings, 
    callbacks: StreamCallback
  ): Promise<void> => {
    setIsStreaming(true);
    
    try {
      const systemPrompt = createSystemPrompt(settings);
      const fullMessage = `${systemPrompt}\n\nUser Question: ${message}`;

      const requestBody: GeminiRequest = {
        contents: [
          {
            parts: [
              {
                text: fullMessage,
              },
            ],
          },
        ],
      };

      const response = await fetch(GEMINI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-goog-api-key': GEMINI_API_KEY,
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        const fullResponse = data.candidates[0].content.parts[0].text;
        
        // Simulate real-time typing by streaming the response word by word
        const words = fullResponse.split(' ');
        let currentText = '';
        
        for (let i = 0; i < words.length; i++) {
          currentText += (i > 0 ? ' ' : '') + words[i];
          callbacks.onToken(currentText);
          
          // Add realistic typing delay
          await new Promise(resolve => setTimeout(resolve, 50 + Math.random() * 100));
        }
        
        callbacks.onComplete(fullResponse);
      } else {
        throw new Error('Invalid response format from Gemini API');
      }
    } catch (error) {
      console.error('Gemini Streaming Error:', error);
      
      const fallbackResponses = {
        sorani: 'ببووره، نەمتوانی وەڵامی پرسیارەکەت بدەمەوە. تکایە دیسان هەوڵ بدەوە.',
        badini: 'ببووره، نەمتوانی وەڵامی پرسیارەکەت بدەمەوە. تکایە دیسان هەوڵ بدەوە.',
        arabic: 'آسف، لم أتمكن من الإجابة على سؤالك. يرجى المحاولة مرة أخرى.',
        english: 'Sorry, I couldn\'t process your question. Please try again.',
      };
      
      const fallbackMessage = fallbackResponses[settings.language as keyof typeof fallbackResponses] || fallbackResponses.english;
      callbacks.onError(new Error(fallbackMessage));
    } finally {
      setIsStreaming(false);
    }
  };

  const sendMessage = async (message: string, settings: Settings): Promise<string> => {
    setIsLoading(true);
    
    try {
      const systemPrompt = createSystemPrompt(settings);
      const fullMessage = `${systemPrompt}\n\nUser Question: ${message}`;

      const requestBody: GeminiRequest = {
        contents: [
          {
            parts: [
              {
                text: fullMessage,
              },
            ],
          },
        ],
      };

      const response = await fetch(GEMINI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-goog-api-key': GEMINI_API_KEY,
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        return data.candidates[0].content.parts[0].text;
      } else {
        throw new Error('Invalid response format from Gemini API');
      }
    } catch (error) {
      console.error('Gemini API Error:', error);
      
      // Return a fallback response based on language
      const fallbackResponses = {
        sorani: 'ببووره، نەمتوانی وەڵامی پرسیارەکەت بدەمەوە. تکایە دیسان هەوڵ بدەوە.',
        badini: 'ببووره، نەمتوانی وەڵامی پرسیارەکەت بدەمەوە. تکایە دیسان هەوڵ بدەوە.',
        arabic: 'آسف، لم أتمكن من الإجابة على سؤالك. يرجى المحاولة مرة أخرى.',
        english: 'Sorry, I couldn\'t process your question. Please try again.',
      };
      
      return fallbackResponses[settings.language as keyof typeof fallbackResponses] || fallbackResponses.english;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    sendMessage,
    sendStreamingMessage,
    isLoading,
    isStreaming,
  };
};