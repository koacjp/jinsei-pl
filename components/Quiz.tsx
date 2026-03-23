'use client';

import { useState } from 'react';
import { QUESTIONS, LABELS } from '@/lib/questions';
import type { Answer } from '@/lib/types';

interface Props {
  onComplete: (answers: Answer[]) => void;
}

export default function Quiz({ onComplete }: Props) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);

  const question = QUESTIONS[current];
  const progress = (current / QUESTIONS.length) * 100;

  const handleAnswer = (score: number) => {
    const newAnswers = [...answers, { questionId: question.id, score }];
    setAnswers(newAnswers);

    if (current + 1 >= QUESTIONS.length) {
      onComplete(newAnswers);
    } else {
      setCurrent(current + 1);
    }
  };

  const categoryLabel = {
    income: '💰 精神的収入',
    cost: '💸 精神的支出',
    autonomy: '🔑 裁量権',
  }[question.category];

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col gap-6">
      {/* プログレスバー */}
      <div>
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          <span>{categoryLabel}</span>
          <span>{current + 1} / {QUESTIONS.length}</span>
        </div>
        <div className="w-full h-2 bg-gray-100 rounded-full">
          <div
            className="h-2 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* 質問 */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 min-h-[120px] flex items-center">
        <p className="text-gray-800 text-base leading-relaxed">{question.text}</p>
      </div>

      {/* 回答ボタン */}
      <div className="flex flex-col gap-2">
        {LABELS.map((label, i) => {
          const score = i + 1;
          const colors = [
            'bg-red-50 border-red-200 text-red-600 hover:bg-red-100',
            'bg-orange-50 border-orange-200 text-orange-600 hover:bg-orange-100',
            'bg-gray-50 border-gray-200 text-gray-500 hover:bg-gray-100',
            'bg-blue-50 border-blue-200 text-blue-600 hover:bg-blue-100',
            'bg-indigo-50 border-indigo-200 text-indigo-600 hover:bg-indigo-100',
          ];
          return (
            <button
              key={label}
              onClick={() => handleAnswer(score)}
              className={`w-full py-3 px-4 rounded-xl border text-sm font-medium transition-all active:scale-95 ${colors[i]}`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
