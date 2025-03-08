import { IQuestion } from './interfaces/IQuestion';

export class Quiz {
  name: string;
  description: string;
  questions: IQuestion[] = [];

  constructor(name: string = "", description: string = "", questions: IQuestion[] = []) {
	this.name = name;
	this.description = description;
	this.questions = questions;
  }

  generateFromDocument(): void {}
  generateFromPrompt(prompt: string): void {}

  addQuestion(question: IQuestion): void {
	this.questions.push(question);
  }
  displayAll(): void {
	console.log(`Quiz: ${this.name}\nDescription: ${this.description}`);
	console.log('Questions:\n');
	this.questions.forEach((question) => question.display());
  }
}
