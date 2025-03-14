import { expect, test, describe, it } from 'vitest'
import { QuestionGenerator } from '../../src/generator'

const questionGenerator = new QuestionGenerator();
const total_questions = 2;

test(`generate questions from prompt`, async () => {
	expect(await questionGenerator.generateFromPrompt({ question_type: "multiple_choice", user_prompt: "Brainrot Tiktok", total_questions: total_questions }).then((generateFromPrompt) => {	
	  console.log(`Generated ${generateFromPrompt.length} questions`);
	  return generateFromPrompt.length
	})).toBe(total_questions);
}, 10000);

