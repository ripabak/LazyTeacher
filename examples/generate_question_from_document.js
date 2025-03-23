import { QuestionGenerator } from 'lazyteacher/generator'
import * as fs from "fs";

const total_questions = 7;
const content = fs.readFileSync("example.txt", "utf-8");

const questionGenerator = new QuestionGenerator();

const question_generated = await questionGenerator.generateFromDocument(
  { 
	question_type: "short_answer",
	document_text: content,		// in string 
	total_questions: total_questions,
	chunk_size: 1000,
	chunk_overlap: 50,
	document_query: "Jakarta",	// query relevant document (optional)
	top_query: 5				// top query relevant (optional)
  }
);

console.dir(question_generated);
