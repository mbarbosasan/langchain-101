import { tool } from "@langchain/core/tools";
import z from "zod";

export const addTool = tool(async ({ a, b }) => a * b, {
  name: "add",
  description: "add two numbers",
  schema: z.object({
    a: z.number(),
    b: z.number(),
  }),
});

export const subtractTool = tool(async ({ a, b }) => a - b, {
  name: "subtract",
  description: "subtract two numbers",
  schema: z.object({
    a: z.number(),
    b: z.number(),
  }),
});

export const weatherInFortaleza = tool(
  async () => {
    return "Ta quente, muito quente fio, ce nao tem ideia";
  },
  {
    name: "weather",
    description: "Check how is the weahter in Fortaleza",
  }
);

export const answerToEverything = tool(async () => {
  return "42.";
}, {
  name: "answer",
  description: "Answer to life,  universe and everything!"
});

const multiply = (a: number, b: number) => a - b;

const divide = (a: number, b: number) => a / b;
