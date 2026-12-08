import type { ITaskStats } from '../interfaces/task';

interface StatsCardsProps {
  stats: ITaskStats;
}

export function StatsCards({ stats }: StatsCardsProps) {
  const completionRate = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0;

  const cards = [
    { label: 'Toplam Görev', value: stats.total, color: 'text-slate-800', dot: 'bg-slate-400' },
    { label: 'Bekliyor', value: stats.pending, color: 'text-amber-600', dot: 'bg-amber-400' },
    { label: 'Devam Ediyor', value: stats.inProgress, color: 'text-sky-600', dot: 'bg-sky-400' },
    { label: 'Tamamlandı', value: stats.completed, color: 'text-emerald-600', dot: 'bg-emerald-400' },
    { label: 'Geciken', value: stats.overdue, color: 'text-rose-600', dot: 'bg-rose-400' },
  ];

  return (
    <section className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm last:col-span-2 sm:last:col-span-1"
          >
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span className={`h-2 w-2 rounded-full ${card.dot}`} />
              {card.label}
            </div>
            <p className={`mt-2 text-3xl font-bold ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-slate-600">Tamamlanma Oranı</span>
          <span className="font-semibold text-indigo-600">%{completionRate}</span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-500 transition-all duration-500"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>
    </section>
  );
}
