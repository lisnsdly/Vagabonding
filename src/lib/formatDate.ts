/** Format a date as year + month, or a month range when dateEnd is provided. */
export function formatPostDate(date: Date, dateEnd?: Date) {
  const start = date.toLocaleDateString('zh-Hant-HK', {
    year: 'numeric',
    month: 'long',
  });

  if (!dateEnd) return start;

  const sameYear = date.getFullYear() === dateEnd.getFullYear();
  const sameMonth = sameYear && date.getMonth() === dateEnd.getMonth();

  if (sameMonth) return start;

  if (sameYear) {
    const end = dateEnd.toLocaleDateString('zh-Hant-HK', {
      month: 'long',
    });
    return `${start} – ${end}`;
  }

  // 僅標年份的跨年文章（如 2023 – 2026）顯示「YYYY年 – YYYY年」
  const yearOnly =
    date.getUTCDate() === 1 &&
    dateEnd.getUTCDate() === 1 &&
    date.getUTCMonth() === 0 &&
    dateEnd.getUTCMonth() === 0;

  if (yearOnly) {
    return `${date.getUTCFullYear()}年 – ${dateEnd.getUTCFullYear()}年`;
  }

  const end = dateEnd.toLocaleDateString('zh-Hant-HK', {
    year: 'numeric',
    month: 'long',
  });
  return `${start} – ${end}`;
}
