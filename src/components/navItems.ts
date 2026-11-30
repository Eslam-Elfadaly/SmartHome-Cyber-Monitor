import { Bell, LayoutDashboard, Monitor, ShieldAlert, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type NavItemType = {
    to: string,
    label: string,
    shortLabel: string, // used in the mobile bottom bar
    subtitle: string,   // small text above the page title
    icon: LucideIcon,
}

export const navItems: NavItemType[] = [
    { to: '/overview', label: 'Overview', shortLabel: 'Overview', subtitle: 'Overview', icon: LayoutDashboard },
    { to: '/devices', label: 'Devices', shortLabel: 'Devices', subtitle: 'Every device connected to your network', icon: Monitor },
    { to: '/alerts', label: 'Alerts', shortLabel: 'Alerts', subtitle: 'Review, acknowledge and resolve security alerts', icon: Bell },
    { to: '/attacks', label: 'Attacks', shortLabel: 'Attacks', subtitle: 'Detected attack attempts against your network', icon: ShieldAlert },
    { to: '/ai-insights', label: 'AI Insights', shortLabel: 'AI', subtitle: 'Based on the last 30 days of traffic', icon: Sparkles },
]
