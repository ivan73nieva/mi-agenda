export const CATEGORIES = {
  trabajo: {
    label: 'Trabajo',
    badge: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800/60',
    dot: 'bg-sky-500',
  },
  casa: {
    label: 'Casa',
    badge: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60',
    dot: 'bg-amber-500',
  },
  personal: {
    label: 'Personal',
    badge: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/50 dark:text-violet-300 dark:border-violet-800/60',
    dot: 'bg-violet-500',
  },
  gimnasio: {
    label: 'Gimnasio',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60',
    dot: 'bg-emerald-500',
  },
};

export const PRIORITIES = {
  alta: {
    label: 'Alta',
    badge: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/60',
  },
  media: {
    label: 'Media',
    badge: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/50 dark:text-orange-300 dark:border-orange-800/60',
  },
  baja: {
    label: 'Baja',
    badge: 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800/70 dark:text-slate-300 dark:border-slate-700',
  },
};

export const TIME_BLOCKS = [
  { id: 'morning', label: 'Mañana', range: '00:00 – 11:59', icon: 'Sunrise' },
  { id: 'afternoon', label: 'Tarde', range: '12:00 – 18:59', icon: 'Sun' },
  { id: 'evening', label: 'Noche', range: '19:00 – 23:59', icon: 'Moon' },
  { id: 'unscheduled', label: 'Sin horario fijo', range: 'Flexible', icon: 'Inbox' },
];