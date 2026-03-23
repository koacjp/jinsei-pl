import type { Question } from './types';

export const QUESTIONS: Question[] = [
  // ── 精神的収入（Ryff×SDT×前野：何が内側を満たすか）──
  {
    id: 'inc_1',
    text: '自分が選んでやっていることに、純粋な喜びを感じることがある',
    category: 'income',
  },
  {
    id: 'inc_2',
    text: '好きなことに没頭しているとき、時間を完全に忘れる',
    category: 'income',
  },
  {
    id: 'inc_3',
    text: '自分の行動が自分の価値観から来ていると感じられるとき、満たされる',
    category: 'income',
  },
  {
    id: 'inc_4',
    text: '一人でいても、自分の中が充実している感覚がある',
    category: 'income',
  },
  {
    id: 'inc_5',
    text: '自分が少しずつ成長していると感じられると、それだけで嬉しい',
    category: 'income',
  },
  {
    id: 'inc_6',
    text: '他人の評価とは関係なく、「自分はこれでいい」と感じる瞬間がある',
    category: 'income',
  },
  {
    id: 'inc_7',
    text: '自分らしくいられる環境や人間関係が、今の自分にはある',
    category: 'income',
  },

  // ── 精神的支出（感情労働・マイノリティコスト・管理コスト）──
  {
    id: 'cost_1',
    text: '本当の自分を隠したり、キャラを演じたりすることで消耗する',
    category: 'cost',
    reversed: true,
  },
  {
    id: 'cost_2',
    text: '誰かの期待に応え続けることで、気づかないうちに疲れている',
    category: 'cost',
    reversed: true,
  },
  {
    id: 'cost_3',
    text: '管理しなければならない人・物・関係が増えると、重荷に感じる',
    category: 'cost',
    reversed: true,
  },
  {
    id: 'cost_4',
    text: '自分のペースや時間を突然奪われると、強いストレスを感じる',
    category: 'cost',
    reversed: true,
  },
  {
    id: 'cost_5',
    text: '「こうあるべき」という外からの基準と、自分の感覚がズレていることが多い',
    category: 'cost',
    reversed: true,
  },
  {
    id: 'cost_6',
    text: 'SNSの評価・比較・炎上リスクなど、見えない維持コストを感じることがある',
    category: 'cost',
    reversed: true,
  },
  {
    id: 'cost_7',
    text: '感情を使う仕事・関係・状況の後に、強い消耗感が残る',
    category: 'cost',
    reversed: true,
  },

  // ── 裁量権（SDT自律性×Ryff環境支配力：自分で設計できているか）──
  {
    id: 'auto_1',
    text: '今日の行動のほとんどは、自分が選んだものだ',
    category: 'autonomy',
  },
  {
    id: 'auto_2',
    text: '収入・時間・場所について、自分でコントロールできている感覚がある',
    category: 'autonomy',
  },
  {
    id: 'auto_3',
    text: 'やりたくないことを断れる状況が、今の自分にはある',
    category: 'autonomy',
  },
  {
    id: 'auto_4',
    text: '5年後の自分の生活を、自分で設計できると感じている',
    category: 'autonomy',
  },
  {
    id: 'auto_5',
    text: '関わる人・環境・働き方を、自分で選んでいる',
    category: 'autonomy',
  },
  {
    id: 'auto_6',
    text: '社会の「標準ルート」から外れることへの恐れより、自分の選択への信頼の方が強い',
    category: 'autonomy',
  },
];

export const LABELS = ['まったく違う', '違う', 'どちらでもない', 'そう思う', 'とてもそう思う'];
