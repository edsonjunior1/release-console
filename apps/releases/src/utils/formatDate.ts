const utcFormat = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' });

const day = utcFormat({ month: 'short', day: 'numeric' });
const weekday = utcFormat({ weekday: 'long' });
const time = utcFormat({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

/** All of them take an ISO 8601 date and use UTC. */
export const formatDay = (iso: string) => day.format(new Date(iso));
export const formatWeekday = (iso: string) => weekday.format(new Date(iso));
export const formatTime = (iso: string) => time.format(new Date(iso));
