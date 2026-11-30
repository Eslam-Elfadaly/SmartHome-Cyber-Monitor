import { hoursAgo, minutesAgo } from '@/mockData/helpers'

export type InsightKind = 'anomaly' | 'risk_summary' | 'recommendation';
export type ForecastLevel = 'low' | 'medium' | 'high';

export type InsightsType = {
    id: string,
    kind: InsightKind,
    title: string,
    description: string,
    confidence: number,
    deviceId: string,
    deviceName: string,
    createdAt: string,
    applied: boolean,
    actionLabel: string,
}

export type ForecastSlotType = {
    slot: string,
    level: ForecastLevel,
    label: string,
}

export const insightsData: InsightsType[] = [
    {
        id: 'in1', kind: 'anomaly',
        title: 'Your smart TV is sending data to an unfamiliar server between 2 and 4 AM',
        description: 'This does not match its normal behavior over the last 30 days. Isolating the TV until you review it is recommended.',
        confidence: 91, deviceId: 'd3', deviceName: 'Living-room Smart TV',
        createdAt: minutesAgo(10), applied: false, actionLabel: 'Apply recommendation',
    },
    {
        id: 'in2', kind: 'risk_summary',
        title: 'Front Door Camera is your most exposed device',
        description: 'Its firmware is two versions behind and it received login attempts from external addresses today. Update it to close the known gaps.',
        confidence: 87, deviceId: 'd2', deviceName: 'Front Door Camera',
        createdAt: minutesAgo(35), applied: false, actionLabel: 'Apply recommendation',
    },
    {
        id: 'in3', kind: 'recommendation',
        title: 'Change the Wi-Fi password and switch to WPA3',
        description: 'The current password is short and appears in common password lists. A new one blocks most of the brute-force attempts this week.',
        confidence: 95, deviceId: 'd1', deviceName: 'Living-room Router',
        createdAt: hoursAgo(1), applied: false, actionLabel: 'Apply recommendation',
    },
    {
        id: 'in4', kind: 'anomaly',
        title: 'New device is replaying captured traffic',
        description: 'It re-sent previously captured packets to 6 devices within two minutes of joining. It is already isolated; keep it blocked unless you recognize it.',
        confidence: 78, deviceId: 'd8', deviceName: 'Unknown device',
        createdAt: minutesAgo(22), applied: false, actionLabel: 'Keep isolated',
    },
]

// expected attack risk for the next 24 hours
export const riskForecastData: ForecastSlotType[] = [
    {slot: '00-03', level: 'medium', label: 'Medium'},
    {slot: '03-06', level: 'high', label: 'High'},
    {slot: '06-09', level: 'low', label: 'Low'},
    {slot: '09-12', level: 'low', label: 'Low'},
    {slot: '12-15', level: 'low', label: 'Low'},
    {slot: '15-18', level: 'medium', label: 'Medium'},
    {slot: '18-21', level: 'medium', label: 'Medium'},
    {slot: '21-00', level: 'high', label: 'Highest'},
]

export const forecastConfidence = 72;
