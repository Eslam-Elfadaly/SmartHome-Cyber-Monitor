import { hoursAgo, minutesAgo } from '@/mockData/helpers'

export type AttackKind = 'brute_force' | 'dos' | 'replay';

export type AttacksType = {
    id: string,
    kind: AttackKind,
    sourceIp: string,
    targetDeviceId: string,
    targetDeviceName: string,
    createdAt: string,
    blocked: boolean,
    attempts: number,
    description: string,
}

// totals for the summary cards (last 7 days) - they add up to 176
export const attackTotals: Record<AttackKind, number> = {
    brute_force: 78,
    dos: 56,
    replay: 42,
}

export const attacksData: AttacksType[] = [
    {id: 'at1', kind: 'brute_force', sourceIp: '203.0.113.45', targetDeviceId: 'd1', targetDeviceName: 'Living-room Router', createdAt: minutesAgo(4), blocked: true, attempts: 212, description: 'Many failed admin logins in a short time. The source IP was blocked.'},
    {id: 'at2', kind: 'brute_force', sourceIp: '198.51.100.17', targetDeviceId: 'd2', targetDeviceName: 'Front Door Camera', createdAt: minutesAgo(12), blocked: false, attempts: 64, description: 'Login attempts against the camera admin page. Not blocked yet, review the device.'},
    {id: 'at3', kind: 'replay', sourceIp: '203.0.113.88', targetDeviceId: 'd1', targetDeviceName: 'Living-room Router', createdAt: hoursAgo(1), blocked: true, attempts: 18, description: 'Previously captured packets were re-sent to the router. Rejected as duplicates.'},
    {id: 'at4', kind: 'dos', sourceIp: '192.0.2.140', targetDeviceId: 'd1', targetDeviceName: 'Living-room Router', createdAt: hoursAgo(3), blocked: true, attempts: 4800, description: 'Traffic flood against the router. Rate limiting stopped it.'},
    {id: 'at5', kind: 'replay', sourceIp: '198.51.100.62', targetDeviceId: 'd3', targetDeviceName: 'Living-room Smart TV', createdAt: hoursAgo(5), blocked: false, attempts: 9, description: 'Captured remote-control packets replayed to the TV. Not blocked.'},
    {id: 'at6', kind: 'dos', sourceIp: '203.0.113.9', targetDeviceId: 'd4', targetDeviceName: 'Kitchen Smart Plug', createdAt: hoursAgo(15), blocked: true, attempts: 2300, description: 'Flood of connection requests to the plug. Blocked at the gateway.'},
    {id: 'at7', kind: 'brute_force', sourceIp: '192.0.2.77', targetDeviceId: 'd5', targetDeviceName: 'Nursery Camera', createdAt: hoursAgo(17), blocked: true, attempts: 131, description: 'Repeated password guesses on the camera. The source IP was blocked.'},
    {id: 'at8', kind: 'replay', sourceIp: '192.168.1.113', targetDeviceId: 'd10', targetDeviceName: 'Back Door Lock', createdAt: hoursAgo(26), blocked: true, attempts: 6, description: 'An unknown local device replayed an unlock command. Rejected and the device was isolated.'},
    {id: 'at9', kind: 'dos', sourceIp: '198.51.100.201', targetDeviceId: 'd2', targetDeviceName: 'Front Door Camera', createdAt: hoursAgo(30), blocked: true, attempts: 3900, description: 'Flood against the camera stream port. Rate limiting stopped it.'},
    {id: 'at10', kind: 'brute_force', sourceIp: '203.0.113.120', targetDeviceId: 'd1', targetDeviceName: 'Living-room Router', createdAt: hoursAgo(41), blocked: true, attempts: 305, description: 'Credential stuffing against the router login. The source IP was blocked.'},
]
