import type { ITask } from '../interfaces/task';

const STORAGE_KEY = 'taskflow-tasks';

const SEED_TASKS: ITask[] = [
  {
    id: 1,
    title: 'Backend API tasarımı',
    description: 'TaskFlow için endpoint listesini ve veri modelini hazırla.',
    status: 'completed',
    priority: 'high',
    assignee: 'Musa',
    project: 'TaskFlow',
    dueDate: '2026-12-05',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-04T15:30:00.000Z',
  },
  {
    id: 2,
    title: 'Görev listesi arayüzü',
    description: 'Görevlerin listelendiği, filtrelenebildiği ana ekranı geliştir.',
    status: 'in-progress',
    priority: 'high',
    assignee: 'Kevser',
    project: 'TaskFlow',
    dueDate: '2026-12-12',
    createdAt: '2026-12-02T10:15:00.000Z',
    updatedAt: '2026-12-06T11:20:00.000Z',
  },
  {
    id: 3,
    title: 'Postman test koleksiyonu',
    description: 'CRUD endpointleri için test senaryolarını hazırla.',
    status: 'pending',
    priority: 'medium',
    assignee: 'Musa',
    project: 'TaskFlow',
    dueDate: '2026-12-15',
    createdAt: '2026-12-03T08:45:00.000Z',
    updatedAt: '2026-12-03T08:45:00.000Z',
  },
  {
    id: 4,
    title: 'Netlify yayın ayarları',
    description: 'Frontend projesini Netlify üzerinde yayına al.',
    status: 'pending',
    priority: 'low',
    assignee: 'Kevser',
    project: 'Web Geliştirme',
    dueDate: '2026-12-18',
    createdAt: '2026-12-04T13:10:00.000Z',
    updatedAt: '2026-12-04T13:10:00.000Z',
  },
];

export function getStoredTasks(): ITask[] {
  const data = localStorage.getItem(STORAGE_KEY);

  if (data === null) {
    saveTasks(SEED_TASKS);
    return SEED_TASKS;
  }

  try {
    return JSON.parse(data) as ITask[];
  } catch {
    return [];
  }
}

export function saveTasks(tasks: ITask[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function generateId(tasks: ITask[]): number {
  if (tasks.length === 0) return 1;
  return Math.max(...tasks.map((task) => task.id)) + 1;
}
