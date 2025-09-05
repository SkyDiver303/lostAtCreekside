/**
 * Formats a given date/time string into U.S. format: MM/DD/YYYY hh:mm AM/PM
 * @param {string|Date} dateInput - A date string or Date object.
 * @returns {string} - The formatted date and time.
 */
export function formatDate(dateInput) {
  if (!dateInput) return "";

  const date = new Date(dateInput);

  // If invalid date
  if (isNaN(date)) return "";

  return date.toLocaleString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}
