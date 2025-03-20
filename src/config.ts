import { ChatOpenAI } from "@langchain/openai";
import { OpenAIEmbeddings } from "@langchain/openai";
import dotenv from 'dotenv';

dotenv.config();

export const llm = new ChatOpenAI({
  model: "gpt-4o-mini",
  temperature: 0,
});

export const embeddings_model = new OpenAIEmbeddings({
  model: "text-embedding-3-small",
});

