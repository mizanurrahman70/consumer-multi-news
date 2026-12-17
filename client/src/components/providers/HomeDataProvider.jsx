"use client";

import { SWRConfig } from "swr";

import { HOME_ENDPOINT } from "@/api/client";

/**
 * Seeds SWR with server-loaded home data, so every section renders in the
 * first HTML (no loading flash, visible to search engines) and then keeps
 * refreshing in the browser through `useSection`.
 */
export function HomeDataProvider({ data, children }) {
  return <SWRConfig value={{ fallback: { [HOME_ENDPOINT]: data } }}>{children}</SWRConfig>;
}
