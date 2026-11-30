import { daysAgo, hoursAgo, minutesAgo } from '@/mockData/helpers'

export type DeviceKind = 'router' | 'camera' | 'smart_tv' | 'smart_plug' | 'thermostat' | 'door_lock' | 'garage_door' | 'speaker' | 'hub' | 'access_panel' | 'wifi_ap' | 'smart_meter' | 'unknown';
export type DeviceStatus = 'Secure' | 'offline' | 'At_risk' | 'isolated';
export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';
// resident = the resident's own device, compound = managed by the compound
export type DeviceOwner = 'resident' | 'compound';

export type DeviceActivityType = {
    id: string,
    message: string,
    time: string,
}

export type DevicesType = {
    id: string,
    owner: DeviceOwner,
    name: string,
    kind: DeviceKind,
    ip: string,
    mac: string,
    status: DeviceStatus,
    risk: RiskLevel,
    firmware: string,
    latestFirmware: string,
    lastSeen: string,
    addedAt: string,
    activity: DeviceActivityType[],
}

export const devicesData: DevicesType[] = [
    {
        id: 'd1', owner: 'compound', name: 'Living-room Router', kind: 'router', ip: '192.168.1.1', mac: '3C:84:6A:1F:00:01',
        status: 'At_risk', risk: 'critical', firmware: 'v4.2.0', latestFirmware: 'v4.2.0',
        lastSeen: minutesAgo(0), addedAt: daysAgo(180),
        activity: [
            {id: 'd1-a1', message: 'Repeated failed admin logins', time: minutesAgo(4)},
            {id: 'd1-a2', message: 'Replay attack blocked', time: hoursAgo(1)},
        ],
    },
    {
        id: 'd2', owner: 'compound', name: 'Front Door Camera', kind: 'camera', ip: '192.168.1.23', mac: '3C:84:6A:1F:92:B0',
        status: 'At_risk', risk: 'critical', firmware: 'v2.1.4', latestFirmware: 'v2.3.0',
        lastSeen: minutesAgo(2), addedAt: daysAgo(21),
        activity: [
            {id: 'd2-a1', message: 'Login attempt from external IP', time: minutesAgo(2)},
            {id: 'd2-a2', message: 'Firmware check failed', time: hoursAgo(1)},
            {id: 'd2-a3', message: 'Stream opened from home network', time: hoursAgo(6)},
        ],
    },
    {
        id: 'd3', owner: 'resident', name: 'Living-room Smart TV', kind: 'smart_tv', ip: '192.168.1.41', mac: '5C:AA:FD:2B:10:41',
        status: 'At_risk', risk: 'medium', firmware: 'v9.0.3', latestFirmware: 'v9.1.0',
        lastSeen: minutesAgo(1), addedAt: daysAgo(120),
        activity: [
            {id: 'd3-a1', message: 'Unusual outbound traffic at night', time: hoursAgo(3)},
        ],
    },
    {
        id: 'd4', owner: 'resident', name: 'Kitchen Smart Plug', kind: 'smart_plug', ip: '192.168.1.57', mac: 'A4:CF:12:7E:55:57',
        status: 'Secure', risk: 'low', firmware: 'v1.4.2', latestFirmware: 'v1.4.2',
        lastSeen: minutesAgo(1), addedAt: daysAgo(90),
        activity: [
            {id: 'd4-a1', message: 'Reconnected after outage', time: hoursAgo(20)},
        ],
    },
    {
        id: 'd5', owner: 'resident', name: 'Nursery Camera', kind: 'camera', ip: '192.168.1.62', mac: '3C:84:6A:1F:92:62',
        status: 'Secure', risk: 'low', firmware: 'v2.3.0', latestFirmware: 'v2.3.0',
        lastSeen: minutesAgo(0), addedAt: daysAgo(60),
        activity: [
            {id: 'd5-a1', message: 'Brute-force attempt blocked', time: hoursAgo(22)},
        ],
    },
    {
        id: 'd6', owner: 'resident', name: 'Hallway Thermostat', kind: 'thermostat', ip: '192.168.1.70', mac: 'B8:27:EB:90:12:70',
        status: 'Secure', risk: 'low', firmware: 'v3.0.1', latestFirmware: 'v3.0.1',
        lastSeen: minutesAgo(1), addedAt: daysAgo(200),
        activity: [],
    },
    {
        id: 'd7', owner: 'resident', name: 'Garage Door Opener', kind: 'garage_door', ip: '192.168.1.78', mac: 'DC:A6:32:5A:78:78',
        status: 'offline', risk: 'low', firmware: 'v1.1.0', latestFirmware: 'v1.1.0',
        lastSeen: hoursAgo(3), addedAt: daysAgo(150),
        activity: [
            {id: 'd7-a1', message: 'Went offline', time: hoursAgo(3)},
        ],
    },
    {
        id: 'd8', owner: 'resident', name: 'Unknown device', kind: 'unknown', ip: '192.168.1.113', mac: 'F2:11:9C:0D:AA:13',
        status: 'isolated', risk: 'high', firmware: 'Unknown', latestFirmware: 'Unknown',
        lastSeen: minutesAgo(22), addedAt: minutesAgo(25),
        activity: [
            {id: 'd8-a1', message: 'Replayed captured packets to 6 devices', time: minutesAgo(23)},
            {id: 'd8-a2', message: 'Joined the network', time: minutesAgo(25)},
        ],
    },
    {
        id: 'd9', owner: 'resident', name: 'Bedroom Smart Speaker', kind: 'speaker', ip: '192.168.1.84', mac: '68:54:FD:31:84:84',
        status: 'Secure', risk: 'low', firmware: 'v6.2.0', latestFirmware: 'v6.2.0',
        lastSeen: minutesAgo(3), addedAt: daysAgo(75),
        activity: [],
    },
    {
        id: 'd10', owner: 'resident', name: 'Back Door Lock', kind: 'door_lock', ip: '192.168.1.91', mac: 'E0:5A:1B:44:91:91',
        status: 'Secure', risk: 'low', firmware: 'v2.0.5', latestFirmware: 'v2.0.5',
        lastSeen: minutesAgo(2), addedAt: daysAgo(110),
        activity: [],
    },
    {
        id: 'd11', owner: 'resident', name: 'Living-room Light Hub', kind: 'hub', ip: '192.168.1.95', mac: '00:17:88:6C:95:95',
        status: 'Secure', risk: 'low', firmware: 'v1.9.0', latestFirmware: 'v1.9.0',
        lastSeen: minutesAgo(1), addedAt: daysAgo(170),
        activity: [],
    },
    {
        id: 'd12', owner: 'resident', name: 'Backyard Camera', kind: 'camera', ip: '192.168.1.66', mac: '3C:84:6A:1F:92:66',
        status: 'Secure', risk: 'low', firmware: 'v2.3.0', latestFirmware: 'v2.3.0',
        lastSeen: minutesAgo(0), addedAt: daysAgo(45),
        activity: [],
    },
    {
        id: 'd13', owner: 'resident', name: 'Laundry Smart Plug', kind: 'smart_plug', ip: '192.168.1.58', mac: 'A4:CF:12:7E:55:58',
        status: 'offline', risk: 'low', firmware: 'v1.4.2', latestFirmware: 'v1.4.2',
        lastSeen: hoursAgo(8), addedAt: daysAgo(30),
        activity: [
            {id: 'd13-a1', message: 'Went offline', time: hoursAgo(8)},
        ],
    },
    {
        id: 'd14', owner: 'resident', name: 'Kids-room Smart Speaker', kind: 'speaker', ip: '192.168.1.85', mac: '68:54:FD:31:85:85',
        status: 'Secure', risk: 'low', firmware: 'v6.2.0', latestFirmware: 'v6.2.0',
        lastSeen: minutesAgo(2), addedAt: daysAgo(7),
        activity: [],
    },
]
