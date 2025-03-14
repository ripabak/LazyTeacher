export interface IQuestion {
  type: string;
  question: string;
  correct_answer: any;
  // Di bawah ini adalah nilai yang diisi ketika evaluate()
  answer?: any;
  criteria?: string;
  score?: number;
  reason?: string;
  display(): void;
  evaluate(): void;
}

export interface IQuestionAnswer extends IQuestion {
  correct_answer: string;
};

export interface IMultipleChoice extends IQuestion {
  correct_answer: number;
  choices: string[];
}
