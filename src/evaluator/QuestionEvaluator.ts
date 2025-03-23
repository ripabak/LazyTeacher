import { MultipleChoice, ShortAnswer, Essay } from '../questions/index.js';
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { llm } from "../config.js";
import { question_answer_evaluation } from '../schema/schemas.js';
import { QuestionAnswerEvaluation } from "../schema/schemaTypes.js";
import { lchown } from 'fs';

type questionType = MultipleChoice | ShortAnswer | Essay;
type questionAnswerType = ShortAnswer | Essay;

export class QuestionEvaluator {
	low_score: number = 0;
	high_score: number = 10;

  async evaluate(question: questionType, answer: any, criteria?: string): Promise<questionType> {
    if (question instanceof MultipleChoice) {
	  question.answer = answer;
	  question.score = answer === question.correct_answer ? this.high_score : this.low_score;
	  return question;
    } 
	else if (question instanceof ShortAnswer) {
	  question.answer = answer;
	  question.criteria = criteria;
	  const evaluation = await this.llmEvaluate(question);
	  question.score = evaluation.score;
	  question.reason = evaluation.reason;
	  return question;
	}
    else if (question instanceof Essay) {
	  question.answer = answer;
	  question.criteria = criteria;
	  const evaluation = await this.llmEvaluate(question);
	  question.score = evaluation.score;
	  question.reason = evaluation.reason;
	  return question;
    }
    throw new Error("Unknown question type");
  }

  // make sure answer has a value before run this method
  async llmEvaluate(question: questionAnswerType): Promise<QuestionAnswerEvaluation> {
	let defaultSystemPrompt = `Evaluate the answer to this question, give short reason and then score (${this.low_score}-${this.high_score}).`

	const userPromptParts = [`\n\nquestion : '{question}'`, `user answer : '{user_answer}'`];

	if (question.correct_answer) {
		userPromptParts.push(`correct answer : '{correct_answer}'`);
	}
	if (question.criteria) {
		userPromptParts.push(`criteria : '{criteria}'`);
	}

	const promptTemplate = ChatPromptTemplate.fromMessages([
	  ["system", defaultSystemPrompt],
	  ["user", userPromptParts.join('\n')],
	]);

	const formattedChatPrompt = await promptTemplate.formatMessages({
	  question: question.question,
	  correct_answer: question.correct_answer,
	  user_answer: question.answer,
	  criteria: question.criteria
	});

	const runLLM = llm.withStructuredOutput(question_answer_evaluation);
	const response = await runLLM.invoke(formattedChatPrompt);

	const parsedResponse = question_answer_evaluation.parse(response);

	return parsedResponse;
  }

}
