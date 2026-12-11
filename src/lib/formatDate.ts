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

  // 僅標年份的跨年文章（date: YYYY-01, dateEnd: YYYY-12）顯示「YYYY年 – YYYY年」
  if (date.getMonth() === 0 && dateEnd.getMonth() === 11) {
    return `${date.getFullYear()}年 – ${dateEnd.getFullYear()}年`;
  }

  const end = dateEnd.toLocaleDateString('zh-Hant-HK', {
    year: 'numeric',
    month: 'long',
  });
  return `${start} – ${end}`;
}
