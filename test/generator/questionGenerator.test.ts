import { expect, test, describe, it } from 'vitest'
import { QuestionGenerator } from '../../src/generator'
import * as fs from "fs";

const questionGenerator = new QuestionGenerator();
const total_questions = 6;
const user_prompt = "100 Soal tentang program makan siang gratis indonesia";

test(`generate ${total_questions} questions from prompt "${user_prompt}"`, async () => {
	expect(await questionGenerator.generateFromPrompt({ question_type: "multiple_choice", user_prompt: user_prompt, total_questions: total_questions }).then((generateFromPrompt) => {	
	  console.log(`Generated ${generateFromPrompt.length} questions`);
	  return generateFromPrompt.length
	})).toBe(total_questions);
}, 30000);

const total_questions_1 = 8;
const user_prompt_1 = "Kemerdekaan Indonesia 1945";

test(`generate ${total_questions_1} questions from prompt "${user_prompt_1}"`, async () => {
	expect(await questionGenerator.generateFromPrompt({ question_type: "essay", user_prompt: user_prompt_1, total_questions: total_questions_1 }).then((generateFromPrompt) => {	
	  console.log(`Generated ${generateFromPrompt.length} questions`);
	  return generateFromPrompt.length
	})).toBe(total_questions_1);
}, 30000);

const total_questions_3 = 7;
const content = fs.readFileSync("test/generator/example.txt", "utf-8");

test(`generate questions from document, total questions ${total_questions_3} for query "Jepang"`, async () => {
  expect(await questionGenerator.generateFromDocument({ question_type: "multiple_choice", document_text: content, total_questions: total_questions_3, chunk_size: 500, chunk_overlap: 50, document_query: "Jakarta", top_query: 5}).then((generateFromPrompt) => {	
	console.log(`Generated ${generateFromPrompt.length} questions`);
	return generateFromPrompt.length
  })).lessThanOrEqual(total_questions_3);
}, 30000);

const total_questions_4 = 8;
test(`generate questions from document, total questions ${total_questions_4}`, async () => {
  expect(await questionGenerator.generateFromDocument({ question_type: "multiple_choice", document_text: content, total_questions: total_questions_4, chunk_size: 1000, chunk_overlap: 50 }).then((generateFromPrompt) => {	
	console.log(`Generated ${generateFromPrompt.length} questions`);
	return generateFromPrompt.length
  })).lessThanOrEqual(total_questions_4);
}, 50000);
