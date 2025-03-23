import { IMultiChoiceEvaluation, IMultipleChoice } from '../interfaces/index.js';

export class MultipleChoice implements IMultipleChoice, IMultiChoiceEvaluation {
  question: string;
  correct_answer: number;
  type: string;
  choices: string[];
  answer?: number;
  score?: number;

  constructor(question: string, choices: string[], correct_answer: number) {
	this.question = question;
	this.correct_answer = correct_answer;
	this.type = 'multiple_choice';
	this.choices = choices;
  }

}
