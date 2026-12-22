import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { toDateKey, shiftDateKey } from '../utils/dateUtils';

export const DateNavigator = ({ selectedDate, onChangeDate }) => {
  const todayKey = toDateKey(new Date());
  const yesterdayKey = shiftDateKey(todayKey, -1);
  const tomorrowKey = shiftDateKey(todayKey, 1);

  const quickDates = [
    { label: 'Ayer', key: yesterdayKey },
    { label: 'Hoy', key: todayKey },
    { label: 'Mañana', key: tomorrowKey },
  ];

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onChangeDate(shiftDateKey(selectedDate, -1))}
          aria-label="Día anterior"
          className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex flex-1 items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80 sm:flex-none">
          {quickDates.map((item) => {
            const active = selectedDate === item.key;
            return (
              <button
                key={item.label}
                onClick={() => onChangeDate(item.key)}
                className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-medium transition sm:flex-none ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => onChangeDate(shiftDateKey(selectedDate, 1))}
          aria-label="Día siguiente"
          className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <label className="relative flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 transition hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200">
        <Calendar className="h-4 w-4 text-slate-400" />
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => e.target.value && onChangeDate(e.target.value)}
          className="w-full cursor-pointer bg-transparent text-xs font-medium outline-none sm:w-auto"
        />
      </label>
    </div>
  );
};