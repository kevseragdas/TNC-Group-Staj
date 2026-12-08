import type { ITaskFormData, TaskPriority, TaskStatus } from '../interfaces/task';

export const STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: 'pending', label: 'Bekliyor' },
  { value: 'in-progress', label: 'Devam Ediyor' },
  { value: 'completed', label: 'Tamamlandı' },
];

export const PRIORITY_OPTIONS: { value: TaskPriority; label: string }[] = [
  { value: 'low', label: 'Düşük' },
  { value: 'medium', label: 'Orta' },
  { value: 'high', label: 'Yüksek' },
];

export const STATUS_LABELS: Record<TaskStatus, string> = {
  pending: 'Bekliyor',
  'in-progress': 'Devam Ediyor',
  completed: 'Tamamlandı',
};

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: 'Düşük',
  medium: 'Orta',
  high: 'Yüksek',
};

export const STATUS_STYLES: Record<TaskStatus, string> = {
  pending: 'bg-amber-50 text-amber-700 ring-amber-200',
  'in-progress': 'bg-sky-50 text-sky-700 ring-sky-200',
  completed: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
};

export const PRIORITY_STYLES: Record<TaskPriority, string> = {
  low: 'bg-slate-100 text-slate-600 ring-slate-200',
  medium: 'bg-violet-50 text-violet-700 ring-violet-200',
  high: 'bg-rose-50 text-rose-700 ring-rose-200',
};

export const PRIORITY_ORDER: Record<TaskPriority, number> = {
  high: 3,
  medium: 2,
  low: 1,
};

export const EMPTY_FORM: ITaskFormData = {
  title: '',
  description: '',
  status: 'pending',
  priority: 'medium',
  assignee: '',
  project: '',
  dueDate: '',
};
