import { useSyncExternalStore } from "react";

export const BIRTH_DATE = Object.freeze({
  year: 2004,
  month: 6,
  day: 7,
});

export const SWITZERLAND_ARRIVAL_AGE = 9;
export const CODING_START_YEAR = 2017;

export function getCompletedYears({ year, month, day }, referenceDate = new Date()) {
  const currentYear = referenceDate.getFullYear();
  const currentMonth = referenceDate.getMonth() + 1;
  const currentDay = referenceDate.getDate();

  let years = currentYear - year;
  const hasReachedAnniversary =
    currentMonth > month || (currentMonth === month && currentDay >= day);

  if (!hasReachedAnniversary) {
    years -= 1;
  }

  return Math.max(0, years);
}

export function getPersonalStats(referenceDate = new Date()) {
  const age = getCompletedYears(BIRTH_DATE, referenceDate);
  const yearsInSwitzerland = Math.max(0, age - SWITZERLAND_ARRIVAL_AGE);
  const yearsCoding = Math.max(0, referenceDate.getFullYear() - CODING_START_YEAR);

  return {
    age,
    yearsInSwitzerland,
    yearsCoding,
  };
}

const SERVER_SNAPSHOT = getPersonalStats(new Date());

let cachedDayKey = null;
let cachedClientSnapshot = null;

function getDayKey(date) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function getClientSnapshot() {
  const now = new Date();
  const key = getDayKey(now);

  if (cachedDayKey !== key || !cachedClientSnapshot) {
    cachedDayKey = key;
    cachedClientSnapshot = getPersonalStats(now);
  }

  return cachedClientSnapshot;
}

function getServerSnapshot() {
  return SERVER_SNAPSHOT;
}

function subscribe(onStoreChange) {
  if (typeof document === "undefined") {
    return () => {};
  }

  const handleVisibilityChange = () => {
    if (document.visibilityState === "visible") {
      onStoreChange();
    }
  };

  document.addEventListener("visibilitychange", handleVisibilityChange);
  return () => {
    document.removeEventListener("visibilitychange", handleVisibilityChange);
  };
}

export function usePersonalStats() {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}
