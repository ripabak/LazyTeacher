import { MultipleChoice } from "lazyteacher/questions";
import { QuestionEvaluator } from "lazyteacher/evaluator";

const multi_choice = new MultipleChoice(
  "What is the capital of France?",	// question
  ["Paris", "London", "Berlin"],	// options
  0									// correct answer
);

const evaluator = new QuestionEvaluator();
const evaluation = await evaluator.evaluate(multi_choice, 1);	// it will return score=0 because the answer is same as correct answer, no llm evaluation required for multi choice question evaluation

console.log(evaluation);
