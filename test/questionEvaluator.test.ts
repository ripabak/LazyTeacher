import { expect, test, describe, it } from 'vitest'
import { QuestionEvaluator } from '../src/evaluator/QuestionEvaluator';
import * as fs from "fs";
import { Essay, MultipleChoice, ShortAnswer } from '../src/questions';

const questionEvaluator = new QuestionEvaluator();

test(`evaluate multiple_choice question, correct test!`, async () => {
	expect(await questionEvaluator.evaluate(new MultipleChoice("question", ["answer", "correct_answer"], 1), 1).then((evaluate) => {
	  console.log(evaluate);
	  return evaluate.score
	})).toEqual(10); // 10 mean correct, highest score
}, 1000);


test(`evaluate multiple_choice question, incorrect test!`, async () => {
	expect(await questionEvaluator.evaluate(new MultipleChoice("question", ["answer", "correct_answer"], 1), 0).then((evaluate) => {
	  console.log(evaluate);
	  return evaluate.score
	})).toEqual(0); // 0 mean incorrect
}, 1000);

test(`evaluate short_answer question, correct test without correct answer specify!`, async () => {
	expect(await questionEvaluator.evaluate(new ShortAnswer("What is the capital of France?"), "pharis", "one letter typo is still accepted").then((evaluate) => {
	  console.log(evaluate);
	  return evaluate.score
	})).toEqual(10); // 10 mean correct
}, 10000);

test(`evaluate short_answer question, incorrect test with no answer!`, async () => {
	expect(await questionEvaluator.evaluate(new ShortAnswer("question", "correct_answer"), "").then((evaluate) => {
	  console.log(evaluate);
	  return evaluate.score
	})).toEqual(0); // 0 mean correct
}, 10000);

test(`evaluate essay question, half correct test!`, async () => {
	expect(await questionEvaluator.evaluate(new Essay("question", "correct_answer"), "correct", "if not match fully, give half of score").then((evaluate) => {
	  console.log(evaluate);
	  return evaluate.score
	})).toEqual(5); // 5 mean correct
}, 10000);
