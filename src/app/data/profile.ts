export const BIRTH_DATE = new Date(2002, 4, 17); // 17 May 2002

/** Whole years between `from` and today. */
export const yearsSince = (from: Date, now = new Date()) => {
  let years = now.getFullYear() - from.getFullYear();
  const beforeAnniversary =
    now.getMonth() < from.getMonth() ||
    (now.getMonth() === from.getMonth() && now.getDate() < from.getDate());
  if (beforeAnniversary) years -= 1;
  return years;
};
