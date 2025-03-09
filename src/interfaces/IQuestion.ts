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

