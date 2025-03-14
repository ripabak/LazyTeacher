import { QuestionGeneratorUtils } from '.'
import { IMultipleChoice, IQuestionAnswer } from '../interfaces';
import { Essay, MultipleChoice, ShortAnswer } from '../questions';
import { EssayList, MultipleChoiceList, ShortAnswerList } from '../schemaTypes';


type QuestonType = "essay" | "multiple_choice" | "short_answer";

type generateFromPromptOptions = {
  question_type : QuestonType;
  user_prompt : string;
  total_questions? : number;
}

type generateFromDocumentOptions = {
  question_type? : QuestonType;
  document_path? : string;
  docuement_query? : string;
  total_questions? : number;
}

// total_questions akan meng-kalkulasi nilai dari max-info, max-outline, chunk_size, dan chunk_overlap, dsb agar dinamis.

export class QuestionGenerator {
  utils = new QuestionGeneratorUtils();

  async generateFromPrompt(options: generateFromPromptOptions): Promise<Array<IQuestionAnswer | IMultipleChoice>> {
	const all_questions: Array<IQuestionAnswer | IMultipleChoice> = [];
	
	const outlines = await this.utils.generateOutline({
	  user_prompt: options.user_prompt,
	  max_outline: 2
	}).then(res => res.outline_list);

	console.log(`Generated ${outlines.length} outlines`);

	for (const outline of outlines) {
	  const informations = await this.utils.generateInformation({
		outline: outline.outline,
		max_info: 2
	  }).then(res => res.information_list);

	  console.log(`Generated ${informations.length} informations`);

	  for (const information of informations) {	  
		if (options.question_type === "multiple_choice") {
		  const questions = await this.utils.generateMultipleChoice({
			information: information.information,
			max_question: 2
		  });

		  console.log(`Generated ${questions.multiple_choice_list.length} multiple choice questions`);

		  all_questions.push(...this.convertedMultipleChoice(questions));

		} else if (options.question_type === "short_answer") {
		  const questions = await this.utils.generateShortAnswer({
			information: information.information,
			max_question: 2
		  });

		  console.log(`Generated ${questions.question_answer_list.length} short answer questions`);

		  all_questions.push(...this.convertedQuestionAnswer(questions, options.question_type));

		} else if (options.question_type === "essay") {
		  const questions = await this.utils.generateEssay({
			information: information.information,
			max_question: 2
		  });

		  console.log(`Generated ${questions.question_answer_list.length} essay questions`);

		  all_questions.push(...this.convertedQuestionAnswer(questions, options.question_type));

		} else {
		  throw new Error("Invalid question_type");
		}
	  }
	}

	return all_questions;
  }

  generateFromDocument(options: generateFromDocumentOptions) {}

  convertedMultipleChoice(questions: MultipleChoiceList): Array<IMultipleChoice> {
	const questions_list: Array<MultipleChoice> = [];
	questions.multiple_choice_list.map(q => {
	  questions_list.push(
		new MultipleChoice(q.question, q.choices, q.correct_answer)
	  )
	});
	return questions_list;
  }


  convertedQuestionAnswer(questions: ShortAnswerList | EssayList, questions_type: QuestonType): Array<IQuestionAnswer> {
	const questions_list: Array<IQuestionAnswer> = [];
	questions.question_answer_list.map(q => {
	  if (questions_type === "essay") {
		questions_list.push(
		  new Essay(q.question, q.correct_answer)
		)
	  } else if (questions_type === "short_answer") {
		questions_list.push(
		  new ShortAnswer(q.question, q.correct_answer)
		)
	  }
	});
	return questions_list;
  }

}
