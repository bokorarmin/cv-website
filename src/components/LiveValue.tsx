'use client';

import { useEffect, useState } from 'react';

import { BIRTH_DATE, yearsSince } from '../data/profile';

const COMPUTE = {
  age: () => yearsSince(BIRTH_DATE),
  year: () => new Date().getFullYear(),
};

/**
 * A number that depends on today's date. The HTML holds the value from the
 * day of the build; the browser corrects it if it has changed since.
 */
export const LiveValue = ({ kind }: { kind: keyof typeof COMPUTE }) => {
  const [value, setValue] = useState(COMPUTE[kind]);
  useEffect(() => setValue(COMPUTE[kind]()), [kind]);
  return <span suppressHydrationWarning>{value}</span>;
};
