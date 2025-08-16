import { HumanMessage } from "@langchain/core/messages";
import "dotenv/config";
import readline from "readline";
import { setupModel } from "./setup-model.js";
import {
  addTool,
  answerToEverything,
  subtractTool,
  weatherInFortaleza,
} from "./tools.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const chain = setupModel([
  addTool,
  subtractTool,
  weatherInFortaleza,
  answerToEverything,
]);

const messages: HumanMessage[] = [];

const toolsByName = {
  add: addTool,
  subtractTool: subtractTool,
  weather: weatherInFortaleza,
  answer: answerToEverything,
};

async function answerUser(message: string) {
  messages.push(new HumanMessage(message));
  const response = await chain.invoke({ messages });
  if (response.tool_calls && response.tool_calls.length) {
    for (const toolCall of response.tool_calls) {
      // @ts-expect-error
      const selectedTool = toolsByName[toolCall.name];
      const toolResponse = await selectedTool.invoke(toolCall);
      messages.push(toolResponse);
      return await chain.invoke({ messages });
    }
  } else {
    return response;
  }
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
      console.log("AI: " + response!.content);
      console.log("\nVocê: ");
    } catch (error) {
      console.error("Erro ao obter resposta:", error);
    }
  });

  console.log("Você: ");
}

startConversation();
