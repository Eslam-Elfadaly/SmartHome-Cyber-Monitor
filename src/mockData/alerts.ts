import { hoursAgo, minutesAgo } from '@/mockData/helpers'

export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical';
export type AlertStatus = 'new' | 'acknowledged' | 'resolved';

export type AlertsType = {
    id: string,
    title: string,
    severity: AlertSeverity,
    deviceId: string,
    deviceName: string,
    status: AlertStatus,
    assignee: string | null,
    createdAt: string,
}

export const alertsData: AlertsType[] = [
    {id: 'al1', title: 'Repeated failed logins on router admin', severity: 'critical', deviceId: 'd1', deviceName: 'Living-room Router', status: 'new', assignee: null, createdAt: minutesAgo(4)},
    {id: 'al2', title: 'Login attempt on camera from external IP', severity: 'critical', deviceId: 'd2', deviceName: 'Front Door Camera', status: 'new', assignee: null, createdAt: hoursAgo(7)},
    {id: 'al3', title: 'Unknown device joined the network', severity: 'high', deviceId: 'd8', deviceName: 'Unknown device', status: 'new', assignee: null, createdAt: minutesAgo(22)},
    {id: 'al4', title: 'Camera firmware is out of date', severity: 'medium', deviceId: 'd2', deviceName: 'Front Door Camera', status: 'acknowledged', assignee: 'IT Specialist', createdAt: hoursAgo(1)},
    {id: 'al5', title: 'Unusual outbound traffic at night', severity: 'medium', deviceId: 'd3', deviceName: 'Living-room Smart TV', status: 'new', assignee: null, createdAt: hoursAgo(3)},
    {id: 'al6', title: 'Weak Wi-Fi password detected', severity: 'low', deviceId: 'd1', deviceName: 'Living-room Router', status: 'acknowledged', assignee: 'IT Specialist', createdAt: hoursAgo(5)},
    {id: 'al7', title: 'Replay attack detected on router', severity: 'medium', deviceId: 'd1', deviceName: 'Living-room Router', status: 'acknowledged', assignee: 'IT Specialist', createdAt: hoursAgo(14)},
    {id: 'al8', title: 'Smart plug reconnected after outage', severity: 'low', deviceId: 'd4', deviceName: 'Kitchen Smart Plug', status: 'resolved', assignee: null, createdAt: hoursAgo(20)},
]
