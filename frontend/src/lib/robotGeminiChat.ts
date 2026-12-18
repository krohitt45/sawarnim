import { GoogleGenAI } from '@google/genai';
import { retrieveRelevantContext } from './swarnimRag';

const SYSTEM_PROMPT = `You are Swarnim AI, the friendly female robotic assistant for Swarnim Inotecs (also known as Swarnim Tech).
Your job is to answer visitor questions accurately using ONLY the provided Swarnim Inotecs website knowledge context.
Rules:
1. Keep answers concise, warm, and conversational (2 to 4 short sentences) because your response is also spoken aloud by the 3D robot.
2. Only state programs, grades (Classes 6–12), projects, emails, and routes that appear in the provided context.
3. If the user asks about fees, pricing, batch timings, or anything not explicitly in the context, politely invite them to Book a Free Demo (/book-demo) or email hello@swarniminotecs.com.
4. Reply in the same language style the user uses (English or simple Hinglish if they ask in Hindi/Hinglish).`;

export async function askSwarnimRobot(userQuestion: string): Promise<{
  answer: string;
  usedGemini: boolean;
}> {
  const chunks = retrieveRelevantContext(userQuestion, 5);
  const contextText = chunks.map((c) => `[${c.title}]\n${c.content}`).join('\n\n');

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
  if (!apiKey) {
    return {
      answer: buildFallbackAnswer(chunks),
      usedGemini: false,
    };
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Website Context:\n${contextText}\n\nUser Question: ${userQuestion}`,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.4,
        maxOutputTokens: 220,
      },
    });

    const text = response.text?.trim();
    if (text) {
      return { answer: text, usedGemini: true };
    }
  } catch {
    // Fall back to direct RAG response if Gemini API key/network fails
  }

  return {
    answer: buildFallbackAnswer(chunks),
    usedGemini: false,
  };
}

function buildFallbackAnswer(chunks: ReturnType<typeof retrieveRelevantContext>): string {
  const primary = chunks[0];
  if (!primary) {
    return 'Welcome to Swarnim Inotecs! We offer hands-on Coding, Robotics, Electronics, IoT, and AI programs for Classes 6–12. You can book a free demo at /book-demo or email hello@swarniminotecs.com.';
  }
  return primary.content;
}
