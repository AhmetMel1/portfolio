import type { Dictionary } from './dictionaries';

import type { YearMonth } from '@/lib/data';

const formatYearMonth = ({ year, month }: YearMonth, dict: Dictionary) =>
  month ? `${dict.dates.months[month - 1]} ${year}` : `${year}`;

/** Formats a date range such as "Sep 2024 - Present" / "Eylül 2024 - Günümüz". */
export const formatDateRange = (
  start: YearMonth,
  end: YearMonth | null,
  dict: Dictionary
) =>
  `${formatYearMonth(start, dict)} - ${
    end ? formatYearMonth(end, dict) : dict.dates.present
  }`;
