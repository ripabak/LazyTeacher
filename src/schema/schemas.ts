import { z } from 'zod';

const information = z.object({
  information: z.string().describe("Information extracted from the chunk"),
});

const essay =  z.object({
  question: z.string().describe("Essay Question extracted from the chunk"),
  correct_answer: z.string().describe("Correct Answer extracted from the chunk"),
});

const short_answer =  z.object({
  question: z.string().describe("Short Answer Question extracted from the chunk"),
  correct_answer: z.string().describe("Correct Answer extracted from the chunk"),
});

const multiple_choice = z.object({
  question: z.string().describe("Multiple Choice Question extracted from the chunk"),
  choices: z.array(z.string().describe("Choices extracted from the chunk")),
  correct_answer: z.number().describe("Answer based on the choices index starting from 0"),
});

const outline = z.object({
  outline: z.string(),
});

export const question_answer_evaluation = z.object({
  reason: z.string().describe("Explain reason for score"),
  score: z.number().describe("Score of the answer"),
});

// list of the above objects
//
export const essay_list = z.object({
  question_answer_list: z.array(essay),
});

export const short_answer_list = z.object({
  question_answer_list: z.array(short_answer),
});

export const multiple_choice_list = z.object({
	multiple_choice_list: z.array(multiple_choice),
});

export const information_list = z.object({
  information_list: z.array(information),
});

export const outline_list = z.object({
	outline_list: z.array(outline),
});


