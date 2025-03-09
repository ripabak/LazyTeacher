import { EssayList, MultipleChoiceList, ShortAnswerList } from '../schemaTypes';

class QuestionGenerator {
  essay_system_prompt: string;
  multiple_choice_system_prompt: string;
  short_answer_system_prompt: string;

  constructor(essay_system_prompt: string, multiple_choice_system_prompt: string, short_answer_system_prompt: string) {
	this.essay_system_prompt = essay_system_prompt;
	this.multiple_choice_system_prompt = multiple_choice_system_prompt;
	this.short_answer_system_prompt = short_answer_system_prompt;
  }

  async generateEssay(): Promise<EssayList> {
	return { question_answer_list: [] };
  }

  async generateMultipleChoice(): Promise<MultipleChoiceList> {
	return { multiple_choice_list: [] };
  }

  async generateShortAnswer(): Promise<ShortAnswerList> {
	return { question_answer_list: [] };
  }
}
