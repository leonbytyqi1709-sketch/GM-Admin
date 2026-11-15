export const EVENING_SLOTS = ["19:30", "20:30", "21:30", "22:00"];

// Einmalige Abweichungen; die Wochenenden zwischen den Zeiträumen bleiben regulär.
export function hasEveningSchedule(dateStr: string): boolean {
  return (
    /^2026-11-(16|17|18|19|20)$/.test(dateStr) ||
    /^2026-11-(23|24|25|26|27)$/.test(dateStr)
  );
}
