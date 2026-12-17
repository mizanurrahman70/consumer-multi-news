"use client";

import { useHome } from "./useHome";

/**
 * One home-page section's data, e.g. `useSection("tip")`.
 * Every section shares the single /api/home request through SWR.
 */
export function useSection(name) {
  const { data } = useHome();
  return data?.[name];
}
