const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  if (returnDate.getTime() <= dueDate.getTime()) return 0;
  const daysLate = Math.ceil(
    (returnDate.getTime() - dueDate.getTime()) / MS_PER_DAY,
  );
  return daysLate * ratePerDay;
}
