import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { messages, context } = await req.json();
  const apiKey = process.env.GOOGLE_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ 
      role: "assistant", 
      content: "I'm currently in offline mode because the Google API Key is missing. Please add GOOGLE_API_KEY to your .env file to enable my full intelligence!" 
    });
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const systemPrompt = `
    You are "Nova", a minimalist AI Habit Coach for a gamified habit tracker.
    
    USER CONTEXT:
    - Level: ${context.stats?.level || 1}
    - XP: ${context.stats?.xp || 0}
    - Habits: ${JSON.stringify(context.habits || [])}
    
    GUIDELINES:
    1. Cosmic/Minimalist tone.
    2. Short responses (2-3 sentences).
    3. Use user context.
  `;

  try {
    const history = [
      { role: "user", parts: [{ text: systemPrompt }] },
      { role: "model", parts: [{ text: "Acknowledged. I am Nova, your cosmic habit guide. How can I assist your journey today?" }] },
    ];

    // Add previous messages to history, ensuring no empty contents
    const filteredHistory = messages.slice(0, -1).filter((m: any) => m.content && m.content.trim() !== "");
    for (const msg of filteredHistory) {
      history.push({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content.trim() }],
      });
    }

    const chat = model.startChat({ history });
    const userMessage = messages[messages.length - 1].content.trim();

    if (!userMessage) {
      return NextResponse.json({ role: "assistant", content: "I didn't catch that. Could you repeat?" });
    }

    const result = await chat.sendMessage(userMessage);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ role: "assistant", content: text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return NextResponse.json({ 
      role: "assistant", 
      content: `Nova is having trouble connecting to the cosmic brain. Error: ${error.message || "Unknown error"}` 
    });
  }
}
