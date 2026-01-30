const BEIJING_TZ = "Asia/Shanghai";
const DIGEST_START_DATE = "2025-11-30";

function assertValidDateString(s: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    throw new Error(`Invalid date string: ${s}. Expected YYYY-MM-DD`);
  }
}

export function getBeijingRunDate(now = new Date()): string {
  // Convert to YYYY-MM-DD in Beijing time zone deterministically.
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: BEIJING_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(now);

  const year = parts.find((p) => p.type === "year")?.value;
  const month = parts.find((p) => p.type === "month")?.value;
  const day = parts.find((p) => p.type === "day")?.value;
  if (!year || !month || !day) throw new Error("Failed to compute Beijing date");

  return `${year}-${month}-${day}`;
}

export function getIssueNumber(runDate: string, startDate = DIGEST_START_DATE) {
  assertValidDateString(runDate);
  assertValidDateString(startDate);

  const run = new Date(`${runDate}T00:00:00.000+08:00`);
  const start = new Date(`${startDate}T00:00:00.000+08:00`);
  const diffMs = run.getTime() - start.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  return diffDays + 1;
}

export function formatIssueNumber(n: number) {
  return String(n).padStart(3, "0");
}


