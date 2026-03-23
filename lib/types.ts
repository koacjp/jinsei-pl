export interface Question {
  id: string;
  text: string;
  category: 'income' | 'cost' | 'autonomy';
  reversed?: boolean; // true = 高スコアが支出増
}

export interface Answer {
  questionId: string;
  score: number; // 1-5
}

export interface PLResult {
  mentalIncome: number;     // 0-100
  mentalCost: number;       // 0-100
  autonomy: number;         // 0-100
  netScore: number;         // -100 to +100 (黒字/赤字)
  type: LifeType;
  analysis: string;
}

export type LifeType =
  | 'true_wealthy'      // 精神収支黒字 + 高裁量
  | 'trapped_success'   // 精神収支黒字だが低裁量（お金持ちだが不自由）
  | 'free_poor'         // 赤字だが高裁量（自由だが消耗）
  | 'double_loss'       // 赤字 + 低裁量（最もしんどい状態）
  | 'resilient'         // 周囲から見て赤字でも本人は強い（比較優位型）
  | 'balanced';         // 中間
