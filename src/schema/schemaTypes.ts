import { z } from 'zod';
import { question_answer_evaluation, essay_list, short_answer_list, multiple_choice_list, information_list, outline_list  } from './schemas.js';

// type schema
export type ShortAnswerList = z.infer<typeof short_answer_list>;
export type EssayList = z.infer<typeof essay_list>;
export type MultipleChoiceList = z.infer<typeof multiple_choice_list>;
export type InformationList = z.infer<typeof information_list>;
export type OutlineList = z.infer<typeof outline_list>;
export type QuestionAnswerEvaluation = z.infer<typeof question_answer_evaluation>;

