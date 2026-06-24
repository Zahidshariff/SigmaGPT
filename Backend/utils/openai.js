import "dotenv/config";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
  defaultHeaders: {
    "HTTP-Referer": "http://localhost:5173",
    "X-Title": "SigmaGPT"
  }
});

const getOpenAIAPIResponse = async (message) => {
  try {
    const completion = await client.chat.completions.create({
  model: "meta-llama/llama-3.1-8b-instruct",
  messages: [
    {
      role: "user",
      content: message
    }
  ]
});

    return completion.choices[0].message.content;
  } catch (err) {
    console.error("OpenRouter Error:", err);
    return "OpenRouter API Error";
  }
};

export default getOpenAIAPIResponse;