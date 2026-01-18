import { format, parseISO } from 'date-fns';

export const dateFormats = {
  default: 'MMMM dd, yyyy',
  fullTime: "h:mm a, dd MMM, yyyy",
} as const;

export type DateFormat = keyof typeof dateFormats;

export const getFormattedDate = (
  date: Date | string | number | null | undefined,
  formatType: DateFormat,
): string => {
  if (!date) return '';

  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  return format(dateObj, dateFormats[formatType]);
};
