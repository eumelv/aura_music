
import { GoogleGenAI } from "@google/genai";
import { Track } from '../types';

const getApiKey = (): string => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable not set.");
  }
  return apiKey;
};

export const fetchSongInfo = async (track: Track): Promise<string> => {
    try {
        const ai = new GoogleGenAI({ apiKey: getApiKey() });
        const prompt = `Tell me some interesting facts about the song "${track.title}" by ${track.artist}. Focus on the song's creation, meaning, or impact. Please format the response as clean, readable markdown.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Error fetching song info from Gemini API:", error);
        return "Sorry, I couldn't fetch information for this song right now.";
    }
};
