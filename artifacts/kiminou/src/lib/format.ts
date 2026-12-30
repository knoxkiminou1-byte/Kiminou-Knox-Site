/** "2026-11-11" becomes "November 11, 2026"; a bare year stays a year. */
export function formatDate(value: string | Date | null | undefined) {
  if (!value) return "";
  if (typeof value === "string" && !/^\d{4}-\d{2}-\d{2}/.test(value)) return value;
  const date = typeof value === "string" ? new Date(value.length === 10 ? `${value}T12:00:00Z` : value) : value;
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

/** "PT41M43S" becomes "42 min". */
export function formatDuration(value: string) {
  const match = value.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!match) return "";
  const minutes = Number(match[1] || 0) * 60 + Number(match[2] || 0) + (Number(match[3] || 0) >= 30 ? 1 : 0);
  return `${minutes} min`;
}

export function downloadText(filename: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
