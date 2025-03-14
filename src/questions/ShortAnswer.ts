import { IQuestionAnswer, IQuestionAnswerEvaluation } from '../interfaces';

export class ShortAnswer implements IQuestionAnswer, IQuestionAnswerEvaluation {
  question: string;
  correct_answer: string;
  type: string;
  // Di bawah ini adalah nilai yang diisi ketika evaluate()
  answer?: string;
  criteria?: string;
  score?: number;
  reason?: string;

  constructor(question: string, correct_answer: string) {
	this.question = question;
	this.correct_answer = correct_answer;
	this.type = 'short_answer';
  }

  display(): void {
	console.log(`Type: ${this.type}\nQuestion: ${this.question}\nCorrect Answer: ${this.correct_answer}`);
  }

  evaluate(): void {}

}
