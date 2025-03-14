export interface IQuestionAnswerEvaluation {
  answer?: string;
  criteria?: string;
  score?: number;
  reason?: string;
}

export interface IMultiChoiceEvaluation {
	answer?: number;
	score?: number;
}
