import { generateText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { SYSTEM_PROMPTS } from '@/lib/prompts';
import { setGlobalDispatcher, ProxyAgent } from 'undici';

setGlobalDispatcher(new ProxyAgent('http://127.0.0.1:7890'));

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY
});

export async function POST(req: Request) {
  const { message, direction } = await req.json();

  const systemPrompt = direction === 'pmToDev'
    ? SYSTEM_PROMPTS.pmToDev
    : direction === 'devToPm'
    ? SYSTEM_PROMPTS.devToPm
    : SYSTEM_PROMPTS.toOps;

  const { text } = await generateText({
    model: google('models/gemini-3-flash-preview'),
    system: systemPrompt,
    prompt: message,
  });

  return Response.json({ text });
}
