import { IQuestion } from '../interfaces';

export class MultipleChoice implements IQuestion {
  question: string;
  correct_answer: number;
  type: string;
  choices: string[];
  answer: number;
  criteria: string;
  score: number;
  reason: string;

  constructor(question: string, choices: string[], correct_answer: number, answer: number, criteria: string, score: number, reason: string) {
	this.question = question;
	this.correct_answer = correct_answer;
	this.type = 'multiple_choice';
	this.choices = choices;
	this.answer = answer;
	this.criteria = criteria;
	this.score = score;
	this.reason = reason;
  }

  display(): void {
	console.log(`Type: ${this.type}\nQuestion: ${this.question}\nChoices: ${this.choices.join(', ')} \nCorrect Answer: ${this.correct_answer}`);
  }

  evaluate(): void {}
}
