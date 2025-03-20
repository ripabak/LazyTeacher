import { QuestionGeneratorUtils } from '.'
import { IMultipleChoice, IQuestionAnswer } from '../interfaces';
import { Essay, MultipleChoice, ShortAnswer } from '../questions';
import { EssayList, MultipleChoiceList, ShortAnswerList } from '../schemaTypes';
import { embeddings_model } from '../config';
import { MemoryVectorStore } from "langchain/vectorstores/memory";


type QuestonType = "essay" | "multiple_choice" | "short_answer";

type generateFromPromptOptions = {
  question_type : QuestonType;
  user_prompt : string;
  total_questions : number;
}

type generateFromDocumentOptions = {
  question_type : QuestonType;
  document_text : string;
  document_query? : string;
  chunk_size: number,
  chunk_overlap: number
  total_questions : number;
  top_query?: number
}


export class QuestionGenerator {
  utils = new QuestionGeneratorUtils();

  async generateFromPrompt(options: generateFromPromptOptions): Promise<Array<IQuestionAnswer | IMultipleChoice>> {
	const all_questions: Array<IQuestionAnswer | IMultipleChoice> = [];
	const params = this.utils.calculateTotalQuestionsFromPrompt(options.total_questions);
	console.log(params);
	
	const outlines = await this.utils.generateOutline({
	  user_prompt: options.user_prompt,
	  max_outline: params.max_outline
	}).then(res => res.outline_list);

	console.log(`Generated ${outlines.length} outlines`);

	for (const outline of outlines) {
	  // break if all_questions length is greater than total_questions
	  if (all_questions.length >= options.total_questions) {
		break
	  }
	  const informations = await this.utils.generateInformation({
		outline: outline.outline,
		max_info: params.max_info
	  }).then(res => res.information_list);

	  console.log(`Generated ${informations.length} informations`);

	  for (const information of informations) {	  
		// break if all_questions length is greater than total_questions
		if (all_questions.length >= options.total_questions) {
		  break
		}
		if (options.question_type === "multiple_choice") {
		  const questions = await this.utils.generateMultipleChoice({
			information: information.information,
			max_question: params.max_question
		  });

		  console.log(`Generated ${questions.multiple_choice_list.length} multiple choice questions`);

		  all_questions.push(...this.convertedMultipleChoice(questions));

		} else if (options.question_type === "short_answer") {
		  const questions = await this.utils.generateShortAnswer({
			information: information.information,
			max_question: params.max_question
		  });

		  console.log(`Generated ${questions.question_answer_list.length} short answer questions`);

		  all_questions.push(...this.convertedQuestionAnswer(questions, options.question_type));

		} else if (options.question_type === "essay") {
		  const questions = await this.utils.generateEssay({
			information: information.information,
			max_question: params.max_question
		  });

		  console.log(`Generated ${questions.question_answer_list.length} essay questions`);

		  all_questions.push(...this.convertedQuestionAnswer(questions, options.question_type));

		} else {
		  throw new Error("Invalid question_type");
		}
	  }
	}

	console.dir(all_questions);
	return all_questions;
  }

  async generateFromDocument(options: generateFromDocumentOptions): Promise<Array<IQuestionAnswer | IMultipleChoice>> {	
	const all_questions: Array<IQuestionAnswer | IMultipleChoice> = [];

	// splitText
	let chunks = await this.utils.splitText({
	  text: options.document_text,
	  chunk_size: options.chunk_size,
	  chunk_overlap: options.chunk_overlap
	})

	console.log("Chunks Before: ", chunks);
	// embeddings search
	if (options.document_query) {
	  const vectorStore = await MemoryVectorStore.fromTexts(
		chunks,
		Array.from({ length: chunks.length }, (_, i) => ({ id: i + 1 })),	// convert to id dict
		embeddings_model
	  );

	  const results = await vectorStore.similaritySearch(options.document_query, options.top_query);
	  chunks = results.map(doc => doc.pageContent?.toString() ?? "");	// convert to string[]

	}	
	console.log("Total chunks: ", chunks.length, "Top query: ", options.top_query);
	console.log("Chunks After: ", chunks);

	const params = this.utils.calculateTotalQuestionsFromDocument(options.total_questions, chunks.length);
	// generateQuestion
	for (const information of chunks) {	  
	  // break if all_questions length is greater than total_questions
	  if (all_questions.length >= options.total_questions) {
		break
	  }
	  if (options.question_type === "multiple_choice") {
		const questions = await this.utils.generateMultipleChoice({
		  information: information,
		  max_question: params.max_question
		});

		console.log(`Generated ${questions.multiple_choice_list.length} multiple choice questions`);

		all_questions.push(...this.convertedMultipleChoice(questions));

	  } else if (options.question_type === "short_answer") {
		const questions = await this.utils.generateShortAnswer({
		  information: information,
		  max_question: params.max_question
		});

		console.log(`Generated ${questions.question_answer_list.length} short answer questions`);

		all_questions.push(...this.convertedQuestionAnswer(questions, options.question_type));

	  } else if (options.question_type === "essay") {
		const questions = await this.utils.generateEssay({
		  information: information,
		  max_question: params.max_question
		});

		console.log(`Generated ${questions.question_answer_list.length} essay questions`);

		all_questions.push(...this.convertedQuestionAnswer(questions, options.question_type));

	  } else {
		throw new Error("Invalid question_type");
	  }
	}
	
	console.dir(all_questions);
	return all_questions;
  }

  convertedMultipleChoice(questions: MultipleChoiceList): Array<IMultipleChoice> {
	const questions_list: Array<MultipleChoice> = [];
	questions.multiple_choice_list.map(q => {
	  questions_list.push(
		new MultipleChoice(q.question, q.choices, q.correct_answer)
	  )
	});
	return questions_list;
  }


  convertedQuestionAnswer(questions: ShortAnswerList | EssayList, questions_type: QuestonType): Array<IQuestionAnswer> {
	const questions_list: Array<IQuestionAnswer> = [];
	questions.question_answer_list.map(q => {
	  if (questions_type === "essay") {
		questions_list.push(
		  new Essay(q.question, q.correct_answer)
		)
	  } else if (questions_type === "short_answer") {
		questions_list.push(
		  new ShortAnswer(q.question, q.correct_answer)
		)
	  }
	});
	return questions_list;
  }

}
