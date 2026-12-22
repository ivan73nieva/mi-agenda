import { format, parseISO, addDays, subDays, isToday, isYesterday, isTomorrow } from 'date-fns';
import { es } from 'date-fns/locale';

export const toDateKey = (date) => format(date, 'yyyy-MM-dd');

export const fromDateKey = (dateKey) => parseISO(dateKey);

export const shiftDateKey = (dateKey, amount) => {
  const base = fromDateKey(dateKey);
  return toDateKey(amount > 0 ? addDays(base, amount) : subDays(base, Math.abs(amount)));
};

export const formatDisplayDate = (dateKey) => {
  const date = fromDateKey(dateKey);
  const formatted = format(date, "EEEE d 'de' MMMM", { locale: es });
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
};

export const getRelativeLabel = (dateKey) => {
  const date = fromDateKey(dateKey);
  if (isToday(date)) return 'Hoy';
  if (isYesterday(date)) return 'Ayer';
  if (isTomorrow(date)) return 'Mañana';
  return null;
};

export const getTimeBlock = (startTime) => {
  if (!startTime) return 'unscheduled';
  const hour = parseInt(startTime.split(':')[0], 10);
  if (hour < 12) return 'morning';
  if (hour < 19) return 'afternoon';
  return 'evening';
};