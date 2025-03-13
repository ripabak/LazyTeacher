import { QuestionGeneratorUtils } from '.'


type QuestonType = "essay" | "multiple_choice" | "short_answer";

type generateFromPromptOptions = {
  question_type? : QuestonType;
  user_prompt? : string;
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

  generateFromPrompt(options: generateFromPromptOptions) {}

  generateFromDocument(options: generateFromDocumentOptions) {}

}
