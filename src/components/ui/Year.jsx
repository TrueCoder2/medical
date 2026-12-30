'use client';

import { useSyncExternalStore } from 'react';

const buildYear = new Date().getFullYear();

/** Current year, correct even if the site was last built in an earlier year. */
export default function Year() {
  return useSyncExternalStore(() => () => {}, () => new Date().getFullYear(), () => buildYear);
}
