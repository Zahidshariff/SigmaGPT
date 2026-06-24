import Groq from "groq-sdk";
import "dotenv/config";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

try {
  const chat = await groq.chat.completions.create({
    messages: [{ role: "user", content: "Hello" }],
    model: "llama-3.1-8b-instant",
  });

  console.log(chat.choices[0].message.content);
} catch (err) {
  console.error(err);
}