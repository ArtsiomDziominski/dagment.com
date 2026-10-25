export function formatDateByPattern(dateInput, format) {
  const date = new Date(dateInput);

  const map = {
    yyyy: date.getFullYear(),
    MM: String(date.getMonth() + 1).padStart(2, "0"),
    dd: String(date.getDate()).padStart(2, "0"),
  };

  return format.replace(/yyyy|MM|dd/g, match => map[match]);
}
