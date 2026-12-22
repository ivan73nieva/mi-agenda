import { Sunrise, Sun, Moon, Inbox, CalendarOff } from 'lucide-react';
import { TIME_BLOCKS } from '../constants/config';
import { getTimeBlock } from '../utils/dateUtils';
import { TaskCard } from './TaskCard';

const ICONS = { Sunrise, Sun, Moon, Inbox };

export const TimelineView = ({ tasks, onToggle, onEdit, onDelete }) => {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white/60 px-6 py-16 text-center dark:border-slate-800 dark:bg-slate-900/40">
        <CalendarOff className="mb-3 h-10 w-10 text-slate-300 dark:text-slate-600" />
        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
          No hay tareas para mostrar
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Agregá una nueva tarea o probá cambiando los filtros.
        </p>
      </div>
    );
  }

  const grouped = TIME_BLOCKS.map((block) => {
    const items = tasks
      .filter((t) => getTimeBlock(t.startTime) === block.id)
      .sort((a, b) => {
        if (!a.startTime && !b.startTime) return 0;
        if (!a.startTime) return 1;
        if (!b.startTime) return -1;
        return a.startTime.localeCompare(b.startTime);
      });

    return { ...block, items };
  }).filter((block) => block.items.length > 0);

  return (
    <div className="space-y-6">
      {grouped.map((block) => {
        const Icon = ICONS[block.icon];
        return (
          <section key={block.id}>
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-slate-400" />
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {block.label}
                </h2>
                <span className="text-xs text-slate-400 dark:text-slate-500">
                  · {block.range}
                </span>
              </div>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                {block.items.length}
              </span>
            </div>

            <div className="space-y-2.5 border-l-2 border-slate-100 pl-4 dark:border-slate-800/80">
              {block.items.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={onToggle}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};