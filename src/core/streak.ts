export interface StreakDay { readonly streak: number; readonly lastActive: number }

/** The day streak after practising on `today` (local day numbers), and the day it now counts as last active. */
export function streakAfter(streak: number, lastActive: number, today: number): StreakDay {
  if (lastActive === today - 1) return { streak: streak + 1, lastActive: today };
  if (lastActive < today) return { streak: 1, lastActive: today };
  // The clock went back: a flight west, a corrected date, or progress from a device already in tomorrow. No day was missed.
  // Tomorrow's day stays counted; one further ahead was a wrong clock, and waiting for it would freeze the streak.
  return { streak: Math.max(1, streak), lastActive: lastActive === today + 1 ? lastActive : today };
}
