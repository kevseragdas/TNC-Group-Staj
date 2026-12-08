import { useState, type ChangeEvent, type FormEvent } from 'react';
import type { ITask, ITaskFormData } from '../interfaces/task';
import { EMPTY_FORM, PRIORITY_OPTIONS, STATUS_OPTIONS } from '../utils/constants';
import { Modal } from './Modal';

interface TaskFormModalProps {
  task: ITask | null;
  onSubmit: (data: ITaskFormData) => void;
  onClose: () => void;
}

type FormErrors = Partial<Record<keyof ITaskFormData, string>>;

const inputClass =
  'w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2';

function getInitialData(task: ITask | null): ITaskFormData {
  if (!task) return EMPTY_FORM;

  return {
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    assignee: task.assignee,
    project: task.project,
    dueDate: task.dueDate,
  };
}

function validate(data: ITaskFormData): FormErrors {
  const errors: FormErrors = {};

  if (data.title.trim().length < 3) {
    errors.title = 'Başlık en az 3 karakter olmalıdır.';
  }
  if (!data.assignee.trim()) {
    errors.assignee = 'Görevin atanacağı kişiyi yazmalısın.';
  }
  if (data.description.length > 500) {
    errors.description = 'Açıklama en fazla 500 karakter olabilir.';
  }

  return errors;
}

export function TaskFormModal({ task, onSubmit, onClose }: TaskFormModalProps) {
  const [formData, setFormData] = useState<ITaskFormData>(() => getInitialData(task));
  const [errors, setErrors] = useState<FormErrors>({});
  const isEditMode = task !== null;

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit(formData);
  };

  const fieldClass = (field: keyof ITaskFormData) =>
    `${inputClass} ${
      errors[field]
        ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/20'
        : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20'
    }`;

  return (
    <Modal title={isEditMode ? 'Görevi Düzenle' : 'Yeni Görev Oluştur'} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="title" className="mb-1.5 block text-sm font-medium text-slate-700">
            Başlık <span className="text-rose-500">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="Örn: Login sayfası tasarımı"
            className={fieldClass('title')}
            autoFocus
          />
          {errors.title && <p className="mt-1 text-xs text-rose-600">{errors.title}</p>}
        </div>

        <div>
          <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-slate-700">
            Açıklama
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            value={formData.description}
            onChange={handleChange}
            placeholder="Görevle ilgili detaylar..."
            className={`${fieldClass('description')} resize-none`}
          />
          <div className="mt-1 flex justify-between text-xs">
            <span className="text-rose-600">{errors.description}</span>
            <span className="text-slate-400">{formData.description.length}/500</span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="assignee" className="mb-1.5 block text-sm font-medium text-slate-700">
              Atanan Kişi <span className="text-rose-500">*</span>
            </label>
            <input
              id="assignee"
              name="assignee"
              type="text"
              value={formData.assignee}
              onChange={handleChange}
              placeholder="Örn: Kevser"
              className={fieldClass('assignee')}
            />
            {errors.assignee && <p className="mt-1 text-xs text-rose-600">{errors.assignee}</p>}
          </div>

          <div>
            <label htmlFor="project" className="mb-1.5 block text-sm font-medium text-slate-700">
              Proje
            </label>
            <input
              id="project"
              name="project"
              type="text"
              value={formData.project}
              onChange={handleChange}
              placeholder="Örn: TaskFlow"
              className={fieldClass('project')}
            />
          </div>

          <div>
            <label htmlFor="priority" className="mb-1.5 block text-sm font-medium text-slate-700">
              Öncelik
            </label>
            <select id="priority" name="priority" value={formData.priority} onChange={handleChange} className={fieldClass('priority')}>
              {PRIORITY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="status" className="mb-1.5 block text-sm font-medium text-slate-700">
              Durum
            </label>
            <select id="status" name="status" value={formData.status} onChange={handleChange} className={fieldClass('status')}>
              {STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="dueDate" className="mb-1.5 block text-sm font-medium text-slate-700">
              Teslim Tarihi
            </label>
            <input
              id="dueDate"
              name="dueDate"
              type="date"
              value={formData.dueDate}
              onChange={handleChange}
              className={fieldClass('dueDate')}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
          >
            İptal
          </button>
          <button
            type="submit"
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            {isEditMode ? 'Değişiklikleri Kaydet' : 'Görev Ekle'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
