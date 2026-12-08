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
};

const CATEGORY_ICON_MAP = {
  CalendarDays,
  Target,
  Calculator,
  BookOpen,
  HelpCircle,
  Clock,
};

export function ToolIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: ToolIconName;
  className?: string;
}) {
  const Icon = TOOL_ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}

export function CategoryIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: ToolCategory['iconName'];
  className?: string;
}) {
  const Icon = CATEGORY_ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
