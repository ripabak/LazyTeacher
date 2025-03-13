import { InformationList, OutlineList, EssayList, MultipleChoiceList, ShortAnswerList } from "../schemaTypes";
import { llm } from "../config";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { information_list, outline_list } from "../schemas";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";


type ExtractInformationOptions = {
  system_prompt?: string;
  chunk: string;
  max_info: number;
}

type GenerateInformationOptions = {
  system_prompt?: string;
  outline: string;
  max_info: number;
}

type GenerationOutlineOptions = {
  system_prompt?: string;
  user_prompt: string;
  max_outline: number;
}

type SplitTextOptions = {
  text: string;
  chunk_size?: number;
  chunk_overlap?: number;
}

type GenerateQuestionOptions = {
  system_prompt? : string;
  information? : string;
  max_question? : number;
}

export class QuestionGeneratorUtils {

  async extractInformation(options: ExtractInformationOptions): Promise<InformationList> {

	const defaultSystemPrompt = `Extract ${options.max_info} information such as main topic, terminology, key facts, causal relationship if exist from this chunk of document`

	const promptTemplate = ChatPromptTemplate.fromMessages([
	  ["system", options.system_prompt || defaultSystemPrompt],
	  ["user", "\n\n chunk : {chunk}"],
	]);

	const formattedChatPrompt = await promptTemplate.formatMessages({
	  chunk: options.chunk,
	});

	const runLLM = llm.withStructuredOutput(information_list);
	const response = await runLLM.invoke(formattedChatPrompt);

	const parsedResponse = information_list.parse(response);

	return parsedResponse;
  }

  async generateInformation(options: GenerateInformationOptions): Promise<InformationList> {

	const defaultSystemPrompt = `generate ${options.max_info} information such as main topic, terminology, key facts, causal relationship from this outline`

	const promptTemplate = ChatPromptTemplate.fromMessages([
	  ["system", options.system_prompt || defaultSystemPrompt],
	  ["user", "\n\n outline : {chunk}"],
	]);

	const formattedChatPrompt = await promptTemplate.formatMessages({
	  chunk: options.outline,
	});

	const runLLM = llm.withStructuredOutput(information_list);
	const response = await runLLM.invoke(formattedChatPrompt);

	const parsedResponse = information_list.parse(response);

	return parsedResponse;
  }

  async generateOutline(options: GenerationOutlineOptions): Promise<OutlineList> {
	
	const defaultSystemPrompt = `Create max ${options.max_outline} simple short title of outline from this criteria`

	const promptTemplate = ChatPromptTemplate.fromMessages([
	  ["system", options.system_prompt || defaultSystemPrompt],
	  ["user", "\n\n criteria : {criteria}"],
	]);

	const formattedChatPrompt = await promptTemplate.formatMessages({
	  criteria: options.user_prompt,
	});

	const runLLM = llm.withStructuredOutput(outline_list);
	const response = await runLLM.invoke(formattedChatPrompt);

	const parsedResponse = outline_list.parse(response);

	return parsedResponse;
  }

  async splitText(options: SplitTextOptions): Promise<string[]> {
	const textSplitter = new RecursiveCharacterTextSplitter({
	  chunkSize: options.chunk_size,
	  chunkOverlap: options.chunk_overlap,
	});

	const texts = await textSplitter.splitText(options.text);
	console.log("Total text splitted: ", texts.length);

	return texts;
  };

  async generateEssay(options: GenerateQuestionOptions): Promise<EssayList> {
	return { question_answer_list: [] };
  }

  async generateMultipleChoice(options: GenerateQuestionOptions): Promise<MultipleChoiceList> {
	return { multiple_choice_list: [] };
  }

  async generateShortAnswer(options: GenerateQuestionOptions): Promise<ShortAnswerList> {
	return { question_answer_list: [] };
  }

  loadPdf(path: string): void {};
}
