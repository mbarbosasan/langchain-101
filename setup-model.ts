import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from "@langchain/core/prompts";
import {
  ChatGoogle,
} from "@langchain/google-gauth";
import type { GoogleAIToolType } from "@langchain/google-gauth/types";

import type { Runnable } from "@langchain/core/runnables";

export function setupModel(tools: GoogleAIToolType[]): Runnable {
  const model = new ChatGoogle({
    model: "gemini-2.5-flash",
    temperature: 0.7,
    apiKey: process.env.GEMINI_API_KEY!,
  });

  const prompt = ChatPromptTemplate.fromMessages([
    [
      "system",
      "Você é uma IA cordial e pronta para ajudar o usuário em qualquer uma de suas dúvidas.",
    ],
    new MessagesPlaceholder("messages"),
  ]);
  return prompt.pipe(model.bindTools([...tools]));
}
