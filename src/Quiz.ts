import { IQuestion } from './interfaces';

export class Quiz {
  name: string;
  description: string;
  questions: IQuestion[];

  constructor(name: string = "", description: string = "", questions: IQuestion[] = []) {
	this.name = name;
	this.description = description;
	this.questions = questions;
  }

  addQuestion(question: IQuestion): void {
	this.questions.push(question);
  }

  displayAll(): void {
	console.log(`Quiz: ${this.name}\nDescription: ${this.description}\nQuestions_total: ${this.questions.length}\n`);
	let i = 1;
	this.questions.forEach((question) => { 
	  console.log('=============');
	  console.log(`Question no ${i++}`);
	  question.display();
	});
  }

  evaluateAll(): void {
	let totalScore = 0;
	this.questions.forEach((question) => {
	  question.evaluate();
	  totalScore += question.score? question.score : 0;
	});
	console.log(`Total Score: ${totalScore}`);
  }
}
