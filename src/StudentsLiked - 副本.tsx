import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  Home,
  ChevronLeft,
  ChevronRight,
  X,
  Star,
  Type,
  Compass,
  BookOpenCheck,
  MessageCircleHeart,
  Flame,
  BookOpen,
  ClipboardCheck,
  Puzzle,
  SearchCheck,
  CheckCircle2,
  Maximize2,
  Lightbulb
} from 'lucide-react';

/**
 * 詞彙拆解補充項目型別定義
 */
interface VocabBreakdown {
  term: string;
  plainMeaning: string;
  tip: string;
}

/**
 * 六大核心特質資料型別定義
 */
interface TraitItem {
  id: string;
  numberLabel: string;
  title: string;
  shortTag: string;
  artType:
    | 'expression'
    | 'motivation'
    | 'reading'
    | 'attitude'
    | 'logic'
    | 'curiosity';
  gradient: string;
  cardBg: string;
  borderColor: string;
  textColor: string;
  badgeColor: string;
  coreHighlight: string;
  explanation: string;
  lifeExample: string;
  schoolExpectation: string;
  vocabBreakdowns: VocabBreakdown[];
}

/**
 * 詞彙小辭典補給站資料型別定義
 */
interface DictionaryEntry {
  id: string;
  word: string;
  category: string;
  artType: TraitItem['artType'];
  simpleDefinition: string;
  notThis: string;
  isThis: string;
  example: string;
}

interface SecondTopicPageProps {
  onBackHome?: () => void;
  sharedExploredIds?: Set<string>;
  onMarkExplored?: (id: string) => void;
}

/**
 * 內建童話繪本風動態 SVG 微動畫插畫元件
 * 純向量繪圖與 CSS 動效，適合課室投影與學生自主探索
 */
const TraitAnimatedIllustration: React.FC<{
  type: TraitItem['artType'];
  size?: 'md' | 'lg';
}> = ({ type, size = 'md' }) => {
  const containerClass = size === 'lg' ? 'w-44 h-44' : 'w-24 h-24';

  const renderSvg = () => {
    switch (type) {
      case 'expression':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FEF3C7" />
            {/* 自信小speaker與聲波 */}
            <polygon points="30,52 46,52 64,36 64,84 46,68 30,68" fill="#F97316" />
            <rect x="24" y="54" width="8" height="12" rx="3" fill="#EA580C" />
            <g className="animate-pulse">
              <path
                d="M74 44 Q84 60 74 76"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M84 35 Q99 60 84 85"
                fill="none"
                stroke="#3B82F6"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>
            {/* 清楚自信對話泡泡 */}
            <g className="animate-bounce">
              <rect x="54" y="16" width="44" height="22" rx="10" fill="#10B981" />
              <text
                x="76"
                y="31"
                textAnchor="middle"
                fontSize="11"
                fontWeight="bold"
                fill="#FFFFFF"
              >
                清楚！
              </text>
            </g>
          </svg>
        );

      case 'motivation':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FFE4E6" />
            {/* 內在動機小引擎 / 火箭核心 */}
            <circle cx="60" cy="62" r="24" fill="#FFF1F2" stroke="#F43F5E" strokeWidth="3.5" />
            <g className="animate-bounce">
              <path
                d="M60 26 C72 40, 74 58, 68 72 L52 72 C46 58, 48 40, 60 26 Z"
                fill="#F43F5E"
              />
              <circle cx="60" cy="48" r="6.5" fill="#FEF08A" />
              <polygon points="52,66 60,92 68,66" fill="#FBBF24" />
            </g>
            <circle
              cx="60"
              cy="62"
              r="30"
              fill="none"
              stroke="#FB7185"
              strokeWidth="2.5"
              strokeDasharray="6 5"
              className="animate-spin"
              style={{ transformOrigin: '60px 62px', animationDuration: '9s' }}
            />
          </svg>
        );

      case 'reading':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#DCFCE7" />
            {/* 翻開的知識書本 */}
            <path
              d="M24 74 Q42 66 60 76 Q78 66 96 74 L96 92 Q78 84 60 94 Q42 84 24 92 Z"
              fill="#16A34A"
            />
            <path
              d="M28 72 Q44 64 60 74 Q76 64 92 72 L92 88 Q76 80 60 90 Q44 80 28 88 Z"
              fill="#F0FDF4"
            />
            <line x1="60" y1="74" x2="60" y2="90" stroke="#15803D" strokeWidth="2" />
            {/* 書中飛出的廣闊知識星光與地球 */}
            <g className="animate-pulse">
              <circle cx="42" cy="42" r="6" fill="#38BDF8" />
              <circle cx="60" cy="28" r="8" fill="#FBBF24" />
              <circle cx="79" cy="43" r="6" fill="#F472B6" />
              <path
                d="M60 66 L60 38"
                stroke="#22C55E"
                strokeWidth="2.5"
                strokeDasharray="3 3"
              />
            </g>
          </svg>
        );

      case 'attitude':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#DBEAFE" />
            {/* 認真學習筆記本與打勾徽章 */}
            <rect
              x="32"
              y="30"
              width="52"
              height="62"
              rx="8"
              fill="#FFFFFF"
              stroke="#2563EB"
              strokeWidth="3.5"
            />
            <line x1="42" y1="46" x2="72" y2="46" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="42" y1="58" x2="74" y2="58" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="42" y1="70" x2="64" y2="70" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" />
            <g className="animate-bounce">
              <circle cx="82" cy="78" r="15" fill="#10B981" stroke="#FFFFFF" strokeWidth="3" />
              <path
                d="M75 78 L80 83 L90 73"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        );

      case 'logic':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#E0E7FF" />
            {/* 邏輯推理連貫節點與拼圖 */}
            <rect x="24" y="48" width="22" height="22" rx="6" fill="#6366F1" />
            <text x="35" y="63" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FFF">
              1
            </text>
            <path
              d="M48 59 L60 59"
              stroke="#4F46E5"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="animate-pulse"
            />
            <rect x="60" y="48" width="22" height="22" rx="6" fill="#8B5CF6" />
            <text x="71" y="63" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FFF">
              2
            </text>
            <g className="animate-bounce">
              <circle cx="88" cy="34" r="13" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
              <text
                x="88"
                y="39"
                textAnchor="middle"
                fontSize="12"
                fontWeight="bold"
                fill="#78350F"
              >
                →
              </text>
            </g>
            <rect
              x="40"
              y="76"
              width="40"
              height="18"
              rx="8"
              fill="#EEF2FF"
              stroke="#6366F1"
              strokeWidth="2"
            />
            <text x="60" y="89" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#3730A3">
              有條理推理
            </text>
          </svg>
        );

      case 'curiosity':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FEF9C3" />
            {/* 放大鏡觀察與問號靈感 */}
            <circle
              cx="54"
              cy="56"
              r="20"
              fill="#FFFFFF"
              stroke="#D97706"
              strokeWidth="4"
              className="animate-pulse"
            />
            <line
              x1="69"
              y1="71"
              x2="88"
              y2="90"
              stroke="#B45309"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <g className="animate-bounce">
              <circle cx="82" cy="30" r="14" fill="#F59E0B" />
              <text
                x="82"
                y="35"
                textAnchor="middle"
                fontSize="14"
                fontWeight="bold"
                fill="#FFFFFF"
              >
                ?
              </text>
            </g>
            <circle cx="32" cy="32" r="5" fill="#10B981" className="animate-ping" style={{ animationDuration: '2.8s' }} />
          </svg>
        );
    }
  };

  return (
    <div className={`${containerClass} mx-auto flex items-center justify-center select-none`}>
      {renderSvg()}
    </div>
  );
};

/**
 * 六大核心特質完整資料
 */
const SIX_TRAITS: TraitItem[] = [
  {
    id: 'trait-expression',
    numberLabel: '星徽 01',
    title: '表達及溝通能力好',
    shortTag: '說話大聲 · 清楚 · 有自信',
    artType: 'expression',
    gradient: 'from-amber-400 to-orange-500',
    cardBg: 'bg-amber-50/90',
    borderColor: 'border-amber-300',
    textColor: 'text-amber-950',
    badgeColor: 'bg-amber-100 text-amber-800',
    coreHighlight: '🗣️ 關鍵表現：說話大聲、清楚、有自信，而且懂得與人雙向交流！',
    explanation:
      '中學課堂有很多小組討論、專題匯報與師生互動。中學喜歡的學生，不是把好點子藏在心裡，而是敢於把想法說出來——聲音夠大讓大家聽見、句子清楚有重點、眼神與儀態有自信，同時也用心傾聽別人的意見。',
    lifeExample:
      '例如：小組報告輪到你發言時，站直身子、看著聽眾、用清楚的語氣說出重點；當同學提出不同意見時，能禮貌回應並一起討論。',
    schoolExpectation:
      '老師能聽懂你的思考脈絡，同學也樂於跟你合作，在團隊裡你會成為讓人安心的好夥伴。',
    vocabBreakdowns: [
      {
        term: '表達',
        plainMeaning: '把你心裡的想法、感受或答案，清楚傳遞給別人聽或看。',
        tip: '不只是「有出聲」，而是「別人聽得懂你的意思」。'
      },
      {
        term: '溝通',
        plainMeaning: '一來一往的雙向交流：既會清楚說，也會專心聽與回應。',
        tip: '溝通像傳球，有丟也有接，互動才會順暢。'
      },
      {
        term: '自信',
        plainMeaning: '相信自己有能力把話說好、把事做好，不怕犯錯。',
        tip: '多練習與事先準備，就是自信最好的來源！'
      }
    ]
  },
  {
    id: 'trait-motivation',
    numberLabel: '星徽 02',
    title: '主動（內在動機）',
    shortTag: '內在動機 · 自己發動的小引擎',
    artType: 'motivation',
    gradient: 'from-rose-400 to-pink-500',
    cardBg: 'bg-rose-50/90',
    borderColor: 'border-rose-300',
    textColor: 'text-rose-950',
    badgeColor: 'bg-rose-100 text-rose-800',
    coreHighlight: '🚀 關鍵表現：擁有「內在動機」——不是被逼才做，而是心裡真的想學、想弄懂！',
    explanation:
      '升上中學後，沒有人會像小時候那樣每一步都盯著你。中學最欣賞擁有「內在動機」的學生：心裡像裝了一顆自己會發動的小引擎，因為好奇、想挑戰自己或想把事情做好而主動行動。',
    lifeExample:
      '例如：科學課提到太空行星後，回家主動找書或影片多看一點；遇到不懂的題目，不等老師催促就自己先翻筆記或舉手問。',
    schoolExpectation:
      '有內在動機的學生走得最遠，因為學習不再是苦差事，而是自己想解鎖的冒險關卡。',
    vocabBreakdowns: [
      {
        term: '主動',
        plainMeaning: '不用別人推、不用別人催，自己先跨出第一步。',
        tip: '從「等吩咐」變成「我來試試看」。'
      },
      {
        term: '內在動機',
        plainMeaning: '來自心裡真正的興趣、好奇心或成就感，而不是只為了獎品或怕被罵。',
        tip: '外在獎勵像電池，內在動機像發電廠，能量更持久！'
      }
    ]
  },
  {
    id: 'trait-reading',
    numberLabel: '星徽 03',
    title: '喜愛閱讀',
    shortTag: '這樣才會知識廣闊',
    artType: 'reading',
    gradient: 'from-emerald-400 to-teal-500',
    cardBg: 'bg-emerald-50/90',
    borderColor: 'border-emerald-300',
    textColor: 'text-emerald-950',
    badgeColor: 'bg-emerald-100 text-emerald-800',
    coreHighlight: '📚 關鍵表現：喜愛閱讀，這樣才會知識廣闊、詞彙豐富、眼界更開！',
    explanation:
      '中學各科都需要大量閱讀與理解能力。喜歡閱讀的學生，每天都在書本裡認識新詞彙、新知識與不同人的故事——這樣才會知識廣闊，上課聽講更快看懂重點，寫作與說話也更有深度。',
    lifeExample:
      '例如：每天睡前或午息看 15 分鐘故事書、科普書或報章專欄，遇到生字猜一猜再查一查，累積成自己的知識庫。',
    schoolExpectation:
      '閱讀面廣的學生，面對新題目、新議題時比較不容易卡住，能把不同知識串連起來。',
    vocabBreakdowns: [
      {
        term: '喜愛閱讀',
        plainMeaning: '把看書當成一件有趣的事，願意花時間享受文字與故事。',
        tip: '從你喜歡的題材開始（故事、科普、漫畫、歷史都可以）。'
      },
      {
        term: '知識廣闊',
        plainMeaning: '知道的事情多、看問題的角度廣，不局限在單一角落。',
        tip: '閱讀就像幫大腦開很多扇窗，看出去的風景更遼闊。'
      }
    ]
  },
  {
    id: 'trait-attitude',
    numberLabel: '星徽 04',
    title: '求學態度認真',
    shortTag: '專心 · 守規矩 · 肯修正',
    artType: 'attitude',
    gradient: 'from-sky-400 to-blue-500',
    cardBg: 'bg-sky-50/90',
    borderColor: 'border-sky-300',
    textColor: 'text-sky-950',
    badgeColor: 'bg-sky-100 text-sky-800',
    coreHighlight: '✏️ 關鍵表現：對學習認真負責——上課專心、按時交功課、錯了願意改！',
    explanation:
      '中學的課程進度比小學快，老師最看重學生是否「求學態度認真」。認真不是死讀書，而是上課專心聽講、功課用心完成不敷衍、訂正時真正弄懂錯誤原因，一步一腳印累積實力。',
    lifeExample:
      '例如：發回測驗卷或功課後，不只是看分數，而是把錯題看清楚、寫好訂正；上課時把重點記下來，回家按時完成任務。',
    schoolExpectation:
      '態度認真的學生，即使起點不同，只要持續努力，成績與能力都會穩穩往上爬。',
    vocabBreakdowns: [
      {
        term: '求學態度',
        plainMeaning: '你面對學習這件事的心態與做法，是隨便應付還是用心對待。',
        tip: '態度決定你如何看待每一次練習與挑戰。'
      },
      {
        term: '認真',
        plainMeaning: '不馬虎、不敷衍，把眼前的每一件小事做好。',
        tip: '認真寫好每一次筆記與訂正，就是在幫未來的自己鋪路。'
      }
    ]
  },
  {
    id: 'trait-logic',
    numberLabel: '星徽 05',
    title: '邏輯推理能力',
    shortTag: '有條理 · 找線索 · 推原因',
    artType: 'logic',
    gradient: 'from-indigo-400 to-violet-500',
    cardBg: 'bg-indigo-50/90',
    borderColor: 'border-indigo-300',
    textColor: 'text-indigo-950',
    badgeColor: 'bg-indigo-100 text-indigo-800',
    coreHighlight: '🧩 關鍵表現：像小偵探一樣有條理地思考——看線索、找關聯、推論原因與結果！',
    explanation:
      '中學的數學、科學、語文分析甚至生活解難，都很需要「邏輯推理能力」。這代表你不會只靠死記硬背或瞎猜，而是能把條件排好順序，一步一步推出合理的結論。',
    lifeExample:
      '例如：遇到複雜的數學應用題或科學實驗現象時，先列出已知條件，再想「因為 A 發生，所以 B 會怎樣」，一步步推導出答案。',
    schoolExpectation:
      '具備邏輯推理能力的學生，在解題、寫作論證與分析問題時會更有條理、更有說服力。',
    vocabBreakdowns: [
      {
        term: '邏輯',
        plainMeaning: '前後有順序、有道理、不矛盾的思考方式。',
        tip: '就像蓋積木，底座穩、順序對，高樓才不會歪。'
      },
      {
        term: '推理',
        plainMeaning: '根據已知的線索與規則，推敲出未知的原因或結果。',
        tip: '像福爾摩斯看線索破案，而不是憑運氣亂猜！'
      }
    ]
  },
  {
    id: 'trait-curiosity',
    numberLabel: '星徽 06',
    title: '多思考多觀察多問為什麼',
    shortTag: '觀察細節 · 深入思考 · 追問原因',
    artType: 'curiosity',
    gradient: 'from-yellow-400 to-amber-500',
    cardBg: 'bg-yellow-50/90',
    borderColor: 'border-yellow-300',
    textColor: 'text-yellow-950',
    badgeColor: 'bg-yellow-100 text-yellow-800',
    coreHighlight: '🔍 關鍵表現：把「看、想、問」變成日常習慣——留意小細節，勇敢問出「為什麼」！',
    explanation:
      '很多新發現都來自一句「為什麼？」。中學希望學生不只是被動接收資訊，而是平常多觀察身邊的變化、多思考事情背後的道理，並保持好奇心多問為什麼。',
    lifeExample:
      '例如：看到下雨天水窪裡的油膜反光、或發現某種植物葉子朝向陽光，先仔細觀察，再想一想並問老師或查資料找答案。',
    schoolExpectation:
      '愛觀察、愛思考、愛發問的學生，課堂上往往能提出最有創意的想法，也最容易真正理解知識。',
    vocabBreakdowns: [
      {
        term: '多觀察',
        plainMeaning: '張大眼睛與耳朵，留意平時容易忽略的細節與變化。',
        tip: '同樣走過操場，觀察力強的人會發現更多小細節。'
      },
      {
        term: '多思考',
        plainMeaning: '把看到的、聽到的資料在腦中轉一轉、比一比，不急著跳過。',
        tip: '給大腦幾秒鐘「想一想」，答案往往更清楚。'
      },
      {
        term: '多問為什麼',
        plainMeaning: '對「理所當然」的事保持好奇，追問背後的原因與原理。',
        tip: '「為什麼」是所有科學家與發明家最愛的起點！'
      }
    ]
  }
];

/**
 * 詞彙小辭典補給站資料
 */
const VOCAB_DICTIONARY: DictionaryEntry[] = [
  {
    id: 'dict-expression',
    word: '表達及溝通（大聲・清楚・有自信）',
    category: '第 1 點詞彙補給',
    artType: 'expression',
    simpleDefinition: '把想法說得讓別人聽懂，並且願意聽別人說、互相交流。',
    notThis: '不是小聲嘟囔、怕生不敢開口，也不是只顧自己講不聽別人。',
    isThis: '說話大聲、咬字清楚、眼神有自信，也能禮貌回應同學與老師。',
    example: '在台上做 1 分鐘自我介紹或小組分享時，清楚說出重點。'
  },
  {
    id: 'dict-motivation',
    word: '內在動機',
    category: '第 2 點詞彙補給',
    artType: 'motivation',
    simpleDefinition: '心裡自己想學、想弄懂、想挑戰的動力。',
    notThis: '不是爸媽逼著坐下、也不是為了拿小禮物才勉強做。',
    isThis: '自己覺得好玩、有意義，心裡有股想進步的火苗。',
    example: '對某個主題產生興趣，主動找書看或問老師延伸問題。'
  },
  {
    id: 'dict-reading',
    word: '喜愛閱讀 → 知識廣闊',
    category: '第 3 點詞彙補給',
    artType: 'reading',
    simpleDefinition: '喜歡看書，讓自己的知識像大海一樣寬廣。',
    notThis: '不是只為了應付閱讀紀錄才隨便翻兩頁。',
    isThis: '享受在書裡探索新世界，知道的事變多，看事情更全面。',
    example: '每天固定閱讀故事或科普書，累積詞彙與生活常識。'
  },
  {
    id: 'dict-attitude',
    word: '求學態度認真',
    category: '第 4 點詞彙補給',
    artType: 'attitude',
    simpleDefinition: '對學習保持專心、負責與願意改進的心態。',
    notThis: '不是功課隨便寫完就好，也不是錯了不看也不改。',
    isThis: '上課專心聽、按時完成功課，遇到錯誤會認真訂正弄懂。',
    example: '每次發回功課都仔細看評語，把不會的地方搞清楚。'
  },
  {
    id: 'dict-logic',
    word: '邏輯推理能力',
    category: '第 5 點詞彙補給',
    artType: 'logic',
    simpleDefinition: '按照線索與道理，一步一步推出合理結果的能力。',
    notThis: '不是憑感覺亂猜，也不是死背卻不懂為什麼。',
    isThis: '像小偵探一樣看清條件、排好順序，有條理地推論出答案。',
    example: '解數學題或分析原因時，能說出「因為……所以……」的步驟。'
  },
  {
    id: 'dict-curiosity',
    word: '多思考・多觀察・多問為什麼',
    category: '第 6 點詞彙補給',
    artType: 'curiosity',
    simpleDefinition: '用心看細節、動腦想一想、勇敢問原因的好奇習慣。',
    notThis: '不是對身邊事物冷漠，也不是看到不懂就算了。',
    isThis: '常常留意變化、想一想背後的道理，並敢於問「為什麼？」。',
    example: '看到特別的現象時，先觀察細節，再思考並發問探索。'
  }
];

export default function SecondTopicPage({
  onBackHome,
  sharedExploredIds,
  onMarkExplored
}: SecondTopicPageProps) {
  // 本地探索紀錄（若外部有傳入 sharedExploredIds 則同步合併）
  const [localExploredIds, setLocalExploredIds] = useState<Set<string>>(() => new Set());
  // 當前選中的特質分頁（'all' 顯示全部 6 項，或指定某一項 id 聚焦）
  const [selectedFilterId, setSelectedFilterId] = useState<string>('all');
  // 詞彙小辭典補給站抽屜／面板開關
  const [showDictionary, setShowDictionary] = useState<boolean>(false);
  // 簡報大字模式（適合課室投影）
  const [largeTextMode, setLargeTextMode] = useState<boolean>(false);
  // 放大故事彈窗索引（null 代表未開啟）
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const exploredSet = useMemo(() => {
    const merged = new Set(localExploredIds);
    if (sharedExploredIds) {
      sharedExploredIds.forEach((id) => merged.add(id));
    }
    return merged;
  }, [localExploredIds, sharedExploredIds]);

  const recordExplored = (id: string) => {
    setLocalExploredIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    if (onMarkExplored) {
      onMarkExplored(id);
    }
  };

  const openTraitModal = (index: number) => {
    const trait = SIX_TRAITS[index];
    if (trait) {
      recordExplored(trait.id);
    }
    setModalIndex(index);
  };

  const handleStepModal = (delta: number) => {
    if (modalIndex === null) return;
    const nextIdx = (modalIndex + delta + SIX_TRAITS.length) % SIX_TRAITS.length;
    const nextTrait = SIX_TRAITS[nextIdx];
    if (nextTrait) {
      recordExplored(nextTrait.id);
    }
    setModalIndex(nextIdx);
  };

  // 鍵盤左右方向鍵翻頁與 ESC 關閉彈窗
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (modalIndex !== null) {
        if (e.key === 'ArrowRight') {
          handleStepModal(1);
        } else if (e.key === 'ArrowLeft') {
          handleStepModal(-1);
        } else if (e.key === 'Escape') {
          setModalIndex(null);
        }
      } else if (showDictionary && e.key === 'Escape') {
        setShowDictionary(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const visibleTraits = useMemo(() => {
    if (selectedFilterId === 'all') return SIX_TRAITS;
    return SIX_TRAITS.filter((item) => item.id === selectedFilterId);
  }, [selectedFilterId]);

  const exploredCount = useMemo(
    () => SIX_TRAITS.filter((t) => exploredSet.has(t.id)).length,
    [exploredSet]
  );

  const currentModalTrait = modalIndex !== null ? SIX_TRAITS[modalIndex] : null;

  return (
    <div
      className={`min-h-screen bg-gradient-to-b from-sky-100 via-amber-50/75 to-emerald-50 text-slate-800 transition-all duration-300 ${
        largeTextMode ? 'text-lg md:text-xl' : 'text-base'
      }`}
    >
      {/* 繪本微動畫樣式 */}
      <style>{`
        @keyframes starFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-6px) rotate(2deg); }
        }
        @keyframes gentlePop {
          0% { opacity: 0; transform: scale(0.96) translateY(8px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-star-float {
          animation: starFloat 4.2s ease-in-out infinite;
        }
        .animate-gentle-pop {
          animation: gentlePop 0.25s ease-out forwards;
        }
      `}</style>

      {/* 頂部導航列 */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b-2 border-amber-200/80 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* 左側主題標題 */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-400 to-rose-400 flex items-center justify-center text-white shadow-md shrink-0">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg sm:text-xl md:text-2xl text-slate-900 tracking-tight leading-tight">
                ⭐ 中學究竟想要怎樣的學生？
              </h1>
              <p className="text-xs sm:text-sm text-emerald-700 font-semibold">
                小六升中星光探險指南 · 點亮 6 顆核心特質星星與詞彙補給站
              </p>
            </div>
          </div>

          {/* 右側控制列：探索進度、詞彙小辭典、簡報大字、返回大樹／首頁 */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
            {/* 探索進度徽章 */}
            <div className="flex items-center gap-2 bg-amber-50 border-2 border-amber-200 px-3 py-1.5 rounded-full">
              <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
              <span className="text-xs sm:text-sm font-extrabold text-amber-900">
                已探索 {exploredCount} / {SIX_TRAITS.length} 星
              </span>
            </div>

            {/* 詞彙小辭典／理解補給站切換按鈕 */}
            <button
              type="button"
              onClick={() => setShowDictionary((prev) => !prev)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-extrabold border-2 transition-all cursor-pointer ${
                showDictionary
                  ? 'bg-emerald-600 text-white border-emerald-700 shadow-md'
                  : 'bg-emerald-50 text-emerald-900 border-emerald-300 hover:bg-emerald-100'
              }`}
            >
              <BookOpenCheck className="w-4 h-4" />
              <span>{showDictionary ? '隱藏詞彙補給站' : '詞彙小辭典'}</span>
            </button>

            {/* 簡報大字模式 */}
            <button
              type="button"
              onClick={() => setLargeTextMode((prev) => !prev)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs sm:text-sm font-bold border-2 transition-all cursor-pointer ${
                largeTextMode
                  ? 'bg-indigo-600 text-white border-indigo-700 shadow-md'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50'
              }`}
            >
              <Type className="w-4 h-4" />
              <span>{largeTextMode ? '簡報大字：開' : '簡報大字'}</span>
            </button>

            {/* 返回大樹／首頁按鈕 */}
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-extrabold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>返回大樹／首頁</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 sm:py-8 space-y-8">
        {/* 童話繪本開場導覽卡 */}
        <section className="bg-white/95 rounded-[2rem] p-5 sm:p-7 border-2 border-emerald-200 shadow-md relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs sm:text-sm font-extrabold">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>給小六準中學生的一封星光地圖</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
                中學不是只看考卷分數，更喜歡這{' '}
                <span className="text-emerald-600 underline decoration-amber-400 decoration-4 underline-offset-4">
                  6 種閃亮特質
                </span>
                ！
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
                你可以先點亮下方的 <strong>6 顆核心特質星星</strong>，看看每個詞彙究竟是什麼意思、在生活裡長什麼樣子；也可以隨時打開{' '}
                <strong>「詞彙小辭典」</strong>，快速對照「內在動機」、「邏輯推理」、「多觀察多問為什麼」等詞彙的白話補充！
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openTraitModal(0)}
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white font-extrabold text-sm sm:text-base shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <Star className="w-5 h-5 fill-white" />
                <span>從第 1 顆星開始導覽</span>
              </button>
              <button
                type="button"
                onClick={() => setShowDictionary((prev) => !prev)}
                className="flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border-2 border-emerald-300 font-extrabold text-sm sm:text-base transition-all cursor-pointer"
              >
                <Lightbulb className="w-5 h-5 text-amber-500 fill-amber-400" />
                <span>詞彙理解補給站</span>
              </button>
            </div>
          </div>
        </section>

        {/* 主畫面：中學想遇見的 6 顆閃亮星星／探險徽章 */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <Star className="w-6 h-6 text-amber-500 fill-amber-400" />
              <span>6 顆核心特質星星徽章（點擊星星聚焦或放大看故事）</span>
            </h3>
            {selectedFilterId !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedFilterId('all')}
                className="self-start sm:self-auto text-sm font-extrabold text-emerald-700 hover:text-emerald-900 underline cursor-pointer"
              >
                顯示全部 6 顆星星
              </button>
            )}
          </div>

          {/* 6 顆星星徽章快速點選列 */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {SIX_TRAITS.map((trait, idx) => {
              const isExplored = exploredSet.has(trait.id);
              const isSelected = selectedFilterId === trait.id;
              return (
                <button
                  key={trait.id}
                  type="button"
                  onClick={() => {
                    recordExplored(trait.id);
                    setSelectedFilterId((prev) => (prev === trait.id ? 'all' : trait.id));
                  }}
                  className={`group relative rounded-3xl p-4 border-2 transition-all text-center flex flex-col items-center justify-between cursor-pointer ${
                    isSelected
                      ? `bg-gradient-to-b ${trait.gradient} text-white border-transparent shadow-xl scale-[1.03]`
                      : `bg-white hover:bg-amber-50/60 text-slate-800 ${
                          isExplored ? 'border-amber-300' : 'border-slate-200'
                        } shadow-sm hover:shadow-md hover:-translate-y-1`
                  }`}
                >
                  <div className="w-full flex items-center justify-between text-[11px] font-extrabold mb-1">
                    <span
                      className={`px-2 py-0.5 rounded-full ${
                        isSelected ? 'bg-white/25 text-white' : trait.badgeColor
                      }`}
                    >
                      {trait.numberLabel}
                    </span>
                    {isExplored && (
                      <CheckCircle2
                        className={`w-4 h-4 ${
                          isSelected ? 'text-yellow-200' : 'text-emerald-500'
                        }`}
                      />
                    )}
                  </div>

                  <div className="my-1.5 group-hover:scale-105 transition-transform">
                    <TraitAnimatedIllustration type={trait.artType} size="md" />
                  </div>

                  <div className="font-extrabold text-sm sm:text-base leading-snug mt-1">
                    {trait.title}
                  </div>
                  <div
                    className={`text-[11px] font-semibold mt-1 line-clamp-1 ${
                      isSelected ? 'text-white/90' : 'text-slate-500'
                    }`}
                  >
                    {trait.shortTag}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 可一鍵切換的「詞彙小辭典／理解補給站」區塊 */}
        {showDictionary && (
          <section className="bg-white rounded-[2rem] p-6 sm:p-7 border-4 border-emerald-200 shadow-lg space-y-5 animate-gentle-pop">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-100 pb-4">
              <div>
                <span className="inline-block text-xs font-extrabold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full mb-1">
                  AI 詞彙理解補給站
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  📖 詞彙小辭典：幫小六生拆解「聽起來有點抽象」的詞彙！
                </h3>
                <p className="text-slate-600 text-sm sm:text-base mt-0.5">
                  把每個詞彙拆成「一句白話意思」、「不是什麼／是什麼」與「生活例子」，一眼就懂！
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowDictionary(false)}
                className="flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>收合辭典</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {VOCAB_DICTIONARY.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-2xl bg-gradient-to-b from-amber-50/70 to-white p-4 border-2 border-amber-200/80 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                        {entry.category}
                      </span>
                      <div className="w-12 h-12 shrink-0">
                        <TraitAnimatedIllustration type={entry.artType} size="md" />
                      </div>
                    </div>
                    <h4 className="font-extrabold text-lg text-slate-900">{entry.word}</h4>
                    <p className="text-sm sm:text-base font-semibold text-slate-700">
                      {entry.simpleDefinition}
                    </p>
                    <div className="text-xs sm:text-sm space-y-1 bg-white p-3 rounded-xl border border-slate-100">
                      <p className="text-rose-700 font-semibold">✖ {entry.notThis}</p>
                      <p className="text-emerald-800 font-bold">✔ {entry.isThis}</p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-amber-900 bg-amber-100/70 px-3 py-2 rounded-xl font-semibold">
                    💡 例子：{entry.example}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 六大特質深入詳解卡片區 */}
        <section className="space-y-5">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              {selectedFilterId === 'all'
                ? '🌟 六大核心特質完整詳解（點擊任一卡片可放大翻頁講解）'
                : '🔍 已為你聚焦選中的核心特質'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleTraits.map((trait) => {
              const originalIndex = SIX_TRAITS.findIndex((t) => t.id === trait.id);
              const isExplored = exploredSet.has(trait.id);

              return (
                <article
                  key={trait.id}
                  className={`${trait.cardBg} rounded-[2rem] border-2 ${trait.borderColor} shadow-sm hover:shadow-xl transition-all duration-200 overflow-hidden flex flex-col justify-between animate-gentle-pop`}
                >
                  <div className="p-6 space-y-4">
                    {/* 卡片頂部：編號、探索狀態與放大按鈕 */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-extrabold bg-gradient-to-r ${trait.gradient} text-white shadow-sm`}
                        >
                          {trait.numberLabel}
                        </span>
                        {isExplored && (
                          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                            已點亮
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => openTraitModal(originalIndex)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-amber-100 text-slate-800 border border-slate-200 text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>放大看故事</span>
                      </button>
                    </div>

                    {/* 標題與動態 SVG 插畫 */}
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      <div className="shrink-0 animate-star-float">
                        <TraitAnimatedIllustration type={trait.artType} size="md" />
                      </div>
                      <div className="text-center sm:text-left space-y-1">
                        <h4 className={`text-xl sm:text-2xl font-extrabold ${trait.textColor}`}>
                          {trait.title}
                        </h4>
                        <p className="text-xs sm:text-sm font-bold text-slate-600">
                          {trait.shortTag}
                        </p>
                      </div>
                    </div>

                    {/* 核心重點提示 */}
                    <div className="p-3.5 rounded-2xl bg-white/90 border border-amber-200/90 text-slate-900 font-extrabold text-sm sm:text-base">
                      {trait.coreHighlight}
                    </div>

                    {/* 小六生易懂白話解釋 */}
                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
                      {trait.explanation}
                    </p>

                    {/* 詞彙拆解補充標籤列 */}
                    <div className="space-y-2 pt-1">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        🏷️ 詞彙拆解與理解補充：
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {trait.vocabBreakdowns.map((vb) => (
                          <div
                            key={vb.term}
                            className="bg-white/85 rounded-2xl p-3 border border-slate-200/80 text-xs sm:text-sm"
                          >
                            <div className="font-extrabold text-slate-900">
                              「{vb.term}」：{vb.plainMeaning}
                            </div>
                            <div className="text-emerald-800 font-semibold mt-0.5">
                              ✨ 小提醒：{vb.tip}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 生活化例子 */}
                    <div className="bg-white/95 rounded-2xl p-3.5 border border-emerald-200/80 text-xs sm:text-sm space-y-1">
                      <div className="font-extrabold text-emerald-800">🌱 中學生活小例子：</div>
                      <p className="text-slate-700 font-semibold leading-relaxed">
                        {trait.lifeExample}
                      </p>
                    </div>
                  </div>

                  {/* 卡片底部操作列 */}
                  <div className="px-6 py-3.5 bg-white/70 border-t border-slate-200/70 flex items-center justify-between text-xs sm:text-sm font-extrabold">
                    <span className="text-slate-600">{trait.schoolExpectation}</span>
                    <button
                      type="button"
                      onClick={() => openTraitModal(originalIndex)}
                      className="shrink-0 ml-3 inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-900 cursor-pointer"
                    >
                      <span>全螢幕翻頁</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 底部導覽列：快速返回大樹／首頁 或 打開詞彙小辭典 */}
        <footer className="pt-4 pb-8 flex flex-wrap items-center justify-between gap-3 border-t-2 border-slate-200/80">
          <button
            type="button"
            onClick={() => setShowDictionary((prev) => !prev)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-900 border-2 border-emerald-300 font-extrabold text-sm cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>{showDictionary ? '收合詞彙小辭典' : '查看全部詞彙小辭典'}</span>
          </button>

          {onBackHome && (
            <button
              type="button"
              onClick={onBackHome}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-extrabold text-sm sm:text-base shadow-md cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>返回中學成長樹首頁</span>
            </button>
          )}
        </footer>
      </main>

      {/* 放大故事翻頁彈窗（支援上一個／下一個與鍵盤左右方向鍵） */}
      {currentModalTrait && modalIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModalIndex(null)}
        >
          <div
            className="bg-white rounded-[2rem] max-w-2xl w-full border-4 border-amber-200 shadow-2xl overflow-hidden animate-gentle-pop"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 彈窗頂部列 */}
            <div
              className={`bg-gradient-to-r ${currentModalTrait.gradient} px-6 py-4 text-white flex items-center justify-between`}
            >
              <div className="flex items-center gap-2 font-extrabold text-sm sm:text-base">
                <Sparkles className="w-5 h-5 text-yellow-200" />
                <span>中學究竟想要怎樣的學生？</span>
                <span className="bg-white/25 px-2.5 py-0.5 rounded-full text-xs">
                  {modalIndex + 1} / {SIX_TRAITS.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setModalIndex(null)}
                className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/35 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="關閉視窗"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 彈窗內容 */}
            <div className="p-6 sm:p-8 space-y-5 max-h-[78vh] overflow-y-auto">
              <div className="bg-gradient-to-b from-amber-50/80 to-sky-50/60 rounded-3xl p-4 border-2 border-amber-100">
                <TraitAnimatedIllustration type={currentModalTrait.artType} size="lg" />
              </div>

              <div className="text-center space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {currentModalTrait.numberLabel} · {currentModalTrait.shortTag}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {currentModalTrait.title}
                </h3>
              </div>

              <div className="p-4 rounded-2xl bg-amber-100/80 border-2 border-amber-300 text-amber-950 font-extrabold text-base sm:text-lg text-center">
                {currentModalTrait.coreHighlight}
              </div>

              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                  📖 白話意思與中學期待
                </div>
                <p className="text-slate-800 text-base sm:text-lg leading-relaxed font-medium">
                  {currentModalTrait.explanation}
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                  🏷️ 核心詞彙拆解
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  {currentModalTrait.vocabBreakdowns.map((vb) => (
                    <div
                      key={vb.term}
                      className="bg-indigo-50/60 rounded-2xl p-3.5 border border-indigo-200/80"
                    >
                      <div className="font-extrabold text-slate-900 text-sm sm:text-base">
                        【{vb.term}】{vb.plainMeaning}
                      </div>
                      <div className="text-indigo-900 text-xs sm:text-sm font-semibold mt-1">
                        💡 {vb.tip}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-emerald-50/80 rounded-2xl p-5 border border-emerald-200 space-y-1.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                  🌟 生活化小例子
                </div>
                <p className="text-emerald-950 text-sm sm:text-base leading-relaxed font-semibold">
                  {currentModalTrait.lifeExample}
                </p>
              </div>
            </div>

            {/* 底部翻頁控制列 */}
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleStepModal(-1)}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 border-2 border-slate-200 font-bold text-slate-700 text-sm sm:text-base transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>上一個</span>
              </button>

              <button
                type="button"
                onClick={() => setModalIndex(null)}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm sm:text-base shadow-sm cursor-pointer"
              >
                明白啦！繼續探索
              </button>

              <button
                type="button"
                onClick={() => handleStepModal(1)}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 border-2 border-slate-200 font-bold text-slate-700 text-sm sm:text-base transition-all cursor-pointer"
              >
                <span>下一個</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}