import {
  CalendarRange,
  ListChecks,
  RotateCcw,
  ClipboardCheck,
  Percent,
  GraduationCap,
  Award,
  FileSpreadsheet,
  UserCheck,
  Timer,
  Clock3,
  Hourglass,
  BookOpenText,
  FileText,
  NotebookPen,
  Layers,
  CircleHelp,
  CheckSquare,
  CalendarDays,
  Target,
  Calculator,
  BookOpen,
  HelpCircle,
  Clock,
  Sparkles,
  School,
  ArrowLeftRight,
  CalendarCheck,
  TrendingUp,
  FlaskConical,
  Atom,
  TestTube2,
  Dna,
  SpellCheck,
  Trophy,
  FolderOpen,
  SearchCheck,
  Languages,
  Quote,
  Type,
  Sigma,
} from 'lucide-react';
import type { ToolIconName } from '../data/tools';
import type { ToolCategory } from '../data/categories';

const TOOL_ICON_MAP = {
  CalendarRange,
  ListChecks,
  RotateCcw,
  ClipboardCheck,
  Percent,
  GraduationCap,
  Award,
  FileSpreadsheet,
  UserCheck,
  Timer,
  Clock3,
  Hourglass,
  BookOpenText,
  FileText,
  NotebookPen,
  Layers,
  CircleHelp,
  CheckSquare,
  ArrowLeftRight,
  CalendarCheck,
  CalendarDays,
  TrendingUp,
  Calculator,
  Atom,
  TestTube2,
  Dna,
  Type,
  Quote,
  Sigma,
};

const CATEGORY_ICON_MAP = {
  CalendarDays,
  Target,
  Calculator,
  UserCheck,
  Clock,
  Sparkles,
  FileText,
  BookOpen,
  GraduationCap,
  School,
  HelpCircle,
  FlaskConical,
  Atom,
  TestTube2,
  Dna,
  SpellCheck,
  Trophy,
  FolderOpen,
  SearchCheck,
  Languages,
};

export function ToolIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: ToolIconName;
  className?: string;
}) {
  const Icon = TOOL_ICON_MAP[name] || Calculator;
  return <Icon className={className} aria-hidden="true" />;
}

export function CategoryIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: ToolCategory['iconName'];
  className?: string;
}) {
  const Icon = CATEGORY_ICON_MAP[name] || Calculator;
  return <Icon className={className} aria-hidden="true" />;
}
