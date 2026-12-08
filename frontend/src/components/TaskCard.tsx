import type { ITask, TaskStatus } from '../interfaces/task';
import { PRIORITY_LABELS, PRIORITY_STYLES, STATUS_OPTIONS, STATUS_STYLES } from '../utils/constants';
import { formatDate, isOverdue } from '../utils/date';
import { Badge } from './Badge';

interface TaskCardProps {
  task: ITask;
  onEdit: (task: ITask) => void;
  onDelete: (task: ITask) => void;
  onStatusChange: (id: number, status: TaskStatus) => void;
}

export function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  const isCompleted = task.status === 'completed';
  const overdue = isOverdue(task.dueDate, isCompleted);

  return (
    <article
      className={`group flex flex-col rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
        overdue ? 'border-rose-200' : 'border-slate-200'
      }`}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <Badge label={PRIORITY_LABELS[task.priority]} className={PRIORITY_STYLES[task.priority]} />
          {task.project && <Badge label={task.project} className="bg-indigo-50 text-indigo-700 ring-indigo-200" />}
        </div>

        <div className="flex shrink-0 gap-1">
          <button
            type="button"
            onClick={() => onEdit(task)}
            aria-label="Görevi düzenle"
            title="Düzenle"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600"
          >
            <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 13l6.232-6.232a2.5 2.5 0 113.536 3.536L12.536 16.536 8 17l.464-4.536z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => onDelete(task)}
            aria-label="Görevi sil"
            title="Sil"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
          >
            <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      <h3 className={`text-base font-semibold ${isCompleted ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
        {task.title}
      </h3>
      {task.description && <p className="mt-1.5 line-clamp-2 text-sm text-slate-500">{task.description}</p>}

      <div className="mt-auto flex items-center gap-4 pt-4 text-sm text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold uppercase text-slate-600">
            {task.assignee.charAt(0)}
          </span>
          {task.assignee}
        </span>
        <span className={`flex items-center gap-1.5 ${overdue ? 'font-medium text-rose-600' : ''}`}>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {formatDate(task.dueDate)}
          {overdue && ' · Gecikti'}
        </span>
      </div>

      <div className="mt-4 border-t border-slate-100 pt-4">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
          aria-label="Görev durumu"
          className={`w-full cursor-pointer rounded-lg px-3 py-2 text-sm font-medium ring-1 ring-inset focus:outline-none focus:ring-2 ${STATUS_STYLES[task.status]}`}
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </article>
  );
}
