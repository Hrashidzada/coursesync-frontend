import { Assignment, CalendarDay } from '../types';

/**
 * Build a 6-week calendar grid for a given month.
 * Returns 42 CalendarDay objects (6 rows x 7 cols), some from adjacent months.
 */
export function buildCalendarGrid(year: number, month: number, assignments: Assignment[]): CalendarDay[] {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  // Start grid on Sunday before the first of the month
  const startDate = new Date(firstDay);
  startDate.setDate(startDate.getDate() - startDate.getDay());

  const days: CalendarDay[] = [];

  for (let i = 0; i < 42; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);

    const dateStr = toDateString(date);
    const dayAssignments = assignments.filter(a => a.due_date === dateStr);

    days.push({
      date,
      isCurrentMonth: date.getMonth() === month,
      assignments: dayAssignments,
    });
  }

  return days;
}

/** Format Date to "YYYY-MM-DD" matching PostgreSQL DATE output */
export function toDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Format "YYYY-MM-DD" for display */
export function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric'
  });
}

export function toMonthParam(year: number, month: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}`;
}

export const PRIORITY_COLORS: Record<string, string> = {
  high:   'bg-red-500',
  medium: 'bg-yellow-400',
  low:    'bg-green-400',
};

export const MONTH_NAMES = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];
