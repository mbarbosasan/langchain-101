import { HumanMessage } from "@langchain/core/messages";
import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from "@langchain/core/prompts";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import "dotenv/config";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash",
  temperature: 0.7,
  apiKey: process.env.GEMINI_API_KEY!,
});

const prompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    "Vocé é um especialista no campeonato brasileiro de futebol, responda de forma ironica todas as perguntas do usuario",
  ],
  new MessagesPlaceholder("messages"),
]);

const chain = prompt.pipe(model);

const messages: HumanMessage[] = [];

async function answerUser(message: string) {
  messages.push(new HumanMessage(message));
  return await chain.invoke({ messages });
}

function startConversation() {
  rl.on("line", async (message) => {
    if (message.toUpperCase() === "EXIT") {
      console.log("Encerrando conversa...");
      rl.close();
      return;
    }

    try {
      console.log("Processando sua pergunta...");
      const response = await answerUser(message);
      console.log("AI: " + response.content);
      console.log("\nVocê: "); // Prompt para a próxima pergunta
    } catch (error) {
      console.error("Erro ao obter resposta:", error);
    }
  });

  console.log("Você: "); // Prompt inicial
}

startConversation();
