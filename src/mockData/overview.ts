import { hoursAgo, minutesAgo } from '@/mockData/helpers'

export type AttacksPerDayType = {
    day: string,
    count: number,
}

export type SecurityScoreType = {
    score: number,
    potentialScore: number,
    lastScanMinutesAgo: number,
    issues: string[],
}

// last 7 days, adds up to 176
export const attacksPerDayData: AttacksPerDayType[] = [
    {day: 'Mon', count: 18},
    {day: 'Tue', count: 25},
    {day: 'Wed', count: 12},
    {day: 'Thu', count: 31},
    {day: 'Fri', count: 22},
    {day: 'Sat', count: 40},
    {day: 'Sun', count: 28},
]

export const securityScoreData: SecurityScoreType = {
    score: 80,
    potentialScore: 94,
    lastScanMinutesAgo: 2,
    issues: [
        'Outdated camera firmware',
        'Weak Wi-Fi password',
        'Unknown device on network',
    ],
}

export type ActivityTone = 'success' | 'danger' | 'info' | 'warning';

export type LiveActivityType = {
    id: string,
    title: string,
    detail: string,
    tone: ActivityTone,
    createdAt: string,
}

// newest first - the "Live activity" card on the overview
export const liveActivityData: LiveActivityType[] = [
    {id: 'la1', title: 'Brute-force attempt blocked', detail: 'From 203.0.113.45', tone: 'success', createdAt: minutesAgo(4)},
    {id: 'la2', title: 'Camera login from external IP', detail: 'Front Door Camera', tone: 'danger', createdAt: minutesAgo(12)},
    {id: 'la3', title: 'Unknown device isolated', detail: '192.168.1.113', tone: 'info', createdAt: minutesAgo(22)},
    {id: 'la4', title: 'Replay attack blocked', detail: 'From 203.0.113.88', tone: 'success', createdAt: hoursAgo(1)},
    {id: 'la5', title: 'Firmware update available', detail: 'Front Door Camera', tone: 'warning', createdAt: hoursAgo(3)},
]
