import { IQuestionAnswer, IQuestionAnswerEvaluation } from '../interfaces/index.js';

export class Essay implements IQuestionAnswer, IQuestionAnswerEvaluation {
  question: string;
  correct_answer?: string;
  type: string;
  answer?: string;
  criteria?: string;
  score?: number;
  reason?: string;

  constructor(question: string, correct_answer: string) {
	this.question = question;
	this.correct_answer = correct_answer;
	this.type = 'essay';
  }

}
