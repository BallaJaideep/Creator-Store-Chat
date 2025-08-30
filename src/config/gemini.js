import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";

const MODEL_NAME = "gemini-1.5-flash";
const API_KEY = "AIzaSyDGAgXTcRc33txhBX6zJbwCbLMCk-8W66o";   

async function runChat(input) {
  const genAI = new GoogleGenerativeAI(API_KEY);
  const model = genAI.getGenerativeModel({ model: MODEL_NAME });
  const new_input = "You are an AI chatbot assistant for a platform called Narrify, which converts text into videos for better understanding. Help users with their issues based on the page they are on: For login or register problems, tell them to try reloading the page, and if the issue continues, say you will inform management. For summarization problems, ask them to try summarizing properly again, and if it still fails, inform management. For video generation issues, ask them to try regenerating the video, and if it doesn’t work, inform management. For personalized summary (student or researcher) issues, tell them to choose the correct role for better results, and if the issue persists, inform management. Always stay polite, short, and supportive: "+input;

  const generationConfig = {
    temperature: 0.9,
    topK: 1,
    topP: 1,
    maxOutputTokens: 2048,
  };

  const safetySettings = [
    {
      category: HarmCategory.HARM_CATEGORY_HARASSMENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
  ];

  const chat = model.startChat({
    generationConfig,
    safetySettings,
    history: [], 
  });

  const result = await chat.sendMessage(new_input);
  const response = result.response;
  console.log(response.text());
  return response.text();
}

export default runChat;