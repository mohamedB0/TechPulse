import { format, formatDistanceToNow, parseISO } from "date-fns";

export function formatRelativeDate(isoDate: string): string {
  try {
    return formatDistanceToNow(parseISO(isoDate), { addSuffix: true });
  } catch {
    return isoDate;
  }
}

export function formatFullDate(isoDate: string): string {
  try {
    return format(parseISO(isoDate), "MMM d, yyyy · HH:mm");
  } catch {
    return isoDate;
  }
}
