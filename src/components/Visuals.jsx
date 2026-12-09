import React from 'react';
import {
  BookOpen,
  GraduationCap,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Target,
  Swords,
  Trophy,
  Award,
  Brain,
  Zap,
  Mic,
  Volume2,
  VolumeX,
  Settings,
  LogOut,
  Users,
  ClipboardList,
  FileText,
  FileCheck2,
  Printer,
  Sparkles,
  Flame,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Lightbulb,
  KeyRound,
  Search,
  Trash2,
  RefreshCw,
  ArrowRight,
  ArrowLeft,
  Home,
  Map,
  Dices,
  PenTool,
  Type,
  Layers,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  Lock,
  Unlock,
  Maximize2,
  Coffee,
  Send,
  BarChart3,
  FolderOpen,
  Star,
  Bookmark,
  Radio,
  Palette,
  Sun,
  Moon,
  Terminal,
  Cpu,
  UserCheck,
  Hammer,
  Eye,
  Download,
  WifiOff,
  Compass,
  SlidersHorizontal,
  Hash,
  Play,
  RotateCcw,
} from 'lucide-react';

// =============================================================================
// BRAND LOGO (векторная эмблема РусЛёрн)
// =============================================================================
export function BrandLogo({ size = 36, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="rlGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#rlGrad)" />
      {/* Open Book + Shield silhouette */}
      <path
        d="M12 15.5C12 14.12 13.12 13 14.5 13H22C23.1 13 24 13.9 24 15V34C24 33 22.8 32 21.5 32H14.5C13.12 32 12 30.88 12 29.5V15.5Z"
        fill="white"
        fillOpacity="0.92"
      />
      <path
        d="M36 15.5C36 14.12 34.88 13 33.5 13H26C24.9 13 24 13.9 24 15V34C24 33 25.2 32 26.5 32H33.5C34.88 32 36 30.88 36 29.5V15.5Z"
        fill="white"
        fillOpacity="0.78"
      />
      <circle cx="35" cy="13" r="6" fill="#F59E0B" stroke="#0F0F1A" strokeWidth="2" />
      <path d="M35 10V16M32 13H38" stroke="#0F0F1A" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

// =============================================================================
// VECTOR AVATARS (вместо эмодзи-аватаров 👩‍🏫, 🧑‍🎓, 🤖, 🥷, 🧙‍♂️)
// =============================================================================
export function AvatarBadge({ avatar, role, size = 32, className = '' }) {
  const raw = String(avatar || '').trim();

  let type = 'student';
  if (raw === '👩‍🏫' || raw === '👨‍🏫' || raw === 'teacher' || role === 'teacher') type = 'teacher';
  else if (raw === '🤖' || raw === 'bot' || raw === 'ai') type = 'bot';
  else if (raw === '🥷' || raw === 'ninja') type = 'ninja';
  else if (raw === '🧙‍♂️' || raw === 'wizard') type = 'wizard';
  else if (raw === '👑' || raw === 'crown') type = 'crown';

  const palettes = {
    teacher: { bg1: '#EC4899', bg2: '#7C3AED', accent: '#FDE68A' },
    student: { bg1: '#3B82F6', bg2: '#6366F1', accent: '#BAE6FD' },
    bot: { bg1: '#06B6D4', bg2: '#3B82F6', accent: '#A5F3FC' },
    ninja: { bg1: '#334155', bg2: '#0F172A', accent: '#F43F5E' },
    wizard: { bg1: '#8B5CF6', bg2: '#4C1D95', accent: '#FCD34D' },
    crown: { bg1: '#F59E0B', bg2: '#D97706', accent: '#FEF3C7' },
  };
  const pal = palettes[type] || palettes.student;
  const gradId = `av-${type}-${size}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 rounded-full shadow-md ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={pal.bg1} />
          <stop offset="100%" stopColor={pal.bg2} />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="20" fill={`url(#${gradId})`} />
      {type === 'bot' ? (
        <>
          <rect x="11" y="13" width="18" height="14" rx="4" fill="white" fillOpacity="0.95" />
          <circle cx="16.5" cy="19.5" r="2" fill="#0F172A" />
          <circle cx="23.5" cy="19.5" r="2" fill="#0F172A" />
          <path d="M16 24H24" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M20 9V13" stroke={pal.accent} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="20" cy="8.5" r="2" fill={pal.accent} />
        </>
      ) : type === 'crown' ? (
        <path
          d="M10 27L12 15L17.5 20L20 13L22.5 20L28 15L30 27H10Z"
          fill="white"
          stroke={pal.accent}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      ) : type === 'teacher' ? (
        <>
          <circle cx="20" cy="15" r="6" fill="white" fillOpacity="0.95" />
          <path
            d="M10 33C10 27.5 14.5 24 20 24C25.5 24 30 27.5 30 33"
            fill="white"
            fillOpacity="0.9"
          />
          <rect x="14.5" y="13.5" width="4.5" height="3" rx="1" stroke="#7C3AED" strokeWidth="1.3" fill="none" />
          <rect x="21" y="13.5" width="4.5" height="3" rx="1" stroke="#7C3AED" strokeWidth="1.3" fill="none" />
          <path d="M19 15H21" stroke="#7C3AED" strokeWidth="1.3" />
        </>
      ) : (
        <>
          <circle cx="20" cy="15.5" r="6" fill="white" fillOpacity="0.95" />
          <path
            d="M10 33C10 27.5 14.5 24 20 24C25.5 24 30 27.5 30 33"
            fill="white"
            fillOpacity="0.9"
          />
          {type === 'ninja' && (
            <rect x="13.5" y="13.5" width="13" height="4" rx="2" fill={pal.accent} />
          )}
          {type === 'wizard' && (
            <path d="M13 12L20 5L27 12H13Z" fill={pal.accent} />
          )}
        </>
      )}
    </svg>
  );
}

// =============================================================================
// ICON MAPPER (замена эмодзи в навигации, карточках, памятках, кнопках)
// =============================================================================
const EMOJI_TO_LUCIDE = {
  '📚': BookOpen,
  '📖': BookOpen,
  '📘': BookOpen,
  '📕': BookOpen,
  '🎓': GraduationCap,
  '🧑‍🎓': GraduationCap,
  '👨‍🏫': GraduationCap,
  '👩‍🏫': GraduationCap,
  '🛡️': ShieldCheck,
  '🛡': ShieldCheck,
  '🚨': ShieldAlert,
  '🎯': Target,
  '⚔️': Swords,
  '⚔': Swords,
  '🏆': Trophy,
  '🎖️': Award,
  '🎖': Award,
  '🧠': Brain,
  '⚡': Zap,
  '🎙️': Mic,
  '🎙': Mic,
  '🎤': Mic,
  '🔊': Volume2,
  '🔇': VolumeX,
  '⚙️': Settings,
  '⚙': Settings,
  '🚪': LogOut,
  '👥': Users,
  '👤': UserCheck,
  '📋': ClipboardList,
  '📌': Bookmark,
  '📄': FileText,
  '📑': FileCheck2,
  '📝': PenTool,
  '✍️': PenTool,
  '✍': PenTool,
  '✏️': PenTool,
  '✏': PenTool,
  '🖨️': Printer,
  '🖨': Printer,
  '✨': Sparkles,
  '🔥': Flame,
  '⏱️': Clock,
  '⏱': Clock,
  '✅': CheckCircle2,
  '✓': CheckCircle2,
  '❌': XCircle,
  '✕': X,
  '⚠️': AlertTriangle,
  '⚠': AlertTriangle,
  '💡': Lightbulb,
  '🔑': KeyRound,
  '🔐': Lock,
  '🔒': Lock,
  '🔍': Search,
  '🗑️': Trash2,
  '🗑': Trash2,
  '🧹': Trash2,
  '🔄': RefreshCw,
  '🔁': RefreshCw,
  '➜': ArrowRight,
  '➔': ArrowRight,
  '🏠': Home,
  '🗺️': Map,
  '🗺': Map,
  '🎲': Dices,
  '🔤': Type,
  '🔠': Type,
  '🔢': Hash,
  '📂': FolderOpen,
  '🗂️': Layers,
  '🗂': Layers,
  '📊': BarChart3,
  '📈': BarChart3,
  '🚀': Zap,
  '💎': Sparkles,
  '🏁': FlagIconFallback,
  '🥪': Coffee,
  '⛶': Maximize2,
  '🚫': ShieldAlert,
  '🔴': Radio,
  '🟢': CheckCircle2,
  '🔨': Hammer,
  '📤': Send,
  '🌟': Star,
  '☆': Star,
  '☀️': Sun,
  '☀': Sun,
  '🌑': Moon,
  '🟣': Sparkles,
  '🌲': Terminal,
  '🎨': Palette,
  '🔔': Radio,
  '👾': Cpu,
  '🤖': Cpu,
  '💧': Sparkles,
  '📏': SlidersHorizontal,
  '🧦': Layers,
  '🌳': Compass,
  '🎭': Sparkles,
  '📱': Cpu,
  '👗': Layers,
  '💔': AlertTriangle,
  '🧙‍♂️': Sparkles,
  '🥷': Shield,
  '👑': Trophy,
};

function FlagIconFallback(props) {
  return <CheckCircle2 {...props} />;
}

export function SmartIcon({ icon, size = 18, className = '' }) {
  if (!icon) return <BookOpen size={size} className={className} />;
  if (typeof icon !== 'string') return icon;

  const trimmed = icon.trim();
  const IconComp = EMOJI_TO_LUCIDE[trimmed];
  if (IconComp) {
    return <IconComp size={size} className={className} strokeWidth={2.1} />;
  }

  // Named keys
  const named = {
    book: BookOpen,
    grad: GraduationCap,
    shield: ShieldCheck,
    alert: ShieldAlert,
    target: Target,
    swords: Swords,
    trophy: Trophy,
    award: Award,
    brain: Brain,
    zap: Zap,
    mic: Mic,
    sound: Volume2,
    mute: VolumeX,
    settings: Settings,
    logout: LogOut,
    users: Users,
    user: UserCheck,
    list: ClipboardList,
    pin: Bookmark,
    file: FileText,
    fileCheck: FileCheck2,
    pen: PenTool,
    print: Printer,
    pdf: Download,
    sparkles: Sparkles,
    flame: Flame,
    clock: Clock,
    check: CheckCircle2,
    error: XCircle,
    warn: AlertTriangle,
    idea: Lightbulb,
    key: KeyRound,
    lock: Lock,
    unlock: Unlock,
    search: Search,
    trash: Trash2,
    refresh: RefreshCw,
    right: ArrowRight,
    left: ArrowLeft,
    home: Home,
    map: Map,
    dice: Dices,
    type: Type,
    layers: Layers,
    menu: Menu,
    close: X,
    down: ChevronDown,
    up: ChevronUp,
    chart: BarChart3,
    offline: WifiOff,
    play: Play,
    reset: RotateCcw,
    eye: Eye,
  };
  const NamedComp = named[trimmed] || BookOpen;
  return <NamedComp size={size} className={className} strokeWidth={2.1} />;
}

// Цветная карточка-иконка для разделов и карточек
export function IconBox({ icon, size = 22, boxClass = 'w-11 h-11 rounded-2xl bg-purple-500/20 border border-purple-400/30 text-purple-300', iconClass = '' }) {
  return (
    <div className={`inline-flex items-center justify-center shrink-0 ${boxClass}`}>
      <SmartIcon icon={icon} size={size} className={iconClass} />
    </div>
  );
}
