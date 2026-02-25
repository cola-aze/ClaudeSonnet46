import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export function formatDate(dateStr: string): string {
  try {
    return format(new Date(dateStr), 'yyyy年M月d日', { locale: zhCN });
  } catch {
    return dateStr;
  }
}
