import { ChatOpenAI } from "@langchain/openai";
import dotenv from 'dotenv';

dotenv.config();

export const llm = new ChatOpenAI({
  model: "gpt-4o-mini",
  temperature: 0,
});


