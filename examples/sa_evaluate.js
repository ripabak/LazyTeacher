import { ShortAnswer } from "lazyteacher/questions";
import { QuestionEvaluator } from "lazyteacher/evaluator";

const short_answer = new ShortAnswer(
	"What is the capital of France?",	// question
	"Paris"								// correct answer, optional
)

const evaluator = new QuestionEvaluator();
// llm evaluator will only execute when the answer is not same as correct answer
const evaluation = await evaluator.evaluate(
  short_answer, 	// question
  "the capital of france is paris"	// user answer
);	 

console.log(evaluation);

// evaluate with criteria
const evaluation_with_criteria = await evaluator.evaluate(
  short_answer,	// question
  "pharis",		// user answer
  "one letter typo is still acceptable as correct"	// criteria
);	

console.log(evaluation_with_criteria);
