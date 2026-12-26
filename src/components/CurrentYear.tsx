"use client";

import { useEffect, useState } from "react";

// Shows the visitor's current year, so the footer stays right after New Year
// without a redeploy. Starts from the build year for the server render.
export function CurrentYear() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return <span suppressHydrationWarning>{year}</span>;
}
