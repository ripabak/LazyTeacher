export interface IQuestion {
  type: string;
  question: string;
  correct_answer: any;
  display(): void;
}

export interface IQuestionAnswer extends IQuestion {
  correct_answer: string;
};

export interface IMultipleChoice extends IQuestion {
  correct_answer: number;
  choices: string[];
}
