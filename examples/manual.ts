import { Quiz } from "lazyteacher";
// import { Essay, MultipleChoice, ShortAnswer } from "lazyteacher/src/questions";
//

import { Essay, MultipleChoice, ShortAnswer } from "lazyteacher/questions";	// not works

const quiz = new Quiz();
quiz.addQuestion(new Essay("pertanyaannnyaa", "jawabannyaa"));

const question = new MultipleChoice("pertanyaannnyaa", ["a", "b", "c"], 1);
quiz.addQuestion(question);

quiz.displayAll();
