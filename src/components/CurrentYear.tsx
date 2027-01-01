"use client";

import { useEffect, useState } from "react";

// Shown on the server render and the first paint. The effect below then
// swaps in the visitor's own current year, so the footer stays right after
// New Year without a redeploy. This only needs bumping to skip the brief
// flash of an old year.
const FALLBACK_YEAR = 2027;

export function CurrentYear() {
  const [year, setYear] = useState<number>(FALLBACK_YEAR);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return <>{year}</>;
}
