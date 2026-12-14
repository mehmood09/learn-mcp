
export interface TimeResult {
  timezone: string;
  currentTime: string;
}

export function getCurrentTime(
  timezone: string = "Asia/Karachi"
): TimeResult {
  const currentTime = new Intl.DateTimeFormat("en", {
    dateStyle: "full",
    timeStyle: "long",
    timeZone: timezone,
  }).format(new Date());

  return {
    timezone,
    currentTime,
  };
}
