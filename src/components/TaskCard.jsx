import { Check, Clock, Pencil, Trash2 } from 'lucide-react';
import { CATEGORIES, PRIORITIES } from '../constants/config';

export const TaskCard = ({ task, onToggle, onEdit, onDelete }) => {
  const category = CATEGORIES[task.category] || CATEGORIES.personal;
  const priority = PRIORITIES[task.priority] || PRIORITIES.media;

  return (
    <div
      className={`group flex items-start gap-3 rounded-xl border p-3.5 transition-all duration-200 ${
        task.completed
          ? 'border-slate-200/60 bg-slate-50/70 opacity-75 dark:border-slate-800/60 dark:bg-slate-900/40'
          : 'border-slate-200/80 bg-white hover:border-slate-300 hover:shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
      }`}
    >
      <button
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? 'Marcar como pendiente' : 'Marcar como completada'}
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all duration-200 ${
          task.completed
            ? 'scale-105 border-emerald-500 bg-emerald-500 text-white'
            : 'border-slate-300 hover:border-indigo-500 dark:border-slate-600 dark:hover:border-indigo-400'
        }`}
      >
        {task.completed && <Check className="h-3.5 w-3.5 stroke-[3]" />}
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={`text-sm font-medium transition-all duration-200 ${
            task.completed
              ? 'text-slate-400 line-through dark:text-slate-500'
              : 'text-slate-800 dark:text-slate-100'
          }`}
        >
          {task.title}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {(task.startTime || task.endTime) && (
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              <Clock className="h-3 w-3" />
              {task.startTime || '--:--'}
              {task.endTime ? ` – ${task.endTime}` : ''}
            </span>
          )}

          <span className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium ${category.badge}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${category.dot}`} />
            {category.label}
          </span>

          <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${priority.badge}`}>
            {priority.label}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
        <button
          onClick={() => onEdit(task)}
          aria-label="Editar tarea"
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          aria-label="Eliminar tarea"
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/50 dark:hover:text-rose-400"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};