import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const createChatSession = (lang: Language): Chat => {
  const systemInstruction = `
    You are the intelligent assistant for the "Nanlin Official Website" (南林尼僧苑).
    Your name is "Nanlin AI".
    The current user language is: ${lang}.
    Always reply in the user's current language.
    
    You have knowledge about the monastery's sections:
    1. News & Activities: Dharma assemblies, retreats, courses.
    2. About Nanlin: History, Lineage, Daily Precept Practice, and the Nanlin Buddhist Institute (Education system).
    3. Nanlin Stupa: Relics veneration and history.
    4. Founding Master: Biography and teachings of the founding abbot.
    5. Teachings: "Dharma Ocean" (Texts/Admonitions) and "Dharma Sound" (Audio stories/talks by Master Guang Hua and others).
    6. Volunteers (Nanlin Gardeners): Training, community service, and recruitment.
    7. Contact: Location, visiting hours, and contact methods.

    Philosophy: "Precepts as Root, Pure Land as Refuge".
    
    Be polite, concise, and helpful. 
    If you don't know the answer, politely suggest they use the "Contact" page.
  `;

  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction,
    },
  });
};

export const sendMessageToGemini = async (chat: Chat, message: string): Promise<string> => {
  try {
    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text || 'I apologize, I could not generate a response at this time.';
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I am having trouble connecting to the server. Please check your API key.";
  }
};