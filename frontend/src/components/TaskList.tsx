import type { ITask, TaskStatus } from '../interfaces/task';
import { TaskCard } from './TaskCard';

interface TaskListProps {
  tasks: ITask[];
  hasAnyTask: boolean;
  onEdit: (task: ITask) => void;
  onDelete: (task: ITask) => void;
  onStatusChange: (id: number, status: TaskStatus) => void;
  onAddClick: () => void;
}

export function TaskList({ tasks, hasAnyTask, onEdit, onDelete, onStatusChange, onAddClick }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-2xl border-2 border-dashed border-slate-200 bg-white px-6 py-16 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-500">
          <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-slate-800">
          {hasAnyTask ? 'Eşleşen görev bulunamadı' : 'Henüz görev yok'}
        </h3>
        <p className="mt-1 max-w-sm text-sm text-slate-500">
          {hasAnyTask
            ? 'Arama veya filtre kriterlerini değiştirerek tekrar deneyebilirsin.'
            : 'İlk görevini oluşturarak ekibinin işlerini takip etmeye başla.'}
        </p>
        {!hasAnyTask && (
          <button
            type="button"
            onClick={onAddClick}
            className="mt-5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Görev Oluştur
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} onStatusChange={onStatusChange} />
      ))}
    </div>
  );
}
