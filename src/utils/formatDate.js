export function formatDate(dateInput) {
  if (!dateInput) return "";

  let cleanedInput = dateInput;

  // Critical fix: Replace space with T for reliable parsing
  if (typeof dateInput === "string") {
    cleanedInput = dateInput.trim().replace(" ", "T");
  }

  const date = new Date(cleanedInput);

  if (isNaN(date.getTime())) {
    console.warn("Invalid date input:", dateInput);
    return "Invalid date";
  }

  return date.toLocaleString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}