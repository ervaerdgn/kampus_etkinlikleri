export function formatDate(date: string): string {
  const parsed = new Date(apiToInput(date) + "T00:00:00");
  if (Number.isNaN(parsed.getTime())) return date; 
  return parsed.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function apiToInput(date: string): string {
  const [gun, ay, yil] = date.split("-");
  return `${yil}-${ay}-${gun}`;
}


export function inputToApi(date: string): string {
  const [yil, ay, gun] = date.split("-");
  return `${gun}-${ay}-${yil}`;
}