import { MultipleChoice, ShortAnswer, Essay } from '../questions';
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { llm } from "../config";
import { question_answer_evaluation } from '../schema/schemas';
import { QuestionAnswerEvaluation } from "../schema/schemaTypes";

type questionType = MultipleChoice | ShortAnswer | Essay;

export class QuestionEvaluator {

  async evaluate(question: questionType, answer: any, criteria?: string): Promise<questionType> {
	const low_score = 0;
	const high_score = 10;
    if (question instanceof MultipleChoice) {
	  question.answer = answer;
	  question.score = answer === question.correct_answer ? high_score : low_score;
	  return question;
    } 
	else if (question instanceof ShortAnswer) {
	  const evaluation = await this.llmEvaluate(question.question, question.correct_answer, answer, criteria);
	  question.answer = answer;
	  question.score = evaluation.score;
	  question.reason = evaluation.reason;
	  return question;
	}
    else if (question instanceof Essay) {
	  const evaluation = await this.llmEvaluate(question.question, question.correct_answer, answer, criteria);
	  question.answer = answer;
	  question.score = evaluation.score;
	  question.reason = evaluation.reason;
	  return question;
    }
    throw new Error("Unknown question type");
  }

  // make sure answer has a value before run this method
  async llmEvaluate(question: string, correct_answer: string, answer: string, criteria?: string): Promise<QuestionAnswerEvaluation> {
	let defaultSystemPrompt = `Evaluate the answer to this question, give the score (1-10) and reason, compare correct answers and user answers `
	if (criteria) {
	  defaultSystemPrompt = defaultSystemPrompt + ` based on the following criteria: ${criteria}`
	}

	const promptTemplate = ChatPromptTemplate.fromMessages([
	  ["system", defaultSystemPrompt],
	  ["user", "\n\n question : {question}\n correct_answer : {correct_answer}\n user_answer : {answer}"],
	]);

	const formattedChatPrompt = await promptTemplate.formatMessages({
	  question: question,
	  correct_answer: correct_answer,
	  answer: answer,
	});

	const runLLM = llm.withStructuredOutput(question_answer_evaluation);
	const response = await runLLM.invoke(formattedChatPrompt);

	const parsedResponse = question_answer_evaluation.parse(response);

	return parsedResponse;
  }

}
