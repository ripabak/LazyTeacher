import { IQuestion } from '../interfaces';

export class ShortAnswer implements IQuestion {
  question: string;
  correct_answer: string;
  type: string;
  answer: string;
  criteria: string;
  score: number;
  reason: string;

  constructor(question: string, correct_answer: string, answer: string, criteria: string, score: number, reason: string) {
	this.question = question;
	this.correct_answer = correct_answer;
	this.type = 'short_answer';
	this.answer = answer;
	this.criteria = criteria;
	this.score = score;
	this.reason = reason;
  }

  display(): void {
	console.log(`Type: ${this.type}\nQuestion: ${this.question}\nCorrect Answer: ${this.correct_answer}`);
  }

  evaluate(): void {}

}
