import { IMultipleChoice, IMultiChoiceEvaluation } from '../interfaces';

export class MultipleChoice implements IMultipleChoice, IMultiChoiceEvaluation {
  question: string;
  correct_answer: number;
  type: string;
  choices: string[];
  // Di bawah ini adalah nilai yang diisi ketika evaluate()
  answer?: number;
  score?: number;

  constructor(question: string, choices: string[], correct_answer: number) {
	this.question = question;
	this.correct_answer = correct_answer;
	this.type = 'multiple_choice';
	this.choices = choices;
  }

  display(): void {
	console.log(`Type: ${this.type}\nQuestion: ${this.question}\nChoices: ${this.choices.join(', ')} \nCorrect Answer: ${this.correct_answer}`);
  }

  evaluate(): void {}
}
