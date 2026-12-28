import type { Festival } from '../data/schema'
import { formatDayLabel } from './time'
import { t } from '../i18n'

export function formatPeriod(f: Pick<Festival, 'startDate' | 'endDate' | 'datesTbd'>): string {
  if (f.datesTbd) return t.datesTbd
  if (f.startDate === f.endDate) return formatDayLabel(f.startDate)
  return `${formatDayLabel(f.startDate)} – ${formatDayLabel(f.endDate)}`
}
