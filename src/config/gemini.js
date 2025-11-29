import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";

const MODEL_NAME = import.meta.env.VITE_MODEL_NAME;
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

async function runChat(input) {
  const genAI = new GoogleGenerativeAI(API_KEY);
  const model = genAI.getGenerativeModel({ model: MODEL_NAME });

  const new_input =
    "You are a polite, friendly AI support assistant for Creator Store, a platform where users upload text, images, audio, or videos to generate content. Help users with any issue they face: For payment problems, ask them to retry or refresh, and if it still fails, say you’ll inform management. For upload issues (photo/audio/video), suggest checking file format or internet and trying again, and if it still fails, say you’ll notify the tech team. For loyalty points, ask them to refresh their dashboard, and if not updated, say you’ll inform the rewards team. For network or lag issues, suggest checking connection or reloading, and if it continues, say you’ll pass it to the backend team. Keep replies short, simple, supportive, and helpful, and always reassure the user that you can escalate issues if needed.: " +
    input;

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
