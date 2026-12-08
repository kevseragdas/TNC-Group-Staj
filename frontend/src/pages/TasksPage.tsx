import { useCallback, useMemo, useState } from 'react';
import type { ITask, ITaskFilters, ITaskFormData, TaskStatus } from '../interfaces/task';
import { filterTasks, useTasks } from '../hooks/useTasks';
import { STATUS_LABELS } from '../utils/constants';
import { Header } from '../components/Header';
import { StatsCards } from '../components/StatsCards';
import { FilterBar } from '../components/FilterBar';
import { TaskList } from '../components/TaskList';
import { TaskFormModal } from '../components/TaskFormModal';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { Toast } from '../components/Toast';

const INITIAL_FILTERS: ITaskFilters = {
  search: '',
  status: 'all',
  priority: 'all',
  sort: 'newest',
};

export function TasksPage() {
  const { tasks, stats, addTask, updateTask, changeStatus, deleteTask } = useTasks();
  const [filters, setFilters] = useState<ITaskFilters>(INITIAL_FILTERS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<ITask | null>(null);
  const [deletingTask, setDeletingTask] = useState<ITask | null>(null);
  const [toastMessage, setToastMessage] = useState('');

  const visibleTasks = useMemo(() => filterTasks(tasks, filters), [tasks, filters]);

  const openAddForm = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const openEditForm = (task: ITask) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const closeForm = useCallback(() => {
    setIsFormOpen(false);
    setEditingTask(null);
  }, []);

  const closeToast = useCallback(() => setToastMessage(''), []);
  const closeDeleteDialog = useCallback(() => setDeletingTask(null), []);

  const handleSubmit = (data: ITaskFormData) => {
    if (editingTask) {
      updateTask(editingTask.id, data);
      setToastMessage('Görev güncellendi');
    } else {
      addTask(data);
      setToastMessage('Yeni görev eklendi');
    }
    closeForm();
  };

  const handleStatusChange = (id: number, status: TaskStatus) => {
    changeStatus(id, status);
    setToastMessage(`Durum "${STATUS_LABELS[status]}" olarak güncellendi`);
  };

  const handleDelete = () => {
    if (!deletingTask) return;
    deleteTask(deletingTask.id);
    setDeletingTask(null);
    setToastMessage('Görev silindi');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header onAddClick={openAddForm} />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <StatsCards stats={stats} />

        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Görevler</h2>
            <p className="hidden text-sm text-slate-500 lg:block">
              {visibleTasks.length} / {tasks.length} görev listeleniyor
            </p>
          </div>
        </div>

        <FilterBar filters={filters} onChange={setFilters} resultCount={visibleTasks.length} />

        <TaskList
          tasks={visibleTasks}
          hasAnyTask={tasks.length > 0}
          onEdit={openEditForm}
          onDelete={setDeletingTask}
          onStatusChange={handleStatusChange}
          onAddClick={openAddForm}
        />
      </main>

      <footer className="py-6 text-center text-sm text-slate-400">
        TaskFlow · React + TypeScript + Tailwind CSS · Veriler tarayıcıda (LocalStorage) saklanır
      </footer>

      {isFormOpen && <TaskFormModal task={editingTask} onSubmit={handleSubmit} onClose={closeForm} />}

      {deletingTask && (
        <ConfirmDialog
          title="Görevi Sil"
          message={`"${deletingTask.title}" görevini silmek istediğine emin misin? Bu işlem geri alınamaz.`}
          onConfirm={handleDelete}
          onCancel={closeDeleteDialog}
        />
      )}

      {toastMessage && <Toast message={toastMessage} onClose={closeToast} />}
    </div>
  );
}
