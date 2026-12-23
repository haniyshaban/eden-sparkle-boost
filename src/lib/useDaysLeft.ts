import { useEffect, useState } from "react";

const DEADLINE = new Date("2027-05-13T00:00:00+05:30").getTime();

/** Days until the duties start. Worked out in the browser, so a pre-built page never shows a stale number */
export const useDaysLeft = () => {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => setDays(Math.max(0, Math.ceil((DEADLINE - Date.now()) / 86400000))), []);
  return days;
};
