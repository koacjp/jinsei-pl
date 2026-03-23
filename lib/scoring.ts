import type { Answer, PLResult, LifeType } from './types';
import { QUESTIONS } from './questions';

export function calculateResult(answers: Answer[]): PLResult {
  const answerMap = new Map(answers.map((a) => [a.questionId, a.score]));

  const incomeQs = QUESTIONS.filter((q) => q.category === 'income');
  const costQs = QUESTIONS.filter((q) => q.category === 'cost');
  const autoQs = QUESTIONS.filter((q) => q.category === 'autonomy');

  // 各カテゴリのスコアを0-100に正規化
  const incomeRaw = incomeQs.reduce((sum, q) => sum + (answerMap.get(q.id) ?? 3), 0);
  const costRaw = costQs.reduce((sum, q) => {
    const score = answerMap.get(q.id) ?? 3;
    // reversedなので高スコア=高支出 → 支出として計算
    return sum + score;
  }, 0);
  const autoRaw = autoQs.reduce((sum, q) => sum + (answerMap.get(q.id) ?? 3), 0);

  const mentalIncome = Math.round(((incomeRaw - incomeQs.length) / (incomeQs.length * 4)) * 100);
  const mentalCost = Math.round(((costRaw - costQs.length) / (costQs.length * 4)) * 100);
  const autonomy = Math.round(((autoRaw - autoQs.length) / (autoQs.length * 4)) * 100);

  // 純利益 = 収入 - 支出（裁量権で補正）
  const netScore = Math.round(mentalIncome - mentalCost + autonomy * 0.3 - 30);
  const clampedNet = Math.max(-100, Math.min(100, netScore));

  const type = classifyType(mentalIncome, mentalCost, autonomy);

  return {
    mentalIncome,
    mentalCost,
    autonomy,
    netScore: clampedNet,
    type,
    analysis: '',
  };
}

function classifyType(income: number, cost: number, autonomy: number): LifeType {
  const isBlackPL = income > cost;
  const isHighAutonomy = autonomy >= 50;
  const surplus = income - cost;

  if (isBlackPL && isHighAutonomy) return 'true_wealthy';
  if (isBlackPL && !isHighAutonomy) return 'trapped_success';
  if (!isBlackPL && isHighAutonomy) return 'free_poor';
  if (surplus < -30 && !isHighAutonomy) return 'double_loss';
  if (surplus < 0 && cost > 70) return 'resilient'; // 消耗が多くても強い人
  return 'balanced';
}

export const TYPE_INFO: Record<
  string,
  { label: string; emoji: string; description: string; advice: string }
> = {
  true_wealthy: {
    label: '真の豊かさタイプ',
    emoji: '👑',
    description:
      '精神的収支が黒字で、かつ裁量権も高い。これが「働かなくても豊か」な状態に最も近い。外からどう見えるかに関わらず、自分の内側は満ちている。',
    advice:
      'この状態を維持するために何が必要かを把握して、それ以外を削っていく。現状を壊さないことが最優先。',
  },
  trapped_success: {
    label: '檻の中の成功者タイプ',
    emoji: '🪤',
    description:
      '収支は黒字でも、裁量権が低い。お金はあるのに「なぜか疲れている」人。外から見ると成功しているが、自分の時間と選択肢がない状態。',
    advice:
      '収入源を「人への依存」から「仕組みへの依存」に切り替えることが最優先。一つの関係や仕事に依存していないか確認する。',
  },
  free_poor: {
    label: '自由だけど消耗タイプ',
    emoji: '🌊',
    description:
      '裁量権は高いが、精神的支出が収入を上回っている。自由なのに疲れている。やりたいことをやっているはずなのに満たされない人によく見られる。',
    advice:
      '何が「精神的支出」になっているかを特定して、それを削るか仕組み化する。自由の使い方を見直す。',
  },
  double_loss: {
    label: '二重赤字タイプ',
    emoji: '🌧️',
    description:
      '精神収支も赤字で、裁量権も低い。今最もしんどい状態。でもこれは現状の話で、変えられる。まず「一番小さな裁量」を取り戻すことから始める。',
    advice:
      'まず「断れる何か」を一つ見つける。小さな自由を積み重ねることが、状態を変える最初の一手。',
  },
  resilient: {
    label: '比較優位タイプ',
    emoji: '🔥',
    description:
      '客観的には消耗が多い状況でも、本人は折れない。外から見ると「よくやれるな」と思われるが、本人は普通。これは強みだが、消耗し続けると燃え尽きる可能性もある。',
    advice:
      '強さに甘えず、消耗の原因を減らす努力も並行して。強さは「消耗しても大丈夫」ではなく「消耗を避けられること」に使う。',
  },
  balanced: {
    label: 'バランスタイプ',
    emoji: '⚖️',
    description:
      '収支も裁量もどちらも中間。安定しているが、突き抜けた豊かさも感じにくい。現状維持か、どちらかに振り切るかの選択が必要な状態。',
    advice:
      'まず「精神的収入を増やすこと」と「支出を減らすこと」、どちらがより手っ取り早いかを特定する。',
  },
};
