import { InformationList, OutlineList, EssayList, MultipleChoiceList, ShortAnswerList } from "../schema/schemaTypes.js";
import { llm } from "../config.js";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { essay_list, information_list, multiple_choice_list, outline_list, short_answer_list } from "../schema/schemas.js";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";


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
  chunk_size: number;
  chunk_overlap: number;
}

type GenerateQuestionOptions = {
  system_prompt? : string;
  information : string;
  max_question : number;
}

type calculateTotalQuestionsFromPromptOptions = {
	max_info : number;
	max_outline : number;
	max_question : number;
}

type calculateTotalQuestionsFromDocumentOptions = {
	max_question : number;
}

export class QuestionGeneratorUtils {

  async generateInformation(options: GenerateInformationOptions): Promise<InformationList> {

	const defaultSystemPrompt = `generate ${options.max_info} content from this outline in a paragraph`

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
	const defaultSystemPrompt = `Generate ${Math.floor(options.max_question)} essay question from this information`

	const promptTemplate = ChatPromptTemplate.fromMessages([
	  ["system", options.system_prompt || defaultSystemPrompt],
	  ["user", "\n\n information : {information}"],
	]);

	const formattedChatPrompt = await promptTemplate.formatMessages({
	  information: options.information,
	});

	const runLLM = llm.withStructuredOutput(essay_list);
	const response = await runLLM.invoke(formattedChatPrompt);

	const parsedResponse = essay_list.parse(response);

	return parsedResponse;
  }

  async generateMultipleChoice(options: GenerateQuestionOptions): Promise<MultipleChoiceList> {
	const defaultSystemPrompt = `Generate ${Math.floor(options.max_question)} multiple choice question from this information`

	const promptTemplate = ChatPromptTemplate.fromMessages([
	  ["system", options.system_prompt || defaultSystemPrompt],
	  ["user", "\n\n information : {information}"],
	]);

	const formattedChatPrompt = await promptTemplate.formatMessages({
	  information: options.information,
	});

	const runLLM = llm.withStructuredOutput(multiple_choice_list);
	const response = await runLLM.invoke(formattedChatPrompt);

	const parsedResponse = multiple_choice_list.parse(response);

	return parsedResponse;
  }

  async generateShortAnswer(options: GenerateQuestionOptions): Promise<ShortAnswerList> {
	const defaultSystemPrompt = `Generate ${Math.floor(options.max_question)} short answer question from this information`

	const promptTemplate = ChatPromptTemplate.fromMessages([
	  ["system", options.system_prompt || defaultSystemPrompt],
	  ["user", "\n\n information : {information}"],
	]);

	const formattedChatPrompt = await promptTemplate.formatMessages({
	  information: options.information,
	});

	const runLLM = llm.withStructuredOutput(short_answer_list);
	const response = await runLLM.invoke(formattedChatPrompt);

	const parsedResponse = short_answer_list.parse(response);

	return parsedResponse;
  }

  calculateTotalQuestionsFromPrompt(total_questions: number, order: 'outline-info-question' | 'question-outline-info' | 'info-outline-question' = 'outline-info-question'): calculateTotalQuestionsFromPromptOptions {
	let best_factors = [1, 1, total_questions];

	for (let i = 1; i <= Math.cbrt(total_questions); i++) {
	  if (total_questions % i !== 0) continue;
	  for (let j = i; j <= Math.sqrt(total_questions / i); j++) {
		if ((total_questions / i) % j !== 0) continue;

		const k = total_questions / (i * j);
		let factors: number[];

		switch (order) {
		  case 'outline-info-question':
			factors = [i, j, k].sort((a, b) => a - b);
		  break;
		  case 'question-outline-info':
			factors = [i, j, k].sort((a, b) => b - a);
		  break;
		  case 'info-outline-question':
			factors = [i, k, j].sort((a, b) => a - b);
		  break;
		}

		if (
		  Math.abs(factors[0] - factors[1]) + Math.abs(factors[1] - factors[2]) <
		Math.abs(best_factors[0] - best_factors[1]) + Math.abs(best_factors[1] - best_factors[2])
		) {
		  best_factors = factors;
		}
	  }
	}

	return {
	  max_outline: best_factors[0],
	  max_info: best_factors[1],
	  max_question: best_factors[2]
	};
  }

  calculateTotalQuestionsFromDocument(total_questions: number, chunk_total: number): calculateTotalQuestionsFromDocumentOptions {
	const ratio = total_questions / chunk_total;
	if (ratio < 1) {
	  return {
		max_question: 1
	  };
	}

	return {
	  max_question: ratio
	};
  }

  loadPdf(path: string): void {};
}
