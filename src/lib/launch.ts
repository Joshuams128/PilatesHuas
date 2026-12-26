"use client";

import { useEffect, useState } from "react";

// All times are Toronto time (EST, UTC-5 in winter), written here in UTC.
// The checks run in the visitor's browser, so the site switches on its own
// at these moments without a redeploy, even from a cached page.

// Boxing Week offers come down at 11:55 PM Dec 31, 2026.
export const BOXING_WEEK_ENDS_AT = Date.UTC(2027, 0, 1, 4, 55, 0);

// The 2027 packages and membership terms go live at 12:00 AM Jan 1, 2027.
export const NEW_YEAR_PRICING_LIVE_AT = Date.UTC(2027, 0, 1, 5, 0, 0);

// The New Year, New Haus Intro comes down at 11:55 PM Jan 31, 2027.
export const NEW_YEAR_INTRO_ENDS_AT = Date.UTC(2027, 1, 1, 4, 55, 0);

export type PricingPhase = {
  /** Founding Unlimited and Boxing Week 10 Class Pack are on sale. */
  boxingWeek: boolean;
  /** The 2027 packages have replaced the 2026 ones. */
  newYear: boolean;
  /** The New Year, New Haus Intro is on sale. */
  newYearIntro: boolean;
};

export function pricingPhaseAt(now: number): PricingPhase {
  return {
    boxingWeek: now < BOXING_WEEK_ENDS_AT,
    newYear: now >= NEW_YEAR_PRICING_LIVE_AT,
    newYearIntro: now >= NEW_YEAR_PRICING_LIVE_AT && now < NEW_YEAR_INTRO_ENDS_AT,
  };
}

/**
 * null = not yet known (server render / first paint; render nothing price-related).
 * Checked in the browser every 15 seconds, so an open page switches too.
 */
export function usePricingPhase(): PricingPhase | null {
  const [phase, setPhase] = useState<PricingPhase | null>(null);
  useEffect(() => {
    const check = () => {
      const next = pricingPhaseAt(Date.now());
      setPhase((prev) =>
        prev &&
        prev.boxingWeek === next.boxingWeek &&
        prev.newYear === next.newYear &&
        prev.newYearIntro === next.newYearIntro
          ? prev
          : next
      );
    };
    check();
    const id = setInterval(check, 15_000);
    return () => clearInterval(id);
  }, []);
  return phase;
}
