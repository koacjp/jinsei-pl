import Anthropic from '@anthropic-ai/sdk';
import { calculateResult } from '@/lib/scoring';
import type { Answer } from '@/lib/types';

const client = new Anthropic();

export async function POST(req: Request) {
  const { answers } = (await req.json()) as { answers: Answer[] };

  if (!answers || answers.length === 0) {
    return new Response('回答データがありません', { status: 400 });
  }

  const result = calculateResult(answers);

  const prompt = `
あなたは「人生収支アナリスト」です。以下のスコアを持つ人に、深い洞察と具体的なアドバイスを提供してください。

【スコア】
- 精神的収入スコア: ${result.mentalIncome}/100（何から喜びやエネルギーを得るか）
- 精神的支出スコア: ${result.mentalCost}/100（何がエネルギーを奪うか）
- 裁量権スコア: ${result.autonomy}/100（自分の時間と選択肢の自由度）
- 純利益スコア: ${result.netScore}（-100〜+100、プラスが黒字）
- タイプ: ${result.type}

【あなたの役割】
- こんまりメソッドのように、「見えないもの（精神的状態）」を具体的・感覚的な言葉で語る
- 説教せず、共感しながら的確に指摘する
- 「なぜそうなるのか」のメカニズムを、哲学・心理学の視点で説明する
- 具体的な「次の一手」を提示する

【出力形式（300文字程度）】
1. 現状の鋭い分析（「あなたは今〜な状態です」）
2. なぜそうなっているかのメカニズム
3. 今すぐできる最小の改善アクション1つ

口調：知的で親しみやすく、上から目線NG、共感ベース
`;

  const stream = await client.messages.stream({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 600,
    messages: [{ role: 'user', content: prompt }],
  });

  const encoder = new TextEncoder();
  const scores = JSON.stringify(result);

  const readable = new ReadableStream({
    async start(controller) {
      // まずスコアデータを送る
      controller.enqueue(encoder.encode(`__SCORES__${scores}__SCORES_END__`));

      for await (const chunk of stream) {
        if (
          chunk.type === 'content_block_delta' &&
          chunk.delta.type === 'text_delta'
        ) {
          controller.enqueue(encoder.encode(chunk.delta.text));
        }
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Transfer-Encoding': 'chunked',
    },
  });
}
