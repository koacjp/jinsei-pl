'use client';

import { TYPE_INFO } from '@/lib/scoring';
import type { PLResult } from '@/lib/types';

interface Props {
  result: PLResult;
  analysis: string;
  loading: boolean;
  onRetry: () => void;
}

function ScoreBar({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div>
      <div className="flex justify-between text-xs text-gray-500 mb-1">
        <span>{label}</span>
        <span>{value}/100</span>
      </div>
      <div className="w-full h-3 bg-gray-100 rounded-full">
        <div
          className={`h-3 rounded-full transition-all duration-700 ${color}`}
          style={{ width: `${Math.max(2, value)}%` }}
        />
      </div>
    </div>
  );
}

export default function Result({ result, analysis, loading, onRetry }: Props) {
  const typeInfo = TYPE_INFO[result.type];
  const isBlack = result.netScore >= 0;

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col gap-6">
      {/* タイプ */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
        <div className="text-4xl mb-2">{typeInfo.emoji}</div>
        <div className="text-xs text-gray-400 mb-1">あなたの人生収支タイプ</div>
        <div className="text-xl font-bold text-gray-800">{typeInfo.label}</div>
      </div>

      {/* 収支サマリー */}
      <div className={`rounded-2xl p-5 text-center ${isBlack ? 'bg-indigo-50 border border-indigo-100' : 'bg-orange-50 border border-orange-100'}`}>
        <div className="text-xs text-gray-500 mb-1">純利益スコア</div>
        <div className={`text-4xl font-bold ${isBlack ? 'text-indigo-600' : 'text-orange-500'}`}>
          {isBlack ? '+' : ''}{result.netScore}
        </div>
        <div className={`text-sm mt-1 font-medium ${isBlack ? 'text-indigo-500' : 'text-orange-400'}`}>
          {isBlack ? '黒字 — 精神的に豊か' : '赤字 — 消耗が収入を上回っている'}
        </div>
      </div>

      {/* 3軸スコアバー */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col gap-4">
        <ScoreBar label="💰 精神的収入" value={result.mentalIncome} color="bg-green-400" />
        <ScoreBar label="💸 精神的支出" value={result.mentalCost} color="bg-red-400" />
        <ScoreBar label="🔑 裁量権" value={result.autonomy} color="bg-indigo-400" />
      </div>

      {/* AI分析 */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="text-xs text-gray-400 mb-3">🤖 AI分析</div>
        {loading && !analysis ? (
          <div className="flex gap-1 text-gray-400">
            <span className="animate-bounce">●</span>
            <span className="animate-bounce [animation-delay:0.1s]">●</span>
            <span className="animate-bounce [animation-delay:0.2s]">●</span>
          </div>
        ) : (
          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{analysis}</p>
        )}
      </div>

      {/* タイプ説明 */}
      <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
        <div className="text-xs text-gray-400 mb-2">タイプ詳細</div>
        <p className="text-sm text-gray-700 leading-relaxed mb-3">{typeInfo.description}</p>
        <div className="bg-white rounded-xl p-3 border border-gray-100">
          <div className="text-xs text-indigo-500 font-medium mb-1">次の一手</div>
          <p className="text-sm text-gray-700">{typeInfo.advice}</p>
        </div>
      </div>

      <button
        onClick={onRetry}
        className="w-full py-3 rounded-2xl border-2 border-gray-200 text-gray-500 text-sm hover:bg-gray-50 transition-colors"
      >
        もう一度診断する
      </button>
    </div>
  );
}
