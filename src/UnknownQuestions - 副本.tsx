import React, { useState } from 'react';
import {
  Sparkles,
  Volume2,
  CheckCircle2,
  HelpCircle,
  MessageSquareQuote,
  BookOpen,
  Type,
  ShieldAlert,
  Compass,
  RotateCcw
} from 'lucide-react';

type StrategyMode = 'partial' | 'unknown';
type VocabArtType = 'calm' | 'partial' | 'unknown';

interface VocabCardItem {
  id: string;
  term: string;
  artType: VocabArtType;
  plainDescription: string;
  visualScene: string;
  exampleSentence: string;
}

const VOCAB_CARDS: VocabCardItem[] = [
  {
    id: 'vocab-calm',
    term: '1. 冷靜',
    artType: 'calm',
    plainDescription:
      '聽到陌生題目時先不慌張，做一次慢呼吸、肩膀放鬆，給自己 2～3 秒思考時間，不要急著說「我唔知」或亂猜。',
    visualScene: '畫面意象：一圈圈柔和的藍色呼吸波紋慢慢擴散，原本跳動的小星星穩穩停在中間。',
    exampleSentence: '小練習：聽到題目先深呼吸一下，再決定要用「部分回答」還是「誠懇換題」。'
  },
  {
    id: 'vocab-partial',
    term: '2. 據我的理解，可以從 xx 或 yy 去理解',
    artType: 'partial',
    plainDescription:
      '當題目裡有你認得的字詞或生活經驗時，先說明你理解的角度，再分成兩個方向（xx、yy）舉例或說明，展現思考條理。',
    visualScene: '畫面意象：一盞暖黃色探照燈照亮拼圖的一角，延伸出「方向 xx」與「方向 yy」兩條清晰的路徑。',
    exampleSentence:
      '句型套用：「據我的理解，這個問題可以從這個方向 xx 或者這個方向 yy 去理解……」'
  },
  {
    id: 'vocab-unknown',
    term: '3. sorry I am not familiar with this topic, can we change another topic please?',
    artType: 'unknown',
    plainDescription:
      '如果整題完全沒聽過、完全沒有頭緒，與其硬講離題內容，不如用禮貌、誠懇、有自信的語氣向老師說明並請求換題。',
    visualScene: '畫面意象：友善微笑的對話氣泡亮起，語氣溫和有禮，展現真誠與大方。',
    exampleSentence:
      '口語提醒：語氣要誠懇、不要皺眉或低頭嘟囔，說完後微笑等待老師回應。'
  }
];

const VocabIllustration: React.FC<{ type: VocabArtType }> = ({ type }) => {
  if (type === 'calm') {
    return (
      <svg viewBox="0 0 120 120" className="w-28 h-28 mx-auto select-none">
        <circle cx="60" cy="60" r="52" fill="#E0F2FE" />
        <circle
          cx="60"
          cy="60"
          r="34"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="3"
          strokeDasharray="6 4"
          className="animate-ping"
          style={{ animationDuration: '3.2s' }}
        />
        <circle cx="60" cy="60" r="22" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
        <path
          d="M42 62 Q51 50 60 62 T78 62"
          fill="none"
          stroke="#0369A1"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === 'partial') {
    return (
      <svg viewBox="0 0 120 120" className="w-28 h-28 mx-auto select-none">
        <circle cx="60" cy="60" r="52" fill="#FEF3C7" />
        <rect x="24" y="44" width="28" height="28" rx="7" fill="#F59E0B" />
        <text x="38" y="63" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#FFF">
          題
        </text>
        <path
          d="M54 52 L74 36 M54 64 L74 80"
          stroke="#D97706"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="animate-pulse"
        />
        <rect x="72" y="24" width="28" height="22" rx="7" fill="#10B981" />
        <text x="86" y="39" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFF">
          xx
        </text>
        <rect x="72" y="72" width="28" height="22" rx="7" fill="#6366F1" />
        <text x="86" y="87" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFF">
          yy
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" className="w-28 h-28 mx-auto select-none">
      <circle cx="60" cy="60" r="52" fill="#FCE7F3" />
      <rect x="26" y="34" width="68" height="44" rx="14" fill="#FFFFFF" stroke="#EC4899" strokeWidth="3" />
      <circle cx="46" cy="54" r="3" fill="#BE185D" />
      <circle cx="60" cy="54" r="3" fill="#BE185D" />
      <circle cx="74" cy="54" r="3" fill="#BE185D" />
      <path
        d="M44 66 Q60 74 76 66"
        fill="none"
        stroke="#EC4899"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="animate-bounce"
      />
    </svg>
  );
};

export default function App() {
  const [selectedMode, setSelectedMode] = useState<StrategyMode>('partial');
  const [directionX, setDirectionX] = useState<string>('學校生活與同學相處');
  const [directionY, setDirectionY] = useState<string>('自己平常的學習習慣');
  const [answerBody, setAnswerBody] = useState<string>(
    '在學校裡，我最喜歡和同學一起討論，也會試著把每天的功課安排好。'
  );
  const [largeTextMode, setLargeTextMode] = useState<boolean>(false);
  const [showVocabPanel, setShowVocabPanel] = useState<boolean>(true);

  const politePhrase =
    'sorry I am not familiar with this topic, can we change another topic please?';

  const partialResponseText = `據我的理解，這個問題可以從這個方向「${
    directionX.trim() || 'xx'
  }」或者這個方向「${directionY.trim() || 'yy'}」去理解。${
    answerBody.trim() || '我想分享我對這方面的想法。'
  }`;

  const handleSpeak = (text: string, lang: 'zh-HK' | 'en-US') => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-b from-sky-100 via-amber-50/70 to-emerald-50 text-slate-800 transition-all duration-300 ${
        largeTextMode ? 'text-lg md:text-xl' : 'text-base'
      }`}
    >
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b-2 border-amber-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white flex items-center justify-center shadow-md shrink-0">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg sm:text-2xl text-slate-900 leading-tight">
                面試老師的問題沒有聽過？怎麼辦？
              </h1>
              <p className="text-xs sm:text-sm text-sky-800 font-semibold">
                第一步：冷靜 · 第二步：看有沒有可以回答的部分 · 詞彙理解補充
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setShowVocabPanel((prev) => !prev)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border-2 border-emerald-300 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>{showVocabPanel ? '收合詞彙補充' : '顯示詞彙補充'}</span>
            </button>

            <button
              type="button"
              onClick={() => setLargeTextMode((prev) => !prev)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs sm:text-sm font-bold border-2 cursor-pointer ${
                largeTextMode
                  ? 'bg-indigo-600 text-white border-indigo-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-indigo-50'
              }`}
            >
              <Type className="w-4 h-4" />
              <span>{largeTextMode ? '簡報大字：開' : '簡報大字'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 sm:py-8 space-y-7">
        {/* 第 1 步：冷靜 */}
        <section className="bg-white/95 rounded-3xl p-5 sm:p-6 border-2 border-sky-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full bg-sky-100 text-sky-900">
              <ShieldAlert className="w-4 h-4 text-sky-600" />
              <span>1. 冷靜</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              遇到沒聽過的問題，第一件事就是「冷靜」！
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              先深呼吸一下、穩住心情，不慌不忙給大腦幾秒鐘想一想。冷靜下來後，再看看有沒有可以回答得到的部分。
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              handleSpeak('第一步先冷靜，深呼吸，再看看有沒有可以回答得到的部分。', 'zh-HK')
            }
            className="shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-900 border-2 border-sky-300 font-bold text-sm cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>語音提示</span>
          </button>
        </section>

        {/* 第 2 步：看看有沒有可以回答得到？ */}
        <section className="bg-white/95 rounded-3xl p-5 sm:p-7 border-2 border-amber-200 shadow-sm space-y-5">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>2. 看看有什麼可以回答得到？</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              冷靜之後，分成兩種情況來處理：
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setSelectedMode('partial')}
              className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                selectedMode === 'partial'
                  ? 'bg-emerald-50 border-emerald-500 shadow-md'
                  : 'bg-slate-50 border-slate-200 hover:bg-white'
              }`}
            >
              <div className="flex items-center gap-2 font-extrabold text-emerald-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>有部分可以回答得到</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                用「據我的理解，這個問題可以從這個方向 xx 或者這個方向 yy 去理解……」切入。
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSelectedMode('unknown')}
              className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                selectedMode === 'unknown'
                  ? 'bg-rose-50 border-rose-500 shadow-md'
                  : 'bg-slate-50 border-slate-200 hover:bg-white'
              }`}
            >
              <div className="flex items-center gap-2 font-extrabold text-rose-900">
                <HelpCircle className="w-5 h-5 text-rose-600 shrink-0" />
                <span>沒有可以回答的部分（完全不懂）</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                誠懇地說：「sorry I am not familiar with this topic, can we change another topic please?」
              </p>
            </button>
          </div>

          {selectedMode === 'partial' ? (
            <div className="bg-emerald-50/80 rounded-2xl p-5 border-2 border-emerald-200 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1">
                  <span className="text-xs font-extrabold text-emerald-900">方向 xx</span>
                  <input
                    type="text"
                    value={directionX}
                    onChange={(e) => setDirectionX(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-emerald-300 text-slate-800 text-sm font-medium"
                    placeholder="輸入方向 xx"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-xs font-extrabold text-emerald-900">方向 yy</span>
                  <input
                    type="text"
                    value={directionY}
                    onChange={(e) => setDirectionY(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-emerald-300 text-slate-800 text-sm font-medium"
                    placeholder="輸入方向 yy"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-extrabold text-emerald-900">
                  接下去想說的內容
                </span>
                <textarea
                  rows={2}
                  value={answerBody}
                  onChange={(e) => setAnswerBody(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-emerald-300 text-slate-800 text-sm font-medium"
                />
              </label>

              <div className="bg-white rounded-2xl p-4 border border-emerald-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-xs font-extrabold text-emerald-700 flex items-center gap-1">
                    <MessageSquareQuote className="w-4 h-4" />
                    <span>參考回答句型</span>
                  </div>
                  <p className="text-slate-900 font-bold text-sm sm:text-base leading-relaxed">
                    {partialResponseText}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleSpeak(partialResponseText, 'zh-HK')}
                  className="shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>朗讀</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-rose-50/80 rounded-2xl p-5 border-2 border-rose-200 space-y-4">
              <p className="text-rose-950 font-semibold text-sm sm:text-base">
                如果沒有可以回答的部分（完全不懂），可以誠懇地說：
              </p>

              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-rose-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-slate-900 font-extrabold text-base sm:text-xl leading-relaxed">
                  {politePhrase}
                </p>

                <button
                  type="button"
                  onClick={() => handleSpeak(politePhrase, 'en-US')}
                  className="shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>聽英語發音</span>
                </button>
              </div>
            </div>
          )}
        </section>

        {/* 詞彙理解補充區（動畫意象 + 文字描述） */}
        {showVocabPanel && (
          <section className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                📖 詞彙理解補充（動畫畫面意象 ＋ 文字描述）
              </h3>
              <button
                type="button"
                onClick={() => {
                  setDirectionX('學校生活與同學相處');
                  setDirectionY('自己平常的學習習慣');
                  setAnswerBody('在學校裡，我最喜歡和同學一起討論，也會試著把每天的功課安排好。');
                }}
                className="flex items-center gap-1 text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重設範例</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {VOCAB_CARDS.map((card) => (
                <article
                  key={card.id}
                  className="bg-white rounded-3xl p-5 border-2 border-slate-200 shadow-sm flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2.5">
                    <VocabIllustration type={card.artType} />
                    <h4 className="font-extrabold text-base sm:text-lg text-slate-900">
                      {card.term}
                    </h4>
                    <p className="text-slate-700 text-sm leading-relaxed">
                      {card.plainDescription}
                    </p>
                    <p className="text-xs text-sky-900 bg-sky-50 p-2.5 rounded-xl border border-sky-100 font-medium">
                      {card.visualScene}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-emerald-900 bg-emerald-50 p-3 rounded-xl border border-emerald-100 font-semibold">
                    {card.exampleSentence}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}