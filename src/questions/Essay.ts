import { IQuestion } from '../interfaces/IQuestion';

export class Essay implements IQuestion {
  question: string;
  correct_answer: string;
  type: string;

  constructor(question: string, correct_answer: string) {
	this.question = question;
	this.correct_answer = correct_answer;
	this.type = 'essay';
  }

  display(): void {
	console.log(`Type: ${this.type}\nQuestion: ${this.question}\nCorrect Answer: ${this.correct_answer}`);
  }

  checkAnswer(answer: string): boolean {
	return this.correct_answer === answer;
  }
}
