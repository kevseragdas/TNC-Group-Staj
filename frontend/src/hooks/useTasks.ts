import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ITask, ITaskFilters, ITaskFormData, ITaskStats, TaskStatus } from '../interfaces/task';
import { generateId, getStoredTasks, saveTasks } from '../utils/storage';
import { isOverdue } from '../utils/date';
import { PRIORITY_ORDER } from '../utils/constants';

export function useTasks() {
  const [tasks, setTasks] = useState<ITask[]>(() => getStoredTasks());

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = useCallback((formData: ITaskFormData) => {
    const now = new Date().toISOString();

    setTasks((prev) => [
      ...prev,
      {
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
        assignee: formData.assignee.trim(),
        project: formData.project.trim(),
        id: generateId(prev),
        createdAt: now,
        updatedAt: now,
      },
    ]);
  }, []);

  const updateTask = useCallback((id: number, formData: ITaskFormData) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              ...formData,
              title: formData.title.trim(),
              description: formData.description.trim(),
              assignee: formData.assignee.trim(),
              project: formData.project.trim(),
              updatedAt: new Date().toISOString(),
            }
          : task
      )
    );
  }, []);

  const changeStatus = useCallback((id: number, status: TaskStatus) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status, updatedAt: new Date().toISOString() } : task
      )
    );
  }, []);

  const deleteTask = useCallback((id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const stats: ITaskStats = useMemo(
    () => ({
      total: tasks.length,
      pending: tasks.filter((task) => task.status === 'pending').length,
      inProgress: tasks.filter((task) => task.status === 'in-progress').length,
      completed: tasks.filter((task) => task.status === 'completed').length,
      overdue: tasks.filter((task) => isOverdue(task.dueDate, task.status === 'completed')).length,
    }),
    [tasks]
  );

  return { tasks, stats, addTask, updateTask, changeStatus, deleteTask };
}

export function filterTasks(tasks: ITask[], filters: ITaskFilters): ITask[] {
  const keyword = filters.search.trim().toLocaleLowerCase('tr-TR');

  const filtered = tasks.filter((task) => {
    const matchesSearch =
      !keyword ||
      [task.title, task.description, task.assignee, task.project].some((field) =>
        field.toLocaleLowerCase('tr-TR').includes(keyword)
      );
    const matchesStatus = filters.status === 'all' || task.status === filters.status;
    const matchesPriority = filters.priority === 'all' || task.priority === filters.priority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case 'oldest':
        return a.createdAt.localeCompare(b.createdAt);
      case 'dueDate':
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      case 'priority':
        return PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority];
      default:
        return b.createdAt.localeCompare(a.createdAt);
    }
  });
}
