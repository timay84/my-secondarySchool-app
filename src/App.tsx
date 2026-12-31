import { useState, useMemo, useEffect } from 'react';
import {
  Sparkles,
  TreePine,
  ArrowLeft,
  Home,
  BookOpen,
  Compass,
  Palette,
  Zap,
  Heart,
  Users,
  Award,
  ChevronLeft,
  ChevronRight,
  X,
  Star,
  Maximize2,
  Type,
  Lightbulb,
  Sprout,
  CheckCircle2
} from 'lucide-react';

interface AnimatedIllustrationProps {
  type: string;
  size?: 'md' | 'lg';
}

interface GrowthItem {
  id: string;
  title: string;
  art: string;
  explanation: string;
  example?: string;
  highlightQuote?: string;
  subtitle?: string;
  badge?: string;
}

interface BranchGroup {
  id: string;
  title: string;
  subtitle: string;
  items: GrowthItem[];
}

interface BranchConfig {
  id: string;
  title: string;
  tagline: string;
  color: string;
  bgLight: string;
  borderCol: string;
  textCol: string;
  badgeCol: string;
  icon: typeof BookOpen;
  highlightNote?: string;
  hasActivityLink?: boolean;
  groups: BranchGroup[];
}

interface StoryModalState {
  items: GrowthItem[];
  index: number;
  categoryTitle: string;
  accentColor: string;
}

/**
 * 內建繪本風動態 SVG 插畫工廠
 * 完全純程式碼向量動畫，離線或投影 100% 清晰流暢，不依賴外部圖片
 */
const AnimatedIllustration = ({ type, size = 'md' }: AnimatedIllustrationProps) => {
  const dim = size === 'lg' ? 'w-44 h-44' : 'w-24 h-24';

  const renderArtwork = () => {
    switch (type) {
      // --- 樹根持份者 ---
      case 'root-school':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FEF3C7" />
            <rect x="28" y="52" width="64" height="42" rx="6" fill="#F87171" />
            <polygon points="22,54 60,26 98,54" fill="#DC2626" />
            <circle cx="60" cy="43" r="8" fill="#FEF9C3" />
            <path d="M60 39 L60 43 L63 45" stroke="#92400E" strokeWidth="2" strokeLinecap="round" fill="none" />
            <rect x="52" y="70" width="16" height="24" rx="3" fill="#FDE68A" />
            <rect x="35" y="62" width="10" height="10" rx="2" fill="#E0F2FE" />
            <rect x="75" y="62" width="10" height="10" rx="2" fill="#E0F2FE" />
            <g className="animate-bounce" style={{ transformOrigin: '60px 20px' }}>
              <path d="M60 12 L60 25" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
              <polygon points="60,12 74,16 60,21" fill="#FBBF24" />
            </g>
          </svg>
        );
      case 'root-parents':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FCE7F3" />
            <path d="M30 78 Q60 45 90 78" fill="#FDBA74" opacity="0.5" />
            <circle cx="44" cy="54" r="10" fill="#FB923C" />
            <circle cx="76" cy="54" r="10" fill="#F472B6" />
            <circle cx="60" cy="64" r="8" fill="#34D399" />
            <path d="M32 88 C32 72, 56 72, 56 88" fill="#FB923C" />
            <path d="M64 88 C64 72, 88 72, 88 88" fill="#F472B6" />
            <path d="M49 90 C49 77, 71 77, 71 90" fill="#34D399" />
            <path
              d="M60 36 C56 30, 48 32, 48 39 C48 45, 60 51, 60 51 C60 51, 72 45, 72 39 C72 32, 64 30, 60 36 Z"
              fill="#EF4444"
              className="animate-pulse"
            />
          </svg>
        );
      case 'root-alumni':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#E0F2FE" />
            <polygon points="60,26 92,40 60,54 28,40" fill="#1E3A8A" />
            <rect x="44" y="48" width="32" height="12" rx="4" fill="#2563EB" />
            <path d="M88 42 L88 60" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <circle cx="88" cy="62" r="4" fill="#FBBF24" />
            <path d="M35 84 Q60 66 85 84" stroke="#10B981" strokeWidth="8" strokeLinecap="round" fill="none" />
            <circle cx="60" cy="84" r="10" fill="#FBBF24" className="animate-ping" style={{ animationDuration: '3s' }} />
            <circle cx="60" cy="84" r="7" fill="#F59E0B" />
          </svg>
        );
      case 'root-partners':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#DCFCE7" />
            <circle cx="60" cy="54" r="24" fill="#38BDF8" />
            <path d="M46 44 Q56 38 64 48 T76 56 Q68 68 54 64 T44 50 Z" fill="#4ADE80" />
            <ellipse
              cx="60"
              cy="54"
              rx="34"
              ry="12"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="3"
              strokeDasharray="6 4"
              className="animate-spin"
              style={{ transformOrigin: '60px 54px', animationDuration: '12s' }}
            />
            <circle cx="42" cy="88" r="7" fill="#F472B6" />
            <circle cx="60" cy="88" r="7" fill="#FBBF24" />
            <circle cx="78" cy="88" r="7" fill="#60A5FA" />
          </svg>
        );

      // --- 學術 ---
      case 'lang':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FEF3C7" />
            <rect x="26" y="46" width="68" height="44" rx="6" fill="#F59E0B" />
            <path d="M30 48 Q45 42 60 50 Q75 42 90 48 L90 84 Q75 78 60 86 Q45 78 30 84 Z" fill="#FFFBEB" />
            <line x1="60" y1="50" x2="60" y2="86" stroke="#D97706" strokeWidth="2" />
            <g className="animate-bounce">
              <rect x="44" y="20" width="34" height="20" rx="10" fill="#38BDF8" />
              <polygon points="52,40 58,46 62,40" fill="#38BDF8" />
              <circle cx="54" cy="30" r="2.2" fill="#FFF" />
              <circle cx="61" cy="30" r="2.2" fill="#FFF" />
              <circle cx="68" cy="30" r="2.2" fill="#FFF" />
            </g>
          </svg>
        );
      case 'math':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#DBEAFE" />
            <polygon points="60,24 92,84 28,84" fill="#93C5FD" stroke="#2563EB" strokeWidth="3" strokeLinejoin="round" />
            <circle cx="60" cy="62" r="14" fill="#FEF08A" stroke="#D97706" strokeWidth="2.5" />
            <g className="animate-pulse">
              <text x="34" y="42" fontSize="16" fontWeight="bold" fill="#1D4ED8">+</text>
              <text x="80" y="42" fontSize="16" fontWeight="bold" fill="#DC2626">÷</text>
              <text x="55" y="67" fontSize="15" fontWeight="bold" fill="#92400E">π</text>
            </g>
          </svg>
        );
      case 'science':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#D1FAE5" />
            <circle cx="60" cy="60" r="8" fill="#10B981" />
            <g style={{ transformOrigin: '60px 60px' }} className="animate-spin">
              <ellipse cx="60" cy="60" rx="36" ry="13" fill="none" stroke="#059669" strokeWidth="2.5" />
              <ellipse cx="60" cy="60" rx="36" ry="13" fill="none" stroke="#0284C7" strokeWidth="2.5" transform="rotate(60 60 60)" />
              <ellipse cx="60" cy="60" rx="36" ry="13" fill="none" stroke="#D97706" strokeWidth="2.5" transform="rotate(120 60 60)" />
              <circle cx="96" cy="60" r="4" fill="#F59E0B" />
            </g>
          </svg>
        );
      case 'humanities':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FCE7F3" />
            <circle cx="60" cy="62" r="28" fill="#60A5FA" />
            <path d="M44 48 Q58 42 66 54 T78 66 Q65 78 48 70 Z" fill="#4ADE80" />
            <g className="animate-bounce">
              <circle cx="60" cy="28" r="10" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
              <line x1="67" y1="35" x2="76" y2="44" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
            </g>
          </svg>
        );
      case 'dse':
      case 'ib':
      case 'ial':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill={type === 'dse' ? '#FEF3C7' : type === 'ib' ? '#E0E7FF' : '#CCFBF1'} />
            <path d="M26 84 Q60 54 94 84" fill="none" stroke="#F59E0B" strokeWidth="10" strokeLinecap="round" />
            <path d="M36 84 Q60 64 84 84" fill="none" stroke="#3B82F6" strokeWidth="6" strokeLinecap="round" />
            <g className="animate-bounce">
              <polygon points="60,22 66,34 79,36 69,45 72,58 60,51 48,58 51,45 41,36 54,34" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
            </g>
            <rect x="40" y="76" width="40" height="20" rx="8" fill="#1E293B" />
            <text x="60" y="90" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFF">
              {type.toUpperCase()}
            </text>
          </svg>
        );

      // --- 視野 ---
      case 'reading':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FEF3C7" />
            <path d="M26 74 Q44 66 60 76 Q76 66 94 74 L94 92 Q76 84 60 94 Q44 84 26 92 Z" fill="#F97316" />
            <path d="M30 72 Q45 64 60 74 Q75 64 90 72 L90 88 Q75 80 60 90 Q45 80 30 88 Z" fill="#FFFBEB" />
            <g className="animate-pulse">
              <circle cx="44" cy="44" r="5" fill="#FBBF24" />
              <circle cx="60" cy="32" r="7" fill="#38BDF8" />
              <circle cx="77" cy="46" r="5" fill="#F472B6" />
              <path d="M60 68 L60 42" stroke="#FBBF24" strokeWidth="2" strokeDasharray="3 3" />
            </g>
          </svg>
        );
      case 'mentors':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#E0F2FE" />
            <circle cx="46" cy="46" r="11" fill="#3B82F6" />
            <path d="M30 84 C30 64, 62 64, 62 84" fill="#3B82F6" />
            <circle cx="76" cy="58" r="8" fill="#F59E0B" />
            <path d="M64 86 C64 72, 88 72, 88 86" fill="#F59E0B" />
            <path d="M62 36 L78 26 L74 36 L82 36 L68 48 Z" fill="#FBBF24" className="animate-bounce" />
          </svg>
        );
      case 'language2':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FCE7F3" />
            <rect x="24" y="34" width="42" height="26" rx="10" fill="#EC4899" />
            <text x="45" y="51" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFF">Hello!</text>
            <g className="animate-bounce">
              <rect x="52" y="62" width="44" height="26" rx="10" fill="#8B5CF6" />
              <text x="74" y="79" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FFF">Bonjour!</text>
            </g>
          </svg>
        );
      case 'multicultural':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#DCFCE7" />
            <circle cx="60" cy="62" r="24" fill="#34D399" />
            <circle cx="60" cy="28" r="7" fill="#FBBF24" />
            <circle cx="92" cy="54" r="7" fill="#F472B6" />
            <circle cx="80" cy="90" r="7" fill="#60A5FA" />
            <circle cx="40" cy="90" r="7" fill="#FB923C" />
            <circle cx="28" cy="54" r="7" fill="#A78BFA" />
            <circle cx="60" cy="62" r="30" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 4" className="animate-spin" style={{ transformOrigin: '60px 62px', animationDuration: '10s' }} />
          </svg>
        );
      case 'exchange':
      case 'study-tour':
      case 'overseas-training':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#DBEAFE" />
            <circle cx="60" cy="66" r="26" fill="#60A5FA" />
            <path d="M46 58 Q58 50 68 62 T78 72 Q62 82 48 72 Z" fill="#4ADE80" />
            <g className="animate-bounce">
              <path d="M36 38 L84 26 L68 42 L74 50 L60 44 L44 50 L50 40 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
            </g>
          </svg>
        );
      case 'dorm':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FEF3C7" />
            <rect x="32" y="48" width="56" height="40" rx="6" fill="#FB923C" />
            <polygon points="26,50 60,26 94,50" fill="#EA580C" />
            <rect x="44" y="60" width="14" height="14" rx="2" fill="#FEF08A" className="animate-pulse" />
            <rect x="64" y="60" width="14" height="14" rx="2" fill="#FEF08A" className="animate-pulse" />
            <path d="M74 24 C78 20, 84 24, 80 30" stroke="#94A3B8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </svg>
        );
      case 'europe-music':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#F3E8FF" />
            <ellipse cx="52" cy="74" rx="14" ry="18" fill="#D97706" />
            <rect x="49" y="34" width="6" height="30" rx="2" fill="#92400E" />
            <g className="animate-bounce">
              <circle cx="78" cy="46" r="5" fill="#EC4899" />
              <path d="M82 46 L82 28 L92 31 L92 36 L82 33" fill="#EC4899" />
            </g>
          </svg>
        );
      case 'volunteer':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FFE4E6" />
            <path d="M28 74 Q42 88 60 82 Q78 88 92 74" fill="none" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
            <path
              d="M60 44 C53 34, 38 38, 38 50 C38 62, 60 72, 60 72 C60 72, 82 62, 82 50 C82 38, 67 34, 60 44 Z"
              fill="#F43F5E"
              className="animate-pulse"
            />
          </svg>
        );

      // --- 才藝 ---
      case 'drama':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FEF3C7" />
            <rect x="28" y="36" width="32" height="38" rx="14" fill="#FBBF24" />
            <path d="M36 56 Q44 64 52 56" stroke="#92400E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="39" cy="48" r="2.5" fill="#92400E" />
            <circle cx="49" cy="48" r="2.5" fill="#92400E" />
            <g className="animate-bounce">
              <rect x="58" y="44" width="32" height="38" rx="14" fill="#60A5FA" />
              <path d="M66 68 Q74 60 82 68" stroke="#1E3A8A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <circle cx="69" cy="56" r="2.5" fill="#1E3A8A" />
              <circle cx="79" cy="56" r="2.5" fill="#1E3A8A" />
            </g>
          </svg>
        );
      case 'dance':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FCE7F3" />
            <circle cx="60" cy="34" r="9" fill="#EC4899" />
            <g className="animate-bounce">
              <path d="M36 48 Q60 38 84 44" stroke="#EC4899" strokeWidth="5" strokeLinecap="round" fill="none" />
              <polygon points="60,44 42,74 78,74" fill="#F472B6" />
              <path d="M52 74 L44 92 M68 74 L80 88" stroke="#DB2777" strokeWidth="5" strokeLinecap="round" />
            </g>
          </svg>
        );
      case 'choir':
      case 'music':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#E0E7FF" />
            <circle cx="42" cy="64" r="9" fill="#6366F1" />
            <circle cx="60" cy="60" r="10" fill="#8B5CF6" />
            <circle cx="78" cy="64" r="9" fill="#EC4899" />
            <g className="animate-bounce">
              <circle cx="46" cy="36" r="4" fill="#F59E0B" />
              <path d="M49 36 L49 22 L58 25 L58 29 L49 26" fill="#F59E0B" />
              <circle cx="72" cy="32" r="4" fill="#10B981" />
              <path d="M75 32 L75 18 L84 21 L84 25 L75 22" fill="#10B981" />
            </g>
          </svg>
        );
      case 'orchestra':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FEF3C7" />
            <path d="M34 62 L76 48 L76 76 Z" fill="#F59E0B" />
            <circle cx="80" cy="62" r="12" fill="#D97706" />
            <path d="M32 82 L88 38" stroke="#78350F" strokeWidth="3" strokeLinecap="round" className="animate-pulse" />
          </svg>
        );
      case 'debate':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#DBEAFE" />
            <rect x="24" y="36" width="38" height="24" rx="8" fill="#2563EB" />
            <text x="43" y="52" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFF">正方</text>
            <g className="animate-bounce">
              <rect x="58" y="60" width="38" height="24" rx="8" fill="#F97316" />
              <text x="77" y="76" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FFF">反方</text>
            </g>
          </svg>
        );
      case 'sports':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#DCFCE7" />
            <g className="animate-bounce">
              <circle cx="60" cy="54" r="22" fill="#F97316" stroke="#9A3412" strokeWidth="2.5" />
              <path d="M38 54 L82 54 M60 32 L60 76" stroke="#9A3412" strokeWidth="2" />
              <path d="M44 39 Q60 54 44 69 M76 39 Q60 54 76 69" stroke="#9A3412" strokeWidth="2" fill="none" />
            </g>
            <ellipse cx="60" cy="88" rx="18" ry="4" fill="#86EFAC" />
          </svg>
        );
      case 'academic-team':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#E0F2FE" />
            <rect x="38" y="42" width="44" height="36" rx="8" fill="#3B82F6" />
            <circle cx="50" cy="56" r="5" fill="#FEF08A" className="animate-ping" style={{ animationDuration: '2.5s' }} />
            <circle cx="70" cy="56" r="5" fill="#FEF08A" />
            <rect x="48" y="67" width="24" height="5" rx="2" fill="#93C5FD" />
            <line x1="60" y1="42" x2="60" y2="28" stroke="#1D4ED8" strokeWidth="3" />
            <circle cx="60" cy="26" r="5" fill="#F59E0B" />
          </svg>
        );
      case 'interest-team':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FEF9C3" />
            <path d="M60 28 C40 28, 28 44, 30 62 C32 76, 46 72, 52 78 C56 82, 54 90, 66 90 C84 90, 92 74, 90 56 C88 38, 76 28, 60 28 Z" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
            <circle cx="48" cy="46" r="5" fill="#EF4444" />
            <circle cx="66" cy="42" r="5" fill="#3B82F6" />
            <circle cx="76" cy="58" r="5" fill="#10B981" />
            <circle cx="46" cy="64" r="5" fill="#A855F7" className="animate-pulse" />
          </svg>
        );

      // --- 能力 ---
      case 'time-mgmt':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FEF3C7" />
            <circle cx="60" cy="60" r="28" fill="#FFF" stroke="#F59E0B" strokeWidth="4" />
            <path d="M60 60 L60 40 A20 20 0 0 1 78 68 Z" fill="#FBBF24" />
            <line x1="60" y1="60" x2="60" y2="42" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
            <line x1="60" y1="60" x2="74" y2="66" stroke="#B45309" strokeWidth="3" strokeLinecap="round" className="animate-spin" style={{ transformOrigin: '60px 60px', animationDuration: '6s' }} />
          </svg>
        );
      case 'self-mgmt':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#DBEAFE" />
            <circle cx="60" cy="60" r="28" fill="#FFF" stroke="#2563EB" strokeWidth="3.5" />
            <polygon points="60,38 66,60 60,82 54,60" fill="#EF4444" className="animate-pulse" />
            <circle cx="60" cy="60" r="4" fill="#1E293B" />
          </svg>
        );
      case 'self-motivated':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FFE4E6" />
            <g className="animate-bounce">
              <path d="M60 24 C74 40, 76 62, 70 76 L50 76 C44 62, 46 40, 60 24 Z" fill="#F43F5E" />
              <circle cx="60" cy="50" r="7" fill="#E0F2FE" />
              <polygon points="50,66 38,78 50,76" fill="#FB923C" />
              <polygon points="70,66 82,78 70,76" fill="#FB923C" />
              <polygon points="54,76 60,94 66,76" fill="#FBBF24" />
            </g>
          </svg>
        );
      case 'independent-thinking':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FEF9C3" />
            <path d="M44 54 C44 40, 76 40, 76 54 C76 63, 68 67, 68 74 L52 74 C52 67, 44 63, 44 54 Z" fill="#FBBF24" className="animate-pulse" />
            <rect x="52" y="76" width="16" height="8" rx="3" fill="#64748B" />
            <path d="M60 24 L60 32 M32 54 L38 54 M82 54 L88 54 M38 34 L43 39 M82 34 L77 39" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      case 'critical-thinking':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#E0E7FF" />
            <line x1="60" y1="34" x2="60" y2="86" stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" />
            <rect x="44" y="84" width="32" height="6" rx="3" fill="#4F46E5" />
            <g className="animate-pulse">
              <line x1="32" y1="46" x2="88" y2="46" stroke="#6366F1" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M24 62 Q32 70 40 62 Z" fill="#F59E0B" />
              <path d="M80 62 Q88 70 96 62 Z" fill="#10B981" />
              <line x1="32" y1="46" x2="32" y2="62" stroke="#6366F1" strokeWidth="2" />
              <line x1="88" y1="46" x2="88" y2="62" stroke="#6366F1" strokeWidth="2" />
            </g>
          </svg>
        );
      case 'info-filter':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#CCFBF1" />
            <polygon points="30,38 90,38 68,66 68,84 52,88 52,66" fill="#14B8A6" />
            <circle cx="46" cy="28" r="4" fill="#94A3B8" />
            <circle cx="60" cy="26" r="4" fill="#F59E0B" />
            <circle cx="74" cy="28" r="4" fill="#94A3B8" />
            <polygon points="60,92 63,98 69,99 64,103 65,109 60,106 55,109 56,103 51,99 57,98" fill="#FBBF24" className="animate-bounce" />
          </svg>
        );
      case 'resilience':
      case 'failure-resilience':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#DCFCE7" />
            <g className="animate-bounce">
              <path d="M44 66 C44 46, 76 46, 76 66 C76 82, 44 82, 44 66 Z" fill="#22C55E" />
              <circle cx="60" cy="44" r="12" fill="#FEF08A" />
              <circle cx="56" cy="42" r="2" fill="#1E293B" />
              <circle cx="64" cy="42" r="2" fill="#1E293B" />
              <path d="M56 47 Q60 51 64 47" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round" />
            </g>
            <ellipse cx="60" cy="86" rx="22" ry="4" fill="#86EFAC" />
          </svg>
        );
      case 'fitness':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FFEDD5" />
            <g className="animate-bounce">
              <rect x="26" y="48" width="10" height="24" rx="4" fill="#EA580C" />
              <rect x="84" y="48" width="10" height="24" rx="4" fill="#EA580C" />
              <rect x="36" y="56" width="48" height="8" rx="3" fill="#475569" />
            </g>
          </svg>
        );
      case 'comfort-zone':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#F3E8FF" />
            <circle cx="48" cy="64" r="24" fill="none" stroke="#A855F7" strokeWidth="3" strokeDasharray="5 4" />
            <g className="animate-bounce">
              <circle cx="76" cy="46" r="8" fill="#F59E0B" />
              <path d="M66 66 L76 56 L88 64" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" fill="none" />
              <polygon points="84,32 87,38 93,39 88,43 89,49 84,46 79,49 80,43 75,39 81,38" fill="#FBBF24" />
            </g>
          </svg>
        );
      case 'creativity':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FCE7F3" />
            <path d="M30 74 A30 30 0 0 1 90 74" fill="none" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
            <path d="M36 74 A24 24 0 0 1 84 74" fill="none" stroke="#FBBF24" strokeWidth="5" strokeLinecap="round" />
            <path d="M42 74 A18 18 0 0 1 78 74" fill="none" stroke="#3B82F6" strokeWidth="5" strokeLinecap="round" />
            <circle cx="60" cy="34" r="6" fill="#FBBF24" className="animate-ping" style={{ animationDuration: '2.5s' }} />
          </svg>
        );
      case 'problem-solving':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#DBEAFE" />
            <rect x="34" y="44" width="24" height="24" rx="4" fill="#3B82F6" />
            <rect x="34" y="68" width="24" height="24" rx="4" fill="#10B981" />
            <rect x="58" y="68" width="24" height="24" rx="4" fill="#F59E0B" />
            <g className="animate-bounce">
              <rect x="64" y="36" width="22" height="22" rx="4" fill="#EC4899" />
            </g>
          </svg>
        );
      case 'flexibility':
      case 'adaptability':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#DCFCE7" />
            <path d="M60 88 Q54 64 60 44" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" fill="none" />
            <ellipse cx="48" cy="58" rx="12" ry="6" fill="#4ADE80" transform="rotate(-25 48 58)" />
            <ellipse cx="72" cy="52" rx="12" ry="6" fill="#22C55E" transform="rotate(25 72 52)" />
            <circle cx="60" cy="38" r="10" fill="#FBBF24" className="animate-pulse" />
          </svg>
        );
      case 'communication':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FEF3C7" />
            <circle cx="42" cy="54" r="10" fill="#3B82F6" />
            <path d="M28 84 C28 68, 56 68, 56 84" fill="#3B82F6" />
            <circle cx="78" cy="54" r="10" fill="#F97316" />
            <path d="M64 84 C64 68, 92 68, 92 84" fill="#F97316" />
            <path d="M52 34 L60 42 L68 34" stroke="#10B981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" className="animate-bounce" />
          </svg>
        );

      // --- 品格 ---
      case 'commitment':
      case 'responsibility':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#DBEAFE" />
            <path d="M60 28 L86 40 L86 64 C86 80, 60 92, 60 92 C60 92, 34 80, 34 64 L34 40 Z" fill="#2563EB" />
            <path d="M48 60 L57 69 L74 50" stroke="#FBBF24" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" className="animate-pulse" />
          </svg>
        );
      case 'empathy':
      case 'gratitude':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FCE7F3" />
            <path
              d="M60 42 C52 30, 34 34, 34 48 C34 62, 60 76, 60 76 C60 76, 86 62, 86 48 C86 34, 68 30, 60 42 Z"
              fill="#EC4899"
              className="animate-pulse"
            />
            <circle cx="48" cy="48" r="3" fill="#FFF" />
            <circle cx="72" cy="48" r="3" fill="#FFF" />
          </svg>
        );
      case 'teamwork':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#DCFCE7" />
            <circle cx="60" cy="36" r="9" fill="#3B82F6" />
            <circle cx="38" cy="74" r="9" fill="#F59E0B" />
            <circle cx="82" cy="74" r="9" fill="#10B981" />
            <path d="M60 46 L42 66 M60 46 L78 66 M48 74 L72 74" stroke="#64748B" strokeWidth="4" strokeLinecap="round" className="animate-pulse" />
          </svg>
        );
      case 'self-discipline':
      case 'perseverance':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FEF3C7" />
            <polygon points="30,86 60,34 90,86" fill="#94A3B8" />
            <polygon points="60,34 49,54 71,54" fill="#FFF" />
            <g className="animate-bounce">
              <line x1="60" y1="20" x2="60" y2="34" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
              <polygon points="60,20 75,24 60,29" fill="#EF4444" />
            </g>
          </svg>
        );
      case 'confidence':
      case 'integrity':
      case 'honesty':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FEF9C3" />
            <g className="animate-pulse">
              <polygon points="60,24 69,46 92,48 74,63 80,86 60,73 40,86 46,63 28,48 51,46" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
            </g>
            <circle cx="54" cy="54" r="2.5" fill="#78350F" />
            <circle cx="66" cy="54" r="2.5" fill="#78350F" />
            <path d="M55 61 Q60 66 65 61" stroke="#78350F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </svg>
        );

      // --- 實戰舞台活動 ---
      case 'eca':
      case 'house':
      case 'student-union':
      case 'prefect':
      case 'competitions':
      case 'community-service':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#E0F2FE" />
            <path d="M42 36 L78 36 L74 62 C72 72, 48 72, 46 62 Z" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
            <rect x="55" y="70" width="10" height="14" fill="#D97706" />
            <rect x="44" y="84" width="32" height="8" rx="3" fill="#92400E" />
            <circle cx="60" cy="24" r="5" fill="#F43F5E" className="animate-ping" style={{ animationDuration: '2.5s' }} />
          </svg>
        );

      // --- 友情 & 校園歸屬感 ---
      case 'exam-buddy':
      case 'adolescence':
      case 'lifelong-trust':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FFEDD5" />
            <circle cx="44" cy="52" r="11" fill="#FB923C" />
            <circle cx="76" cy="52" r="11" fill="#F472B6" />
            <path d="M28 86 C28 68, 60 68, 60 86" fill="#FB923C" />
            <path d="M60 86 C60 68, 92 68, 92 86" fill="#F472B6" />
            <path d="M52 34 C56 28, 64 28, 68 34" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" fill="none" className="animate-bounce" />
          </svg>
        );
      case 'big-sister':
      case 'give-back':
      case 'passing-torch':
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#FEF3C7" />
            <rect x="55" y="54" width="10" height="36" rx="4" fill="#B45309" />
            <path d="M48 54 L72 54 L68 62 L52 62 Z" fill="#F59E0B" />
            <g className="animate-pulse">
              <path d="M60 22 C72 34, 70 48, 60 52 C50 48, 48 34, 60 22 Z" fill="#F97316" />
              <path d="M60 32 C66 38, 65 46, 60 49 C55 46, 54 38, 60 32 Z" fill="#FEF08A" />
            </g>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="52" fill="#DCFCE7" />
            <circle cx="60" cy="60" r="24" fill="#34D399" className="animate-pulse" />
          </svg>
        );
    }
  };

  return (
    <div className={`${dim} mx-auto flex items-center justify-center select-none`}>
      {renderArtwork()}
    </div>
  );
};

/**
 * 完整互動資料樹狀架構
 */
const STAKEHOLDERS: GrowthItem[] = [
  {
    id: 'school',
    title: '學校',
    subtitle: '提供安全溫暖的成長搖籃',
    art: 'root-school',
    badge: '四大樹根之一',
    explanation:
      '學校就像肥沃的土壤與陽光溫室，為大家設計豐富的課程、籌辦各類學會與比賽，還有盡心教導的校長與老師每天守護著你。',
    example: '例如：圖書館的藏書、科學實驗室、課後拔尖補底班，都是學校為大家準備的成長養分！'
  },
  {
    id: 'parents',
    title: '家長',
    subtitle: '背後最堅實的愛與支持',
    art: 'root-parents',
    badge: '四大樹根之一',
    explanation:
      '爸爸媽媽是每天在背後默默替你打氣的頭號粉絲！無論你開心或遇到挫折，家裡永遠有溫暖的飯菜與耐心的聆聽。',
    example: '例如：早上叫你起床、陪你一起挑選中學校服、在你考試緊張時給你一個大大的擁抱。'
  },
  {
    id: 'alumni',
    title: '校友',
    subtitle: '走過同樣路途的師兄師姐',
    art: 'root-alumni',
    badge: '四大樹根之一',
    explanation:
      '畢業後的師兄師姐就像已經攀上大樹高處的夥伴，他們會帶著豐富的人生經驗回來分享，替學弟妹引路、設立獎學金。',
    example: '例如：校友日回來分享當醫生、工程師或藝術家的故事，讓你看見未來的更多可能！'
  },
  {
    id: 'partners',
    title: '合作夥伴',
    subtitle: '姊妹學校與活動舉辦機構',
    art: 'root-partners',
    badge: '四大樹根之一',
    explanation:
      '學校不是孤島！透過與海外姊妹學校、大學、社區機構及專業團體合作，把世界帶進校園，讓大家的學習舞台變得無限大。',
    example: '例如：與外地姊妹學校視像交流、邀請專業劇團或科研機構到校舉辦工作坊。'
  }
];

const GROWTH_ACTIVITIES: GrowthItem[] = [
  {
    id: 'act-eca',
    title: '聯課活動（ECA）',
    art: 'eca',
    explanation:
      '在課堂以外的興趣小組與學會，讓你按自己的熱愛選擇想學的新技能，在輕鬆快樂的氣氛中培養專長與合作精神。',
    example: '例如：參加機械人學會、烹飪社或天文學會，每週跟志同道合的朋友一起動手做！'
  },
  {
    id: 'act-house',
    title: '社（House 社際活動）',
    art: 'house',
    explanation:
      '一入學就會被分進所屬的「社」（例如紅、黃、藍、綠社），跨越不同年級像大家庭一樣，為了共同榮譽一起吶喊與奮鬥！',
    example: '例如：陸運會、水運會或社際歌唱比賽時，全社同學一起設計口號、練習與打氣。'
  },
  {
    id: 'act-su',
    title: '學生會',
    art: 'student-union',
    explanation:
      '由全校同學一人一票選出來的學生代表！學習籌辦大型全校活動、為同學爭取福利，就像經營一間迷你公司一樣精彩。',
    example: '例如：籌辦聖誕聯歡會、便服日，或是向學校反映同學對小食部或圖書館的建議。'
  },
  {
    id: 'act-prefect',
    title: '學生長（風紀 / Prefect）',
    art: 'prefect',
    explanation:
      '維持校園秩序與榜樣的小領袖！學會公正處事、溫柔而堅定地提醒同學遵守校規，也照顧剛入學的學弟妹。',
    example: '例如：早上在校門口微笑迎接同學、午息時協助維持秩序，成為老師最得力的小助手。'
  },
  {
    id: 'act-comp',
    title: '各類比賽',
    art: 'competitions',
    explanation:
      '無論是校際朗誦、辯論、體育聯賽還是創科比賽，都能訓練你在壓力下全力以赴，學會「贏得漂亮、輸得起」的運動家精神。',
    example: '例如：代表學校出戰學界籃球賽或數學奧林匹克，與全港高手切磋交流！'
  },
  {
    id: 'act-service',
    title: '社區服務',
    art: 'community-service',
    explanation:
      '走出校園走進社區，用實際行動關心長者、小朋友或保護環境，在幫助別人的同時發現自己也能讓世界變好一點點。',
    example: '例如：週末到長者中心探訪表演、參與賣旗籌款或海灘清潔義工活動。'
  }
];

const BRANCHES: BranchConfig[] = [
  {
    id: 'academics',
    title: '學術',
    tagline: '打開知識寶庫，探索世界運作的秘密',
    color: 'from-amber-400 to-orange-400',
    bgLight: 'bg-amber-50',
    borderCol: 'border-amber-300',
    textCol: 'text-amber-900',
    badgeCol: 'bg-amber-100 text-amber-800',
    icon: BookOpen,
    groups: [
      {
        id: 'acad-what',
        title: '學什麼',
        subtitle: '四大知識領域，培養不同的思考超能力',
        items: [
          {
            id: 'acad-lang',
            title: '語文的表達',
            art: 'lang',
            explanation:
              '不只是背課文和默書，而是學會把心裡的想法、感動與觀點，用流暢動人的文字或自信的說話傳遞給別人。',
            example: '例如：在早會上自信演講、寫一篇讓人讀了會心微笑的故事，或用英文與外國朋友暢談。'
          },
          {
            id: 'acad-math',
            title: '數學的邏輯',
            art: 'math',
            explanation:
              '訓練大腦像偵探一樣推理！從已知的線索一步步拆解謎題，建立嚴謹、有條理的思考秩序，以後遇到任何難題都不怕。',
            example: '例如：像破案一樣用代數找出未知數，或在生活中快速計算折扣與規劃零用錢。'
          },
          {
            id: 'acad-sci',
            title: '理科的底層物理規律',
            art: 'science',
            explanation:
              '探索大自然與宇宙運作的「隱藏說明書」，明白為什麼蘋果會落地、手機怎麼傳訊號、食物如何變成身體的能量。',
            example: '例如：親手做化學實驗觀察變色反應，或用顯微鏡看見葉片細胞的奇妙世界！'
          },
          {
            id: 'acad-hum',
            title: '文科的社會視角',
            art: 'humanities',
            explanation:
              '戴上歷史與人文的眼鏡，看懂人類社會如何演變、不同國家文化為何有差異，學會用更寬廣的角度關心世界。',
            example: '例如：從歷史故事中借鏡智慧，或在地理課認識氣候變化與世界各地的生活方式。'
          }
        ]
      },
      {
        id: 'acad-paths',
        title: '有哪些途徑',
        subtitle: '通往夢想大學的不同升學跑道',
        items: [
          {
            id: 'acad-dse',
            title: 'DSE（香港中學文憑試）',
            art: 'dse',
            explanation:
              '香港本地最主流的升學跑道！中、英、數等核心科目與你喜歡的選修科並重，成績獲香港及海外數百間大學認可。',
            example: '適合想穩紮穩打、靈活選擇本地或海外大學升學的同學。'
          },
          {
            id: 'acad-ib',
            title: 'IB（國際文憑課程）',
            art: 'ib',
            explanation:
              '強調全面發展、專題研習與批判思考的國際課程，鼓勵學生主動提問、做研究與參與社區服務，培養放眼全球的世界公民。',
            example: '例如：需要自己設計研究題目寫論文，並參與創意、運動與服務（CAS）活動。'
          },
          {
            id: 'acad-ial',
            title: 'IAL（國際高級程度課程）',
            art: 'ial',
            explanation:
              '英國體系的國際高考課程，最大的特色是可以集中火力在自己最擅長、最有興趣的 3 至 4 個學科上深入鑽研！',
            example: '例如：如果你特別熱愛數理化或經濟，可以專注在這些強項科目上發揮所長。'
          }
        ]
      }
    ]
  },
  {
    id: 'horizon',
    title: '視野',
    tagline: '走出課室看世界，讓眼界比天空更寬廣',
    color: 'from-sky-400 to-blue-500',
    bgLight: 'bg-sky-50',
    borderCol: 'border-sky-300',
    textCol: 'text-sky-900',
    badgeCol: 'bg-sky-100 text-sky-800',
    icon: Compass,
    groups: [
      {
        id: 'hor-knowledge',
        title: '見識廣博',
        subtitle: '打開認識世界的多扇窗戶',
        items: [
          {
            id: 'hor-reading',
            title: '看書',
            art: 'reading',
            explanation:
              '每一本書都是一道通往無數世界的任意門！在書本裡與古今中外的智者對話，不用出門也能遊歷太空、深海與歷史長河。',
            example: '例如：在午息時窩在圖書館讀一本科幻小說或名人傳記，發現全新的思考角度。'
          },
          {
            id: 'hor-mentors',
            title: '師長、學長、家長和合作夥伴專業引導',
            art: 'mentors',
            explanation:
              '站在巨人的肩膀上看世界！聽不同行業的過來人分享真實工作與人生經驗，幫你更早認識各行各業、少走彎路。',
            example: '例如：參加生涯規劃講座，聽機師、醫生、設計師或大學生師兄姐分享甘苦談。'
          },
          {
            id: 'hor-lang2',
            title: '第二外語（國際視野）',
            art: 'language2',
            explanation:
              '多學一種語言，就像多了一把魔法鑰匙！能直接聽懂另一種文化的笑話、歌曲與故事，與世界各地的朋友拉近距離。',
            example: '例如：在中學選修日文、法文、西班牙文或韓文，旅行時能自己用當地語言點餐交朋友！'
          },
          {
            id: 'hor-multi',
            title: '多種族同學',
            art: 'multicultural',
            explanation:
              '在日常上課與玩耍中認識不同族裔與文化背景的同學，學會欣賞彼此的節日、美食與習俗，自然地與世界接軌。',
            example: '例如：在文化日一起品嚐不同國家的傳統小吃，學會尊重差異、彼此包容。'
          }
        ]
      },
      {
        id: 'hor-exp',
        title: '體驗豐富',
        subtitle: '背起行囊，把世界變成你的教室',
        items: [
          {
            id: 'hor-exchange',
            title: '交流生',
            art: 'exchange',
            explanation:
              '走進外地校園當一陣子當地學生！親身體驗截然不同的上課方式、校園文化與生活日常，變得更加獨立自信。',
            example: '例如：到外地姊妹學校上課兩星期，住進接待家庭體驗當地生活。'
          },
          {
            id: 'hor-tour',
            title: '遊學團',
            art: 'study-tour',
            explanation:
              '邊走邊學的探索之旅！把課本裡的歷史古蹟、科學館與自然奇觀變成眼前真實觸摸得到的風景。',
            example: '例如：到北京參觀故宮長城、到新加坡參觀科學館，或到日本體驗環保科技。'
          },
          {
            id: 'hor-dorm',
            title: '宿舍',
            art: 'dorm',
            explanation:
              '離開家人的「小獨立練習場」！學習自己整理房間、規劃作息，並與室友朝夕相處、互相照顧，建立像家人般的情誼。',
            example: '例如：學習自己分配溫習與洗衣時間，晚上跟室友分享心事，學會體諒與溝通。'
          },
          {
            id: 'hor-europe',
            title: '歐洲音樂之旅',
            art: 'europe-music',
            explanation:
              '帶著心愛的樂器與歌聲飛往維也納、薩爾斯堡等音樂之都，在國際舞台與音樂大師指導下感受藝術的震撼！',
            example: '例如：跟學校管弦樂團或合唱團一起在歐洲古典音樂廳演出，獲得全場掌聲。'
          },
          {
            id: 'hor-volunteer',
            title: '義工之旅',
            art: 'volunteer',
            explanation:
              '走進偏遠山區或有需要的地方伸出援手，在教導當地小朋友或修建設施的過程中，發現自己的力量與幸福感。',
            example: '例如：到山區小學跟小朋友一起畫畫、玩遊戲，回來後更加珍惜現在擁有的一切。'
          },
          {
            id: 'hor-training',
            title: '海外集訓',
            art: 'overseas-training',
            explanation:
              '與校隊隊友一起到海外接受密集訓練與友誼賽切磋，在汗水與歡笑中突破體能與技術極限！',
            example: '例如：校隊暑假到外地體育學院集訓一週，技術突飛猛進，團隊默契也變得超強。'
          }
        ]
      }
    ]
  },
  {
    id: 'talents',
    title: '才藝',
    tagline: '多元發展與發掘潛能——遇見連你自己都驚喜的才能！',
    color: 'from-pink-400 to-rose-400',
    bgLight: 'bg-rose-50',
    borderCol: 'border-rose-300',
    textCol: 'text-rose-900',
    badgeCol: 'bg-rose-100 text-rose-800',
    icon: Palette,
    highlightNote: '✨ 核心理念：多元發展 ＋ 發掘潛能（你自己也不知道自己會有的能力！）',
    groups: [
      {
        id: 'tal-campus',
        title: '豐富的校園生活',
        subtitle: '九大才藝與興趣舞台，等你來大顯身手',
        items: [
          {
            id: 'tal-drama',
            title: '話劇團',
            art: 'drama',
            explanation:
              '站上聚光燈下化身不同角色！用聲音、表情與肢體演活一個個動人故事，就算平時害羞的同學也能在舞台上發光。',
            example: '例如：從寫劇本、做道具到上台公演，體驗幕前幕後團隊合作的魔力。'
          },
          {
            id: 'tal-dance',
            title: '舞蹈隊',
            art: 'dance',
            explanation:
              '隨著音樂節拍揮灑汗水，用肢體語言表達熱情與美感，在一次次排練中展現自信光芒與柔軟協調力。',
            example: '例如：中國舞、現代舞或街舞隊，在學校周年匯演贏得全場歡呼！'
          },
          {
            id: 'tal-choir',
            title: '合唱團',
            art: 'choir',
            explanation:
              '把高音、中音、低音交織成和諧天籟！不需要單打獨鬥，而是體驗集體呼吸與默契配合的震撼感動。',
            example: '例如：參加香港學校音樂節合唱比賽，大家一起為了同一個和弦努力練習。'
          },
          {
            id: 'tal-orch',
            title: '樂團',
            art: 'orchestra',
            explanation:
              '人人手持不同樂器（弦樂、管樂、敲擊樂），像聲音拼圖一樣在指揮棒下合奏出氣勢磅礴的樂章。',
            example: '例如：中樂團或管弦樂團，學會一邊演奏自己的樂器、一邊傾聽身邊隊友的旋律。'
          },
          {
            id: 'tal-debate',
            title: '辯論隊',
            art: 'debate',
            explanation:
              '訓練敏銳反應、資料搜集與有理有據的口才！在思想交鋒中學會從正反多角度看事情，說話更有說服力。',
            example: '例如：針對生活或社會議題準備論點，在台上自信地拆解對方的問題。'
          },
          {
            id: 'tal-sports',
            title: '體育',
            art: 'sports',
            explanation:
              '在球場、泳池與跑道上挑戰自我！不僅鍛鍊健康體魄，更能享受運動帶來的多巴胺快樂與隊友間的熱血情誼。',
            example: '例如：田徑、游泳、籃球、足球、羽毛球、乒乓球等，找到讓你熱愛流汗的運動！'
          },
          {
            id: 'tal-music',
            title: '音樂',
            art: 'music',
            explanation:
              '從鋼琴、小提琴到流行樂隊 Band 房，讓旋律成為陪伴中學成長、抒發喜怒哀樂的最佳心靈夥伴。',
            example: '例如：午息音樂會自彈自唱，或者跟同學組隊創作屬於你們的第一首歌。'
          },
          {
            id: 'tal-acad',
            title: '學術團隊',
            art: 'academic-team',
            explanation:
              '奧數、科學探究、機械人、編程等小隊，把課堂知識變成有趣的實驗、發明與挑戰賽，讓好奇心盡情奔跑！',
            example: '例如：一起動手編程控制機械車完成任務，或設計環保小發明參加創科展。'
          },
          {
            id: 'tal-interest',
            title: '興趣團隊',
            art: 'interest-team',
            explanation:
              '攝影、烹飪、園藝、棋藝、動漫、咖啡拉花等各式社團，讓你的任何小好奇都能找到盡情發揮的快樂天地！',
            example: '例如：在校園小農圃種出第一顆番茄，或用相機記錄校園最美的夕陽。'
          }
        ]
      }
    ]
  },
  {
    id: 'abilities',
    title: '能力',
    tagline: '帶得走的核心超能力，受用一生的成長武器',
    color: 'from-emerald-400 to-teal-500',
    bgLight: 'bg-emerald-50',
    borderCol: 'border-emerald-300',
    textCol: 'text-emerald-900',
    badgeCol: 'bg-emerald-100 text-emerald-800',
    icon: Zap,
    hasActivityLink: true,
    groups: [
      {
        id: 'abi-self',
        title: '自我掌舵力（做自己的小船長）',
        subtitle: '學會管理時間、目標與內在動力',
        items: [
          {
            id: 'abi-time',
            title: '時間管理',
            art: 'time-mgmt',
            highlightQuote: '⏰ 核心秘訣：先做「重要緊急」！雖然玩很重要，但學習更重要，所以要先學習後玩。',
            explanation:
              '升上中學科目變多、活動也變多，學會把事情分輕重緩急，先專心完成功課與溫習，之後玩遊戲或看漫畫就能玩得更安心盡興！',
            example: '例如：放學回家先花 1 小時完成明天要交的功課，再開心享受自由時間。'
          },
          {
            id: 'abi-selfmgmt',
            title: '自我管理',
            art: 'self-mgmt',
            explanation:
              '包含「自我策劃、訂立目標、反思」三大法寶！學會自己安排溫習時間表、為自己定下小目標，並在每次測驗後反思改進方法。',
            example: '例如：開學初定下「每天背 5 個英文生字」的目標，月底檢視自己做到了多少。'
          },
          {
            id: 'abi-motivated',
            title: 'Self-motivated（自我驅動）',
            art: 'self-motivated',
            explanation:
              '不用爸爸媽媽或老師在後面催促，自己心裡就裝了一顆小火箭引擎，因為好奇與熱愛而主動去探索、練習與進步！',
            example: '例如：遇到不懂的英文單字主動查字典，或為了準備表演自己在家多練幾遍。'
          },
          {
            id: 'abi-fitness',
            title: '體能',
            art: 'fitness',
            explanation:
              '強健的體魄是學習與追夢的超級電池！保持運動習慣，讓你上課精神百倍、跑得動、跳得高，有充足體力迎接各種挑戰。',
            example: '例如：每週保持跑步或打球習慣，考試週也能保持頭腦清醒不疲倦。'
          }
        ]
      },
      {
        id: 'abi-think',
        title: '智慧腦力（像偵探一樣思考）',
        subtitle: '獨立分析、篩選資訊與創意解難',
        items: [
          {
            id: 'abi-indep',
            title: '獨立思考',
            art: 'independent-thinking',
            explanation:
              '不盲目跟風，也不只是背標準答案，遇到問題先自己動腦筋想一想「為什麼會這樣？有沒有別的方法？」。',
            example: '例如：大家都在流行某件事時，先冷靜想想這件事是否真的適合自己。'
          },
          {
            id: 'abi-critical',
            title: '思辨能力',
            art: 'critical-thinking',
            explanation:
              '像公平的小法官一樣，客觀分析事情的正反兩面與背後證據，辨別真假與道理，不輕易下武斷結論。',
            example: '例如：討論「中學生應不應該帶手機上學」時，能同時列出好處與壞處再提出建議。'
          },
          {
            id: 'abi-filter',
            title: '資訊篩選',
            art: 'info-filter',
            explanation:
              '在網路與 AI 資訊爆炸的時代，學會像濾網一樣挑出真正可靠、有根據的資料，不被假消息或標題黨騙倒！',
            example: '例如：做專題報告時，懂得查證資料來源是否權威，而不是隨便複製第一個搜尋結果。'
          },
          {
            id: 'abi-creativity',
            title: '創意',
            art: 'creativity',
            explanation:
              '打破常規框框，把看似無關的點子混搭在一起，想出意想不到的新玩法、新設計或新解決方案！',
            example: '例如：把環保廢紙箱改造成會發光的班級吉祥物，讓全校眼前一亮。'
          },
          {
            id: 'abi-problem',
            title: '解決問題的能力',
            art: 'problem-solving',
            highlightQuote: '🧩 解題妙招：先做簡單的部分建立信心，難的題目與大家一起拆解，或主動請教老師！',
            explanation:
              '遇到大難題時不要慌張，把它切成一塊塊小拼圖！先完成會做的部分，卡關的地方找同學討論或勇敢舉手問老師。',
            example: '例如：做數學應用題時，先把題目條件畫出來，先算第一步，難點跟同學一起研究。'
          }
        ]
      },
      {
        id: 'abi-action',
        title: '行動與社交力（勇敢走向世界）',
        subtitle: '抗壓適應、跨出舒適圈與溫暖溝通',
        items: [
          {
            id: 'abi-resilience',
            title: '抗逆抗壓能力',
            art: 'resilience',
            explanation:
              '遇到考試壓力、比賽緊張或小小挫折時，懂得深呼吸調整心態，像不倒翁一樣穩住自己、越戰越勇！',
            example: '例如：測驗前感到緊張時，用深呼吸與正面鼓勵讓自己冷靜下來發揮實力。'
          },
          {
            id: 'abi-comfort',
            title: '走出舒適區的能力',
            art: 'comfort-zone',
            explanation:
              '勇敢舉手嘗試以前沒做過的事！只要跨出熟悉的「小圈圈」一步，就會發現自己原來能做到這麼多精彩的事。',
            example: '例如：第一次舉手報名參加朗誦比賽，或主動認識新班級裡的同學。'
          },
          {
            id: 'abi-flex',
            title: '靈活性',
            art: 'flexibility',
            explanation:
              '計畫趕不上變化時不死板！懂得像流水一樣隨機應變，這條路走不通就換另一條路，依然能順利到達終點。',
            example: '例如：戶外活動突然下雨，立刻靈活改為室內趣味遊戲，氣氛一樣熱鬧。'
          },
          {
            id: 'abi-adapt',
            title: '適應力',
            art: 'adaptability',
            explanation:
              '升上中學面對新環境、新科目與新朋友，就像小樹苗移種到更寬廣的土地上，很快就能扎根、找到節奏並開花！',
            example: '例如：從小學的幾科變成中學十多科，幾星期內就學會整理不同科目的筆記本。'
          },
          {
            id: 'abi-comm',
            title: '溝通能力',
            art: 'communication',
            highlightQuote: '🤝 溫暖關係：同學是夥伴，不是競爭對手；老師亦師亦友，可以一起課外討論！',
            explanation:
              '懂得清晰表達自己，也懂得專心傾聽別人！在友善互助的校園裡，同學是一起進步的好戰友，老師也是隨時歡迎你討論的好朋友。',
            example: '例如：下課後跟老師討論一本好書的心得，或與組員友善分工完成專題簡報。'
          }
        ]
      }
    ]
  },
  {
    id: 'character',
    title: '品格',
    tagline: '照亮自己也溫暖別人的內在光芒',
    color: 'from-violet-400 to-purple-500',
    bgLight: 'bg-purple-50',
    borderCol: 'border-purple-300',
    textCol: 'text-purple-900',
    badgeCol: 'bg-purple-100 text-purple-800',
    icon: Heart,
    hasActivityLink: true,
    groups: [
      {
        id: 'cha-all',
        title: '十一顆閃亮的品格寶石',
        subtitle: '點擊每一顆寶石，看看它如何讓你成為更棒的人',
        items: [
          {
            id: 'cha-commit',
            title: '承擔',
            art: 'commitment',
            explanation:
              '敢於舉手接下任務，遇到困難時不找藉口、不推卸給別人，勇敢把事情好好扛起來！',
            example: '例如：小組專題遇到進度落後時，主動說「這部分交給我來跟進吧！」'
          },
          {
            id: 'cha-resp',
            title: '責任感',
            art: 'responsibility',
            explanation:
              '答應別人的事一定盡力完成，對自己的選擇、功課與行為負責，做一個讓人放心的可靠夥伴。',
            example: '例如：身為班長或科長，每天準時收齊功課交給老師，從不馬虎。'
          },
          {
            id: 'cha-empathy',
            title: '同理心（共情能力）',
            art: 'empathy',
            explanation:
              '試著「穿別人的鞋子走路」，感受同學的開心、緊張與難過，在別人需要時遞上一句溫暖的安慰。',
            example: '例如：看到新同學一個人坐在角落，主動走過去邀請他一起吃午飯。'
          },
          {
            id: 'cha-team',
            title: '團隊合作',
            art: 'teamwork',
            explanation:
              '明白「一個人走得快，一群人走得遠」！欣賞隊友的優點、發揮各自所長互相補位，一起創造奇蹟。',
            example: '例如：接力賽跑或話劇演出時，台前演員與幕後工作人員齊心協力完成任務。'
          },
          {
            id: 'cha-disc',
            title: '自律',
            art: 'self-discipline',
            explanation:
              '在沒有老師和家長盯著的時候，依然能管好自己、遵守約定，把應該做的事情做好。',
            example: '例如：自修室裡安靜溫習，不偷玩手機，做自己真正的「小主人」。'
          },
          {
            id: 'cha-pers',
            title: '堅持毅力（堅毅）',
            art: 'perseverance',
            explanation:
              '像水滴石穿一樣，遇到枯燥的練習或困難的關卡也不輕言放棄，一天進步一點點，終會看見成果！',
            example: '例如：練習樂器或長跑時，每天堅持練習 20 分鐘，幾個月後驚豔全場。'
          },
          {
            id: 'cha-fail',
            title: '面對失敗時的韌性',
            art: 'failure-resilience',
            explanation:
              '跌倒了拍拍灰塵再站起來！失敗不是終點，而是告訴你「哪裡可以再進步」的寶貴經驗值。',
            example: '例如：比賽落敗或測驗失手後，擦乾眼淚檢討原因，下次再勇敢挑戰一次！'
          },
          {
            id: 'cha-conf',
            title: '信心、信念、自信',
            art: 'confidence',
            explanation:
              '相信自己獨一無二的價值與潛力，心中堅持做對的事，不隨波逐流，由內而外散發從容的光芒。',
            example: '例如：站在台上發表意見時，抬頭挺胸、眼神堅定地分享自己的想法。'
          },
          {
            id: 'cha-integ',
            title: '正直',
            art: 'integrity',
            explanation:
              '心裡有一把誠實善良的尺，就算沒有人看見，也堅持做正確、公平的事，不因利益而偏離原則。',
            example: '例如：在走廊撿到同學遺失的錢包，第一時間交到校務處物歸原主。'
          },
          {
            id: 'cha-honest',
            title: '誠信',
            art: 'honesty',
            explanation:
              '說話算話、真誠待人，不誇大也不欺騙，成為老師和同學眼中永遠值得信賴的好朋友。',
            example: '例如：答應了週末幫同學補習功課，就一定準時出現、用心教導。'
          },
          {
            id: 'cha-grat',
            title: '感恩',
            art: 'gratitude',
            explanation:
              '看見並珍惜身邊家人、老師、同學、校工叔叔姨姨與學校的付出，常懷一顆溫暖感謝的心。',
            example: '例如：每天向校工叔叔說聲「早晨、唔該」，在教師節寫張小卡片感謝老師。'
          }
        ]
      }
    ]
  },
  {
    id: 'friendship',
    title: '友情',
    tagline: '並肩走過青春歲月，收穫陪伴一生的摯友',
    color: 'from-orange-400 to-amber-500',
    bgLight: 'bg-orange-50',
    borderCol: 'border-orange-300',
    textCol: 'text-orange-900',
    badgeCol: 'bg-orange-100 text-orange-800',
    icon: Users,
    groups: [
      {
        id: 'fri-all',
        title: '中學友情的三大珍貴印記',
        subtitle: '為什麼中學同學往往會成為一輩子的好朋友？',
        items: [
          {
            id: 'fri-exam',
            title: '共同經歷升學壓力',
            art: 'exam-buddy',
            explanation:
              '一起熬過測驗考試、互相分享筆記與解題秘訣，在挑燈夜讀與彼此打氣中，成為並肩作戰的最佳戰友！',
            example: '例如：午息時一起在課室互相抽背單字，考試前傳訊息給對方加油打氣。'
          },
          {
            id: 'fri-teen',
            title: '青春期迷茫',
            art: 'adolescence',
            explanation:
              '在長大過程中的小煩惱、情緒起伏或對未來的迷茫時刻，有一個最懂你的同齡夥伴在身邊傾聽與陪伴。',
            example: '例如：放學後一起走回家聊心事，發現原來好朋友也有一樣的煩惱，瞬間就不孤單了！'
          },
          {
            id: 'fri-trust',
            title: '共同成長建立起來的信任',
            art: 'lifelong-trust',
            explanation:
              '一起大笑過、流汗過、為比賽歡呼過，這份在最純真年代裡慢慢累積的深厚信任，往往能陪伴你們走過一生。',
            example: '例如：就算畢業多年後大家各自忙碌，一通電話就能像中學時代那樣無話不談。'
          }
        ]
      }
    ]
  },
  {
    id: 'belonging',
    title: '校園歸屬感',
    tagline: '這裡不只是學校，更是永遠溫暖的第二個家',
    color: 'from-teal-400 to-cyan-500',
    bgLight: 'bg-teal-50',
    borderCol: 'border-teal-300',
    textCol: 'text-teal-900',
    badgeCol: 'bg-teal-100 text-teal-800',
    icon: Award,
    groups: [
      {
        id: 'bel-all',
        title: '代代相傳的校園溫度',
        subtitle: '從被照顧到照顧別人，讓愛一直在校園裡流動',
        items: [
          {
            id: 'bel-sister',
            title: '大姐姐計劃（學長姐陪伴）',
            art: 'big-sister',
            explanation:
              '剛升上中一不再害怕孤單！學校有熱心的師姐／師兄手把手帶你認識校園每個角落、解答功課與生活疑難。',
            example: '例如：開學第一週，大姐姐帶你熟悉飯堂、圖書館與特別室，還送你親手寫的歡迎卡！'
          },
          {
            id: 'bel-giveback',
            title: '畢業後回饋學校',
            art: 'give-back',
            explanation:
              '長大畢業後依然牽掛母校！帶著大學與社會的寶貴經驗回來舉辦講座、指導校隊或贊助活動，成為母校最驕傲的後盾。',
            example: '例如：畢業多年的校友週末回來義務指導辯論隊或樂團練習。'
          },
          {
            id: 'bel-torch',
            title: '薪火相傳',
            art: 'passing-torch',
            explanation:
              '當你從中一新生長成高年級的大哥哥大姐姐，換你把當年收到的愛、精神與好傳統像接力棒一樣傳給下一屆！',
            example: '例如：中一受過師姐照顧的你，升上中四後也主動報名成為照顧新生的大姐姐！'
          }
        ]
      }
    ]
  }
];

/**
 * 計算所有可探索節點總數（4 樹根 + 7 主枝所有末端詞彙 + 6 實戰舞台活動）
 */
const ALL_DISCOVERABLE_IDS = [
  ...STAKEHOLDERS.map((s) => s.id),
  ...GROWTH_ACTIVITIES.map((a) => a.id),
  ...BRANCHES.flatMap((b) => b.groups.flatMap((g) => g.items.map((i) => i.id)))
];

export default function App() {
  // 視圖狀態：'tree'（主畫面大樹）或 branchId（進入某一大枝的探索面板）
  const [activeBranchId, setActiveBranchId] = useState<string | null>(null);
  // 當前選中的分組 Tab（針對有多個分組的主枝，或顯示全部）
  const [activeGroupId, setActiveGroupId] = useState<string>('all');
  // 繪本故事詳解彈窗狀態
  const [storyModal, setStoryModal] = useState<StoryModalState | null>(null);
  // 實戰舞台活動總覽彈窗
  const [showActivitiesModal, setShowActivitiesModal] = useState(false);
  // 已探索過的詞彙 ID 集合（點亮小星星）
  const [exploredIds, setExploredIds] = useState<Set<string>>(() => new Set());
  // 簡報大字模式（適合台上投影演示）
  const [largeTextMode, setLargeTextMode] = useState(false);
  // 樹根養分流動高亮狀態
  const [nutrientPulse, setNutrientPulse] = useState(false);

  const activeBranch = useMemo(
    () => BRANCHES.find((b) => b.id === activeBranchId) || null,
    [activeBranchId]
  );

  // 標記為已探索
  const markExplored = (id: string) => {
    setExploredIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  // 開啟故事詳解彈窗
  const openStory = (
    items: GrowthItem[],
    index: number,
    categoryTitle: string,
    accentColor = 'from-amber-400 to-orange-400'
  ) => {
    const target = items[index];
    if (target) markExplored(target.id);
    setStoryModal({ items, index, categoryTitle, accentColor });
  };

  // 切換上一個 / 下一個詞彙
  const navigateStory = (delta: number) => {
    if (!storyModal) return;
    const nextIdx = (storyModal.index + delta + storyModal.items.length) % storyModal.items.length;
    const target = storyModal.items[nextIdx];
    if (target) markExplored(target.id);
    setStoryModal({ ...storyModal, index: nextIdx });
  };

  // 鍵盤左右鍵支援翻頁、ESC 關閉彈窗
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (storyModal) {
        if (e.key === 'ArrowRight') navigateStory(1);
        if (e.key === 'ArrowLeft') navigateStory(-1);
        if (e.key === 'Escape') setStoryModal(null);
      } else if (showActivitiesModal && e.key === 'Escape') {
        setShowActivitiesModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  // 進入某個主枝
  const handleSelectBranch = (branchId: string) => {
    setActiveBranchId(branchId);
    setActiveGroupId('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 返回大樹全貌
  const handleBackToTree = () => {
    setActiveBranchId(null);
    setActiveGroupId('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 點擊樹根持份者
  const handleSelectStakeholder = (index: number) => {
    setNutrientPulse(true);
    setTimeout(() => setNutrientPulse(false), 2200);
    openStory(STAKEHOLDERS, index, '🌱 樹根的守護力量：四大持份者', 'from-amber-500 to-yellow-600');
  };

  // 計算單一主枝的探索進度
  const getBranchProgress = (branch: BranchConfig) => {
    const ids = branch.groups.flatMap((g) => g.items.map((i) => i.id));
    const done = ids.filter((id) => exploredIds.has(id)).length;
    return { done, total: ids.length };
  };

  const progressPercent = Math.round((exploredIds.size / ALL_DISCOVERABLE_IDS.length) * 100);

  return (
    <div
      className={`min-h-screen bg-gradient-to-b from-sky-100 via-amber-50/70 to-emerald-50 text-slate-800 transition-all duration-300 ${
        largeTextMode ? 'text-lg md:text-xl' : 'text-base'
      }`}
    >
      {/* 內建繪本微動畫 CSS */}
      <style>{`
        @keyframes treeSway {
          0%, 100% { transform: rotate(-1.2deg); }
          50% { transform: rotate(1.2deg); }
        }
        @keyframes floatLeaf {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-6px) rotate(3deg); }
        }
        @keyframes nutrientRise {
          0% { stroke-dashoffset: 120; opacity: 0.2; }
          50% { opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: 0.2; }
        }
        @keyframes sunGlow {
          0%, 100% { transform: scale(1); opacity: 0.85; }
          50% { transform: scale(1.08); opacity: 1; }
        }
        .animate-tree-sway {
          transform-origin: 400px 430px;
          animation: treeSway 6s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: floatLeaf 4.5s ease-in-out infinite;
        }
        .animate-float-delay {
          animation: floatLeaf 5.2s ease-in-out 1.2s infinite;
        }
        .animate-nutrient {
          stroke-dasharray: 12 18;
          animation: nutrientRise 3s linear infinite;
        }
        .animate-sun {
          transform-origin: 95px 75px;
          animation: sunGlow 5s ease-in-out infinite;
        }
      `}</style>

      {/* 頂部導航列 */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b-2 border-amber-200/80 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* 左側標題 */}
          <button
            onClick={handleBackToTree}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg sm:text-xl md:text-2xl text-emerald-950 tracking-tight leading-tight">
                🌱 中學成長樹：探索你的無限可能
              </h1>
              <p className="text-xs sm:text-sm text-emerald-700 font-medium">
                小六升中互動繪本指南 · 點擊樹根與七大樹枝發掘秘密！
              </p>
            </div>
          </button>

          {/* 右側控制項：進度星星、大字切換、返回大樹 */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            {/* 探索進度條 */}
            <div
              className="flex items-center gap-2 bg-amber-50 border-2 border-amber-200 px-3 py-1.5 rounded-full shadow-inner"
              title="點擊各個樹根與樹枝卡片即可點亮探索星星！"
            >
              <Star className="w-4 h-4 text-amber-500 fill-amber-400 animate-pulse" />
              <span className="text-xs sm:text-sm font-bold text-amber-900">
                已探索 {exploredIds.size} / {ALL_DISCOVERABLE_IDS.length} 個秘密
              </span>
              <div className="hidden sm:block w-16 h-2 bg-amber-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-emerald-500 transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* 簡報大字模式切換 */}
            <button
              onClick={() => setLargeTextMode((v) => !v)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs sm:text-sm font-bold border-2 transition-all cursor-pointer ${
                largeTextMode
                  ? 'bg-indigo-600 text-white border-indigo-700 shadow-md'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50'
              }`}
              title="切換適合課室投影的大字號模式"
            >
              <Type className="w-4 h-4" />
              <span>{largeTextMode ? '簡報大字：開' : '簡報大字'}</span>
            </button>

            {/* 回到大樹全貌按鈕 */}
            {activeBranchId && (
              <button
                onClick={handleBackToTree}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>回到大樹全貌</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 主內容區 */}
      <main className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
        {!activeBranch ? (
          /* ================= 視圖一：大樹全貌主畫面 ================= */
          <div className="space-y-8">
            {/* 歡迎導引橫幅 */}
            <div className="bg-white/90 rounded-3xl p-4 sm:p-6 border-2 border-emerald-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-extrabold text-lg sm:text-xl text-slate-800">
                    歡迎來到你的「中學成長樹」！
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base mt-0.5">
                    升上中學就像一棵小樹苗長出七大茂密樹枝。先看看泥土下的<strong>四大樹根</strong>如何灌溉大樹，再點擊樹冠上的<strong>七大樹枝</strong>逐一探險吧！
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowActivitiesModal(true)}
                className="shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <Lightbulb className="w-4 h-4 text-yellow-200" />
                <span>6 大校園實戰舞台</span>
              </button>
            </div>

            {/* 核心繪本大樹互動畫布 */}
            <div className="relative bg-gradient-to-b from-sky-200/70 via-sky-50 to-amber-100/80 rounded-[2rem] border-4 border-white shadow-xl overflow-hidden p-4 sm:p-6">
              {/* 互動繪本 SVG 大樹 */}
              <div className="relative w-full max-w-4xl mx-auto">
                <svg
                  viewBox="0 0 800 560"
                  className="w-full h-auto drop-shadow-sm select-none"
                  role="img"
                  aria-label="中學成長樹互動插畫"
                >
                  <defs>
                    <linearGradient id="trunkGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#92400E" />
                      <stop offset="45%" stopColor="#B45309" />
                      <stop offset="100%" stopColor="#78350F" />
                    </linearGradient>
                    <linearGradient id="soilGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#D97706" stopOpacity="0.25" />
                      <stop offset="30%" stopColor="#92400E" stopOpacity="0.88" />
                      <stop offset="100%" stopColor="#451A03" stopOpacity="0.96" />
                    </linearGradient>
                    <radialGradient id="sunHalo" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FDE047" stopOpacity="0.9" />
                      <stop offset="70%" stopColor="#FACC15" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* 溫暖太陽與白雲 */}
                  <g className="animate-sun">
                    <circle cx="95" cy="75" r="58" fill="url(#sunHalo)" />
                    <circle cx="95" cy="75" r="28" fill="#FACC15" />
                  </g>
                  <g className="animate-float-slow" opacity="0.85">
                    <path
                      d="M620 75 Q635 55 660 62 Q680 48 702 64 Q722 64 722 82 Q722 96 704 96 L626 96 Q610 96 610 82 Q610 72 620 75 Z"
                      fill="#FFFFFF"
                    />
                  </g>
                  <g className="animate-float-delay" opacity="0.75">
                    <path
                      d="M190 110 Q202 96 220 101 Q235 90 250 102 Q265 102 265 115 Q265 125 252 125 L195 125 Q183 125 183 115 Q183 108 190 110 Z"
                      fill="#FFFFFF"
                    />
                  </g>

                  {/* 草地與泥土分層 */}
                  <ellipse cx="400" cy="422" rx="390" ry="26" fill="#4ADE80" />
                  <path d="M10 422 Q400 398 790 422 L790 555 L10 555 Z" fill="url(#soilGrad)" />
                  <path d="M10 422 Q400 398 790 422" stroke="#16A34A" strokeWidth="6" fill="none" />

                  {/* 樹幹與搖曳樹冠 */}
                  <g className="animate-tree-sway">
                    {/* 遠景深綠樹冠層 */}
                    <circle cx="240" cy="230" r="95" fill="#15803D" />
                    <circle cx="560" cy="230" r="95" fill="#15803D" />
                    <circle cx="400" cy="145" r="115" fill="#166534" />
                    <circle cx="290" cy="165" r="90" fill="#16A34A" />
                    <circle cx="510" cy="165" r="90" fill="#16A34A" />

                    {/* 主樹幹與向上延伸的七大主枝骨架 */}
                    <path
                      d="M368 424 Q376 330 365 265 L230 215 L242 202 L372 246 L310 155 L326 146 L388 232 L400 130 L416 130 L414 232 L476 146 L492 155 L428 246 L558 202 L570 215 L435 265 Q424 330 432 424 Z"
                      fill="url(#trunkGrad)"
                    />

                    {/* 前景明亮嫩綠樹冠層 */}
                    <circle cx="205" cy="245" r="76" fill="#22C55E" />
                    <circle cx="595" cy="245" r="76" fill="#22C55E" />
                    <circle cx="265" cy="165" r="78" fill="#4ADE80" />
                    <circle cx="535" cy="165" r="78" fill="#4ADE80" />
                    <circle cx="400" cy="120" r="88" fill="#22C55E" />
                    <circle cx="345" cy="215" r="72" fill="#4ADE80" />
                    <circle cx="455" cy="215" r="72" fill="#4ADE80" />

                    {/* 樹冠陽光小光斑與果實點綴 */}
                    <circle cx="330" cy="110" r="8" fill="#FEF08A" opacity="0.8" />
                    <circle cx="480" cy="115" r="7" fill="#FEF08A" opacity="0.8" />
                    <circle cx="220" cy="210" r="6" fill="#FDE047" opacity="0.8" />
                    <circle cx="580" cy="210" r="6" fill="#FDE047" opacity="0.8" />
                  </g>

                  {/* 樹根脈絡（伸入泥土層） */}
                  <g stroke="#78350F" strokeLinecap="round" fill="none">
                    <path d="M375 422 Q300 455 155 485" strokeWidth="14" />
                    <path d="M388 422 Q345 465 310 500" strokeWidth="12" />
                    <path d="M412 422 Q455 465 490 500" strokeWidth="12" />
                    <path d="M425 422 Q500 455 645 485" strokeWidth="14" />
                  </g>

                  {/* 動態養分上升光點路徑（從四大樹根向上輸送到樹幹） */}
                  <g
                    stroke={nutrientPulse ? '#FEF08A' : '#FBBF24'}
                    strokeWidth={nutrientPulse ? '5' : '3'}
                    strokeLinecap="round"
                    fill="none"
                    className="animate-nutrient"
                  >
                    <path d="M165 482 Q300 452 385 415 L385 270" />
                    <path d="M315 496 Q350 460 395 415 L395 255" />
                    <path d="M485 496 Q450 460 405 415 L405 255" />
                    <path d="M635 482 Q500 452 415 415 L415 270" />
                  </g>

                  {/* 泥土層提示文字 */}
                  <text
                    x="400"
                    y="450"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="bold"
                    fill="#FEF3C7"
                  >
                    ✨ 靠著以下四大持份者的默默付出與養分灌溉，大樹才能茁壯成長！（點擊樹根了解詳情）
                  </text>
                </svg>

                {/* 浮動在樹冠上的【七大主枝互動按鈕】 */}
                <div className="mt-4 lg:mt-0">
                  {/* 桌面版：精準分佈在樹冠七個位置的繪本雲朵果實按鈕 */}
                  <div className="hidden lg:block">
                    {[
                      { branch: BRANCHES[0], pos: 'top-[13%] left-[21%]' },
                      { branch: BRANCHES[1], pos: 'top-[6%] left-[44%]' },
                      { branch: BRANCHES[2], pos: 'top-[13%] right-[20%]' },
                      { branch: BRANCHES[3], pos: 'top-[32%] left-[11%]' },
                      { branch: BRANCHES[4], pos: 'top-[30%] left-[37%]' },
                      { branch: BRANCHES[5], pos: 'top-[32%] right-[11%]' },
                      { branch: BRANCHES[6], pos: 'top-[47%] left-[42%]' }
                    ].map(({ branch, pos }) => {
                      const Icon = branch.icon;
                      const prog = getBranchProgress(branch);
                      return (
                        <button
                          key={branch.id}
                          onClick={() => handleSelectBranch(branch.id)}
                          className={`absolute ${pos} group flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/95 hover:bg-white border-2 ${branch.borderCol} shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-200 cursor-pointer`}
                        >
                          <div
                            className={`w-9 h-9 rounded-xl bg-gradient-to-br ${branch.color} text-white flex items-center justify-center shadow-sm group-hover:rotate-6 transition-transform`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="text-left">
                            <div className="font-extrabold text-base text-slate-800 leading-tight flex items-center gap-1.5">
                              <span>{branch.title}</span>
                              {prog.done === prog.total && prog.total > 0 && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                              )}
                            </div>
                            <div className="text-[11px] font-bold text-slate-500">
                              {prog.done}/{prog.total} 個秘密
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* 手機／平板響應式網格 */}
                  <div className="lg:hidden grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
                    {BRANCHES.map((branch) => {
                      const Icon = branch.icon;
                      const prog = getBranchProgress(branch);
                      return (
                        <button
                          key={branch.id}
                          onClick={() => handleSelectBranch(branch.id)}
                          className={`flex items-center gap-2.5 p-3 rounded-2xl bg-white border-2 ${branch.borderCol} shadow-md active:scale-95 transition-all text-left cursor-pointer`}
                        >
                          <div
                            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${branch.color} text-white flex items-center justify-center shrink-0`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="font-extrabold text-slate-800">{branch.title}</div>
                            <div className="text-xs font-semibold text-slate-500">
                              已探 {prog.done}/{prog.total}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 樹根區：【四大持份者互動按鈕列】 */}
                <div className="mt-4 lg:mt-[-56px] relative z-10 grid grid-cols-2 md:grid-cols-4 gap-3 px-2 sm:px-6 pb-2">
                  {STAKEHOLDERS.map((item, idx) => {
                    const isDone = exploredIds.has(item.id);
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSelectStakeholder(idx)}
                        className="group bg-amber-50/95 hover:bg-white border-2 border-amber-400/80 rounded-2xl p-3 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all text-left flex items-center gap-3 cursor-pointer"
                      >
                        <div className="w-12 h-12 shrink-0 group-hover:scale-110 transition-transform">
                          <AnimatedIllustration type={item.art} size="md" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-extrabold text-amber-950 text-sm sm:text-base truncate">
                              {item.title}
                            </span>
                            {isDone && (
                              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400 shrink-0" />
                            )}
                          </div>
                          <p className="text-xs text-amber-800/80 line-clamp-1 font-medium">
                            {item.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 底部七大樹枝快速導覽卡片總覽 */}
            <section className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="font-extrabold text-lg sm:text-xl text-slate-800 flex items-center gap-2">
                  <TreePine className="w-5 h-5 text-emerald-600" />
                  <span>七大成長樹枝一覽（點擊進入深入探索）</span>
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {BRANCHES.map((branch, idx) => {
                  const Icon = branch.icon;
                  const prog = getBranchProgress(branch);
                  return (
                    <button
                      key={branch.id}
                      onClick={() => handleSelectBranch(branch.id)}
                      className={`group relative ${branch.bgLight} hover:bg-white rounded-3xl p-5 border-2 ${branch.borderCol} shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-left flex flex-col justify-between cursor-pointer`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div
                            className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${branch.color} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}
                          >
                            <Icon className="w-6 h-6" />
                          </div>
                          <span className={`text-xs font-extrabold px-3 py-1 rounded-full ${branch.badgeCol}`}>
                            樹枝 0{idx + 1} · {prog.done}/{prog.total}
                          </span>
                        </div>
                        <h4 className={`font-extrabold text-xl ${branch.textCol} mb-1`}>
                          {branch.title}
                        </h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                          {branch.tagline}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs font-bold text-slate-700 group-hover:text-emerald-700">
                        <span>點擊展開樹枝秘密</span>
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        ) : (
          /* ================= 視圖二：單一樹枝深入探索面板 ================= */
          <div className="space-y-6 animate-fadeIn">
            {/* 麵包屑與頂部返回列 */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white/90 px-4 py-3 rounded-2xl border-2 border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
                <button
                  onClick={handleBackToTree}
                  className="hover:text-emerald-600 flex items-center gap-1 cursor-pointer"
                >
                  <Home className="w-4 h-4" />
                  <span>中學成長樹</span>
                </button>
                <span>/</span>
                <span className={`${activeBranch.textCol} font-extrabold`}>
                  {activeBranch.title}
                </span>
              </div>

              <button
                onClick={handleBackToTree}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-900 font-bold text-sm transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>返回大樹全貌</span>
              </button>
            </div>

            {/* 主枝標題橫幅 */}
            <div
              className={`rounded-3xl p-6 sm:p-8 bg-gradient-to-r ${activeBranch.color} text-white shadow-lg relative overflow-hidden`}
            >
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/25 backdrop-blur-sm flex items-center justify-center shrink-0">
                    <activeBranch.icon className="w-9 h-9 text-white" />
                  </div>
                  <div>
                    <span className="inline-block text-xs font-extrabold uppercase tracking-wider bg-white/25 px-3 py-1 rounded-full mb-1.5">
                      成長樹枝探索
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
                      {activeBranch.title}
                    </h2>
                    <p className="text-white/95 text-sm sm:text-lg font-medium mt-1">
                      {activeBranch.tagline}
                    </p>
                  </div>
                </div>

                {/* 能力與品格專屬聯動按鈕：點我看 6 大實戰舞台 */}
                {activeBranch.hasActivityLink && (
                  <button
                    onClick={() => setShowActivitiesModal(true)}
                    className="self-start md:self-center flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white text-slate-900 hover:bg-amber-50 font-extrabold text-sm sm:text-base shadow-lg hover:scale-105 transition-all cursor-pointer"
                  >
                    <Lightbulb className="w-5 h-5 text-amber-500 fill-amber-400" />
                    <span>💡 從哪裡培養？點我看 6 大實戰舞台</span>
                  </button>
                )}
              </div>

              {/* 才藝專屬亮點提示 */}
              {activeBranch.highlightNote && (
                <div className="mt-5 bg-white/20 backdrop-blur-sm border border-white/40 rounded-2xl px-4 py-3 font-bold text-sm sm:text-base">
                  {activeBranch.highlightNote}
                </div>
              )}
            </div>

            {/* 第一層子分支切換標籤 */}
            {activeBranch.groups.length > 1 && (
              <div className="bg-white/90 p-3 rounded-3xl border-2 border-slate-200 shadow-sm">
                <p className="text-xs font-extrabold text-slate-500 uppercase tracking-wider px-2 mb-2">
                  👇 請選擇想點開的分支主題：
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  <button
                    onClick={() => setActiveGroupId('all')}
                    className={`p-3.5 rounded-2xl font-extrabold text-sm sm:text-base border-2 transition-all text-left cursor-pointer ${
                      activeGroupId === 'all'
                        ? `bg-gradient-to-r ${activeBranch.color} text-white border-transparent shadow-md`
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-white'
                    }`}
                  >
                    <div>🌳 顯示全部分支</div>
                    <div className={`text-xs mt-0.5 ${activeGroupId === 'all' ? 'text-white/90' : 'text-slate-500'}`}>
                      一次瀏覽所有詞彙卡片
                    </div>
                  </button>

                  {activeBranch.groups.map((grp) => {
                    const isSelected = activeGroupId === grp.id;
                    return (
                      <button
                        key={grp.id}
                        onClick={() => setActiveGroupId(grp.id)}
                        className={`p-3.5 rounded-2xl font-extrabold text-sm sm:text-base border-2 transition-all text-left cursor-pointer ${
                          isSelected
                            ? `bg-gradient-to-r ${activeBranch.color} text-white border-transparent shadow-md`
                            : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-white hover:border-amber-300'
                        }`}
                      >
                        <div>✨ {grp.title}</div>
                        <div className={`text-xs mt-0.5 line-clamp-1 ${isSelected ? 'text-white/90' : 'text-slate-500'}`}>
                          {grp.items.length} 個秘密詞彙
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 末端詞彙卡片列表 */}
            <div className="space-y-8">
              {activeBranch.groups
                .filter((g) => activeGroupId === 'all' || g.id === activeGroupId)
                .map((group) => (
                  <section key={group.id} className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1 px-1">
                      <div>
                        <h3 className={`text-xl sm:text-2xl font-extrabold ${activeBranch.textCol}`}>
                          🌿 {group.title}
                        </h3>
                        <p className="text-slate-600 text-sm sm:text-base font-medium">
                          {group.subtitle}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-slate-500">
                        點擊任一卡片可放大查看繪本故事詳解 🔍
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {group.items.map((item, itemIdx) => {
                        const isExplored = exploredIds.has(item.id);
                        return (
                          <button
                            key={item.id}
                            onClick={() =>
                              openStory(
                                group.items,
                                itemIdx,
                                `${activeBranch.title} · ${group.title}`,
                                activeBranch.color
                              )
                            }
                            className={`group relative bg-white hover:bg-amber-50/40 rounded-3xl p-5 border-2 ${
                              isExplored ? 'border-amber-300' : 'border-slate-200'
                            } hover:border-emerald-400 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-200 text-left flex flex-col justify-between cursor-pointer`}
                          >
                            {/* 右上角探索星星標記 */}
                            <div className="absolute top-4 right-4 flex items-center gap-1">
                              {isExplored ? (
                                <span className="inline-flex items-center gap-1 text-xs font-bold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full">
                                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                                  已點亮
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-xs font-bold bg-slate-100 text-slate-500 group-hover:bg-emerald-100 group-hover:text-emerald-700 px-2.5 py-1 rounded-full transition-colors">
                                  <Maximize2 className="w-3 h-3" />
                                  點開看動畫
                                </span>
                              )}
                            </div>

                            <div>
                              {/* 專屬動態 SVG 小動畫 */}
                              <div className="mb-3 mt-1 group-hover:scale-105 transition-transform">
                                <AnimatedIllustration type={item.art} size="md" />
                              </div>

                              <h4 className="font-extrabold text-lg sm:text-xl text-slate-800 group-hover:text-emerald-800 mb-2">
                                {item.title}
                              </h4>

                              {/* 特別金句提醒 */}
                              {item.highlightQuote && (
                                <div className="mb-2.5 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-bold text-xs sm:text-sm leading-snug">
                                  {item.highlightQuote}
                                </div>
                              )}

                              <p className="text-slate-600 text-sm sm:text-base leading-relaxed line-clamp-3">
                                {item.explanation}
                              </p>
                            </div>

                            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-bold text-emerald-700">
                              <span>查看生活小例子與放大動畫</span>
                              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                ))}
            </div>

            {/* 底部七大樹枝快速切換列 */}
            <div className="pt-6 border-t-2 border-slate-200/80">
              <p className="text-xs font-extrabold text-slate-500 mb-3">
                🌳 快速跳轉到其他樹枝：
              </p>
              <div className="flex flex-wrap gap-2">
                {BRANCHES.map((b) => {
                  const Icon = b.icon;
                  const isCurrent = b.id === activeBranch.id;
                  return (
                    <button
                      key={b.id}
                      onClick={() => handleSelectBranch(b.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border-2 transition-all cursor-pointer ${
                        isCurrent
                          ? `bg-gradient-to-r ${b.color} text-white border-transparent shadow-md`
                          : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{b.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ================= 彈窗一：繪本故事詳解 Modal ================= */}
      {storyModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setStoryModal(null)}
        >
          <div
            className="bg-white rounded-[2rem] max-w-2xl w-full border-4 border-amber-200 shadow-2xl overflow-hidden animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 彈窗頂部色帶 */}
            <div
              className={`bg-gradient-to-r ${storyModal.accentColor} px-6 py-4 text-white flex items-center justify-between`}
            >
              <div className="flex items-center gap-2 font-extrabold text-sm sm:text-base">
                <Sparkles className="w-5 h-5 text-yellow-200" />
                <span>{storyModal.categoryTitle}</span>
                <span className="bg-white/25 px-2.5 py-0.5 rounded-full text-xs">
                  {storyModal.index + 1} / {storyModal.items.length}
                </span>
              </div>
              <button
                onClick={() => setStoryModal(null)}
                className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/35 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="關閉視窗"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 彈窗主體內容 */}
            {(() => {
              const current = storyModal.items[storyModal.index];
              return (
                <div className="p-6 sm:p-8 space-y-5 max-h-[80vh] overflow-y-auto">
                  <div className="bg-gradient-to-b from-amber-50/80 to-sky-50/60 rounded-3xl p-4 border-2 border-amber-100">
                    <AnimatedIllustration type={current.art} size="lg" />
                  </div>

                  <div className="text-center">
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {current.title}
                    </h3>
                  </div>

                  {current.highlightQuote && (
                    <div className="p-4 rounded-2xl bg-amber-100/80 border-2 border-amber-300 text-amber-950 font-extrabold text-base sm:text-lg text-center">
                      {current.highlightQuote}
                    </div>
                  )}

                  <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-2">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                      📖 這是什麼意思？
                    </div>
                    <p className="text-slate-800 text-base sm:text-xl leading-relaxed font-medium">
                      {current.explanation}
                    </p>
                  </div>

                  {current.example && (
                    <div className="bg-emerald-50/80 rounded-2xl p-5 border border-emerald-200 space-y-1.5">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                        🌟 中學生活小例子
                      </div>
                      <p className="text-emerald-950 text-sm sm:text-lg leading-relaxed font-semibold">
                        {current.example}
                      </p>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* 底部翻頁控制列 */}
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between gap-3">
              <button
                onClick={() => navigateStory(-1)}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 border-2 border-slate-200 font-bold text-slate-700 text-sm sm:text-base transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>上一個</span>
              </button>

              <button
                onClick={() => setStoryModal(null)}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm sm:text-base shadow-sm cursor-pointer"
              >
                明白啦！繼續探索
              </button>

              <button
                onClick={() => navigateStory(1)}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 border-2 border-slate-200 font-bold text-slate-700 text-sm sm:text-base transition-all cursor-pointer"
              >
                <span>下一個</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= 彈窗二：能力與品格的共同培養途徑（6 大實戰舞台） ================= */}
      {showActivitiesModal && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowActivitiesModal(false)}
        >
          <div
            className="bg-amber-50 rounded-[2rem] max-w-4xl w-full border-4 border-amber-300 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-purple-500 via-indigo-500 to-emerald-500 px-6 py-5 text-white flex items-center justify-between">
              <div>
                <span className="text-xs font-extrabold bg-white/25 px-3 py-1 rounded-full">
                  能力 ＋ 品格的共同養分場
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold mt-1.5">
                  🌟 能力和品格都是通過這 6 大實戰舞台培養的！
                </h3>
              </div>
              <button
                onClick={() => setShowActivitiesModal(false)}
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/35 flex items-center justify-center cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 max-h-[75vh] overflow-y-auto space-y-4">
              <p className="text-slate-700 font-semibold text-sm sm:text-base bg-white p-4 rounded-2xl border border-amber-200">
                💡 單靠背書沒辦法學會「團隊合作」或「抗逆力」，只有在真實參與各種校園活動與服務時，你的<strong>能力</strong>與<strong>品格</strong>才會像肌肉一樣越練越強！點擊下方任一舞台看看吧：
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {GROWTH_ACTIVITIES.map((act, idx) => {
                  const isDone = exploredIds.has(act.id);
                  return (
                    <button
                      key={act.id}
                      onClick={() =>
                        openStory(
                          GROWTH_ACTIVITIES,
                          idx,
                          '🌟 培養能力與品格的 6 大實戰舞台',
                          'from-purple-500 to-indigo-500'
                        )
                      }
                      className="group bg-white hover:bg-purple-50/50 rounded-3xl p-4 border-2 border-purple-200 hover:border-purple-400 shadow-sm hover:shadow-lg transition-all text-left flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        <div className="flex justify-end">
                          {isDone && (
                            <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                          )}
                        </div>
                        <AnimatedIllustration type={act.art} size="md" />
                        <h4 className="font-extrabold text-lg text-slate-800 mt-2 mb-1">
                          {act.title}
                        </h4>
                        <p className="text-slate-600 text-sm line-clamp-3">
                          {act.explanation}
                        </p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-slate-100 text-xs font-bold text-purple-700 flex items-center justify-between">
                        <span>點開看故事與例子</span>
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}