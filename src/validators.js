export function ensurePercent(p) {
  const n = Number(p);
  if (!Number.isInteger(n) || n < 0 || n > 100) {
    throw new Error('percentComplete debe estar entre 0 y 100 (entero).');
  }
  return n;
}

export function ensureDates(startDate, endDate) {
  const s = new Date(startDate);
  if (Number.isNaN(s.getTime())) throw new Error('startDate inválida.');
  if (endDate !== undefined && endDate !== null) {
    const e = new Date(endDate);
    if (Number.isNaN(e.getTime())) throw new Error('endDate inválida.');
    if (e < s) throw new Error('endDate no puede ser anterior a startDate.');
  }
}
