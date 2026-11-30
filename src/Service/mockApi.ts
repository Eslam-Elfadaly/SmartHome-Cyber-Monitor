import { devicesData } from '@/mockData/devices'
import type { DevicesType } from '@/mockData/devices'
import { alertsData } from '@/mockData/alerts'
import type { AlertsType, AlertStatus, AlertSeverity } from '@/mockData/alerts'
import { attackTotals, attacksData } from '@/mockData/attacks'
import type { AttackKind, AttacksType } from '@/mockData/attacks'
import { forecastConfidence, insightsData, riskForecastData } from '@/mockData/insights'
import type { ForecastSlotType, InsightsType } from '@/mockData/insights'
import { attacksPerDayData, liveActivityData, securityScoreData } from '@/mockData/overview'
import type { AttacksPerDayType, LiveActivityType, SecurityScoreType } from '@/mockData/overview'

// the "database": copies in memory, so mutations survive refetches until you reload the page
// (the MVP serves ONE unit of the compound, so there is no unit filter anywhere)
let devices: DevicesType[] = structuredClone(devicesData);
let alerts: AlertsType[] = structuredClone(alertsData);
let attacks: AttacksType[] = structuredClone(attacksData);
let insights: InsightsType[] = structuredClone(insightsData);

// fake network delay so the loading skeletons show
const delay = (ms = 600) => new Promise<void>((resolve) => setTimeout(resolve, ms));


const newestFirst = <T extends { createdAt: string }>(list: T[]): T[] => {
    return [...list].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export type OverviewType = {
    stats: {
        totalDevices: number,
        addedThisWeek: number,
        protectedDevices: number,
        onlineDevices: number,
        offlineDevices: number,
        activeAlerts: number,
        criticalAlerts: number,
        blockedAttacks: number,
    },
    security: SecurityScoreType,
    attacksPerDay: AttacksPerDayType[],
    recentAlerts: AlertsType[],
    liveActivity: LiveActivityType[],
    topInsight: InsightsType | null,
}

export type AttacksResponseType = {
    attacks: AttacksType[],
    totals: Record<AttackKind, number>,
}

export type InsightsResponseType = {
    insights: InsightsType[],
    forecast: ForecastSlotType[],
    forecastConfidence: number,
}

const SEVERITY_RANK: Record<AlertSeverity, number> = {
  low: 1,
  medium: 2,
  high: 3,
  critical: 4,
}

export const mockApi = {

    

    // ---------- reads ----------
    getOverview: async (): Promise<OverviewType> => {
        await delay();

        const activeAlerts = alerts.filter((a) => a.status !== 'resolved');
        const offlineDevices = devices.filter((d) => d.status === 'offline').length;

        return structuredClone({
            stats: {
                totalDevices: devices.length,
                addedThisWeek: devices.filter((d) => Date.now() - new Date(d.addedAt).getTime() < 7 * 24 * 60 * 60 * 1000).length,
                protectedDevices: devices.filter((d) => d.status !== 'isolated').length,
                onlineDevices: devices.length - offlineDevices,
                offlineDevices: offlineDevices,
                activeAlerts: activeAlerts.length,
                criticalAlerts: activeAlerts.filter((a) => a.severity === 'critical').length,
                blockedAttacks: attacksPerDayData.reduce((sum, day) => sum + day.count, 0),
            },
            security: securityScoreData,
            attacksPerDay: attacksPerDayData,
            recentAlerts: newestFirst(activeAlerts).slice(0, 5),
            liveActivity: liveActivityData,
            topInsight: insights.find((i) => !i.applied) ?? null,
        });
    },

    getDevices: async (): Promise<DevicesType[]> => {
        await delay();
        return structuredClone(devices);
    },

    getAlerts: async (): Promise<AlertsType[]> => {
        await delay();
        return structuredClone(newestFirst(alerts));
    },

    getAttacks: async (): Promise<AttacksResponseType> => {
        await delay();
        return structuredClone({ attacks: newestFirst(attacks), totals: attackTotals });
    },


    getInsights: async (): Promise<InsightsResponseType> => {
        await delay();
        return structuredClone({ insights: newestFirst(insights), forecast: riskForecastData, forecastConfidence });
    },

    // ---------- mutations ----------
    isolateDevice: async (id: string): Promise<DevicesType> => {
        await delay(400);
        const device = devices.find((d) => d.id === id);
        if(!device) throw new Error('Device not found');
        device.status = 'isolated';
        return structuredClone(device);
    },

    unisolateDevice: async (id: string): Promise<DevicesType> => {
        await delay(400);
        const device = devices.find((d) => d.id === id);
        if(!device) throw new Error('Device not found');
        device.status = 'Secure';
        device.risk = 'low';
        return structuredClone(device);
    },

       // acknowledging an alert assigns it to the specialist
    updateAlertStatus: async (id: string, status: AlertStatus): Promise<AlertsType> => {
     await delay(300)
     const alert = alerts.find((a) => a.id === id)
     if (!alert) throw new Error('Alert not found')
   
     alert.status = status
     if (status !== 'new') alert.assignee = alert.assignee ?? 'IT Specialist'
   
     if (status === 'resolved') {
       const remainingOpen = alerts.filter(
         (a) => a.deviceId === alert.deviceId && a.status !== 'resolved'
       )
       const device = devices.find((d) => d.id === alert.deviceId)
   
       if (device) {
         if (remainingOpen.length === 0) {
           device.risk = 'low'
           if (device.status === 'At_risk') device.status = 'Secure'
         } else {
           // Set device risk to the highest severity among remaining open alerts
           const highestRemaining = remainingOpen.reduce((max, curr) =>
             SEVERITY_RANK[curr.severity] > SEVERITY_RANK[max.severity] ? curr : max
           )
           device.risk = highestRemaining.severity
         }
       }
     }
   
     return structuredClone(alert)
   },

    applyInsight: async (id: string): Promise<InsightsType> => {
  await delay(300)
  const insight = insights.find((item) => item.id === id)
  if (!insight) throw new Error('Insight not found')

  insight.applied = true

  const device = devices.find((d) => d.id === insight.deviceId)
  if (device) {
    if (insight.id === 'in1' || insight.id === 'in4') {
      // Isolate suspicious/anomalous device
      device.status = 'isolated'
    } else {
      // Remediation applied (firmware updated / WPA3 enabled)
      device.risk = 'low'
      if (device.status === 'At_risk') {
        device.status = 'Secure'
      }
      // Also resolve open alerts linked to this remediated device
      for (const alert of alerts) {
        if (alert.deviceId === device.id && alert.status !== 'resolved') {
          alert.status = 'resolved'
          alert.assignee = alert.assignee ?? 'IT Specialist'
        }
      }
    }
  }

  return structuredClone(insight)
},

    // mock login: any valid-format email + password (8+ chars) succeeds
    login: async (email: string, password: string) => {
        await delay(700);
        if(!email.includes('@') || password.length < 8) throw new Error('Invalid email or password');
        return {
            token: 'mock-token',
            user: { id: 'staff-1', name: 'IT Specialist', email: email, role: 'it_specialist' as const },
        };
    },
}
