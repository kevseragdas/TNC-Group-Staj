import type { ITaskFilters } from '../interfaces/task';
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '../utils/constants';

interface FilterBarProps {
  filters: ITaskFilters;
  onChange: (filters: ITaskFilters) => void;
  resultCount: number;
}

const selectClass =
  'rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20';

export function FilterBar({ filters, onChange, resultCount }: FilterBarProps) {
  const update = <K extends keyof ITaskFilters>(key: K, value: ITaskFilters[K]) => {
    onChange({ ...filters, [key]: value });
  };

  const hasActiveFilter = filters.search !== '' || filters.status !== 'all' || filters.priority !== 'all';

  return (
    <section className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div className="relative flex-1">
        <svg
          className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
        </svg>
        <input
          type="search"
          value={filters.search}
          onChange={(e) => update('search', e.target.value)}
          placeholder="Görev, kişi veya proje ara..."
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-700 shadow-sm placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:flex">
        <select
          value={filters.status}
          onChange={(e) => update('status', e.target.value as ITaskFilters['status'])}
          className={selectClass}
          aria-label="Duruma göre filtrele"
        >
          <option value="all">Tüm Durumlar</option>
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <select
          value={filters.priority}
          onChange={(e) => update('priority', e.target.value as ITaskFilters['priority'])}
          className={selectClass}
          aria-label="Önceliğe göre filtrele"
        >
          <option value="all">Tüm Öncelikler</option>
          {PRIORITY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <select
          value={filters.sort}
          onChange={(e) => update('sort', e.target.value as ITaskFilters['sort'])}
          className={selectClass}
          aria-label="Sırala"
        >
          <option value="newest">En Yeni</option>
          <option value="oldest">En Eski</option>
          <option value="dueDate">Teslim Tarihi</option>
          <option value="priority">Öncelik</option>
        </select>

        {hasActiveFilter && (
          <button
            type="button"
            onClick={() => onChange({ ...filters, search: '', status: 'all', priority: 'all' })}
            className="rounded-xl px-3 py-2.5 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50"
          >
            Temizle
          </button>
        )}
      </div>

      <p className="text-sm text-slate-500 lg:hidden">{resultCount} görev listeleniyor</p>
    </section>
  );
}
