'use client';

import { useState } from 'react';
import Quiz from '@/components/Quiz';
import Result from '@/components/Result';
import type { Answer, PLResult } from '@/lib/types';
import { calculateResult } from '@/lib/scoring';

type Phase = 'intro' | 'quiz' | 'result';

export default function Home() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [result, setResult] = useState<PLResult | null>(null);
  const [analysis, setAnalysis] = useState('');
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);

  const handleQuizComplete = async (answers: Answer[]) => {
    const scores = calculateResult(answers);
    setResult(scores);
    setPhase('result');
    setLoadingAnalysis(true);
    setAnalysis('');

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      });

      if (!res.ok || !res.body) throw new Error();

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let scoresSkipped = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value);

        if (!scoresSkipped) {
          const end = buffer.indexOf('__SCORES_END__');
          if (end !== -1) {
            buffer = buffer.slice(end + '__SCORES_END__'.length);
            scoresSkipped = true;
          }
        } else {
          setAnalysis((prev) => prev + buffer);
          buffer = '';
        }
      }
    } catch {
      setAnalysis('分析の読み込みに失敗しました。スコアをもとに自分で振り返ってみてください。');
    } finally {
      setLoadingAnalysis(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-purple-50 px-4 py-8">
      {phase === 'intro' && (
        <div className="max-w-lg mx-auto flex flex-col gap-8 items-center text-center pt-8">
          <div>
            <div className="text-5xl mb-4">⚖️</div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">人生収支診断</h1>
            <p className="text-sm text-gray-500 leading-relaxed">
              「お金があっても幸せじゃない」「フォロワーがいても満たされない」——
              その理由を、精神的な損益計算書として可視化します。
            </p>
          </div>

          <div className="w-full flex flex-col gap-3 text-left">
            {[
              { icon: '💰', label: '精神的収入', desc: 'あなたにエネルギーを与えるもの' },
              { icon: '💸', label: '精神的支出', desc: 'あなたからエネルギーを奪うもの' },
              { icon: '🔑', label: '裁量権スコア', desc: '自分の時間と選択肢の自由度' },
            ].map((item) => (
              <div key={item.label} className="bg-white rounded-xl p-4 border border-gray-100 flex gap-3 items-start">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <div className="text-sm font-semibold text-gray-700">{item.label}</div>
                  <div className="text-xs text-gray-400">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-xs text-gray-400">20問 · 約3分</div>

          <button
            onClick={() => setPhase('quiz')}
            className="w-full py-4 rounded-2xl bg-indigo-500 text-white font-bold text-base hover:bg-indigo-600 active:scale-95 transition-all shadow-md"
          >
            診断を始める →
          </button>
        </div>
      )}

      {phase === 'quiz' && (
        <Quiz onComplete={handleQuizComplete} />
      )}

      {phase === 'result' && result && (
        <Result
          result={result}
          analysis={analysis}
          loading={loadingAnalysis}
          onRetry={() => {
            setPhase('intro');
            setResult(null);
            setAnalysis('');
          }}
        />
      )}
    </main>
  );
}
