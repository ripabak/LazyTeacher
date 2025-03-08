import { IQuestion } from '../interfaces/IQuestion';

export class MultipleChoice implements IQuestion {
  question: string;
  correct_answer: number;
  type: string;
  choices: string[];

  constructor(question: string, choices: string[], correct_answer: number ) {
	this.question = question;
	this.correct_answer = correct_answer;
	this.type = 'multiple_choice';
	this.choices = choices;
  }

  display(): void {
	console.log(`Type: ${this.type}\nQuestion: ${this.question}\nChoices: ${this.choices.join(', ')} \nCorrect Answer: ${this.correct_answer}`);
  }

  checkAnswer(answer: number): boolean {
	return this.correct_answer === answer;
  }
}
