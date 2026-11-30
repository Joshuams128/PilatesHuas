"use client";

import { useEffect, useState } from "react";

// New pricing goes live at 12:00 AM Dec 1, 2026 Toronto time (EST, UTC-5).
// Remove this file (and the "before launch" content that uses it) once live.
export const NEW_PRICING_LIVE_AT = Date.UTC(2026, 11, 1, 5, 0, 0);

/**
 * null  = not yet known (server render / first paint; render nothing price-related)
 * false = before launch, show the old pricing
 * true  = launched, show the new pricing
 * Checked in the browser, so the switch happens without a redeploy.
 */
export function useNewPricingLive(): boolean | null {
  const [live, setLive] = useState<boolean | null>(null);
  useEffect(() => {
    const check = () => setLive(Date.now() >= NEW_PRICING_LIVE_AT);
    check();
    const id = setInterval(check, 30_000);
    return () => clearInterval(id);
  }, []);
  return live;
}
