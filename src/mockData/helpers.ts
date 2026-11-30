// returns an ISO date string for "n minutes ago"
export const minutesAgo = (minutes: number): string => {
    return new Date(Date.now() - minutes * 60 * 1000).toISOString();
}

export const hoursAgo = (hours: number): string => minutesAgo(hours * 60);

export const daysAgo = (days: number): string => hoursAgo(days * 24);
