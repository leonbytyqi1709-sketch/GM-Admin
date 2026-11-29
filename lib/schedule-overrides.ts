export const EVENING_SLOTS: string[] = [];

// Sonderregelung deaktiviert – es gelten regulär alle regulären Slots laut Öffnungszeiten
export function hasEveningSchedule(_dateStr: string): boolean {
  return false;
}
