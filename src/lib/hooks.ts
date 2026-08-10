"use client";

import { useEffect, useState } from "react";

/** SSR-safe media query hook. Always returns `false` on the server. */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

/** Below this width windows become full-screen sheets instead of floating. */
export const useIsMobile = () => useMediaQuery("(max-width: 767px)");

/** Touch/pen input — used to switch icons from double-click to single-tap. */
export const useIsCoarsePointer = () => useMediaQuery("(pointer: coarse)");

/** Live clock, updated once per second. */
export function useClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return now;
}
