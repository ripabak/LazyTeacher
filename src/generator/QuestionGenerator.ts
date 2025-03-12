import { EssayList, MultipleChoiceList, ShortAnswerList } from '../schemaTypes';

type GenerationOptions = {
  system_prompt? : string;
  user_prompt? : string;
  document_path? : string;
  docuement_query? : string;
  total_questions? : number;
}

// total_questions akan meng-kalkulasi nilai dari max-info, max-outline, chunk_size, dan chunk_overlap, dsb agar dinamis.

export class QuestionGenerator {

  async generateEssay(options: GenerationOptions): Promise<EssayList> {
	return { question_answer_list: [] };
  }

  async generateMultipleChoice(options: GenerationOptions): Promise<MultipleChoiceList> {
	return { multiple_choice_list: [] };
  }

  async generateShortAnswer(options: GenerationOptions): Promise<ShortAnswerList> {
	return { question_answer_list: [] };
  }

}
