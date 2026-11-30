import { Bell, CheckCircle2, Monitor, ShieldCheck } from 'lucide-react'
import useOverview from '@/Hooks/API_Hooks/useOverview'
import SecurityHero from '@/components/Overview/SecurityHero'
import StatCard from '@/components/Overview/StatCard'
import AttacksChart from '@/components/Overview/AttacksChart'
import LiveActivity from '@/components/Overview/LiveActivity'
import RecentAlerts from '@/components/Overview/RecentAlerts'
import TopInsight from '@/components/Overview/TopInsight'
import { Skeleton } from '@/components/ui/skeleton'

function Overview() {

  const {data: overview, isPending, isError} = useOverview();

  if(isPending){
    return (
      <div className='grid gap-5 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]'>
        <Skeleton className='h-96 rounded-3xl'/>
        <div className='grid grid-cols-[repeat(2,minmax(0,1fr))] gap-5'>
          <Skeleton className='h-44 rounded-3xl'/>
          <Skeleton className='h-44 rounded-3xl'/>
          <Skeleton className='h-44 rounded-3xl'/>
          <Skeleton className='h-44 rounded-3xl'/>
        </div>
        <Skeleton className='h-96 rounded-3xl'/>
        <Skeleton className='h-96 rounded-3xl'/>
      </div>
    )
  }

  if(isError || !overview) return <p className='text-destructive'>Could not load the overview. Please try again.</p>

  const {stats} = overview;

  return (
    <div className='grid gap-5 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]'>

      {/* row 1: security hero + 4 stats */}
      <SecurityHero overview={overview}/>

      <div className='grid grid-cols-[repeat(2,minmax(0,1fr))] gap-5'>
        <StatCard icon={Monitor} iconClassName='bg-accent text-primary' value={stats.totalDevices} label='Total devices' note={`${stats.addedThisWeek} added this week`}/>
        <StatCard icon={CheckCircle2} iconClassName='bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' value={stats.onlineDevices} label='Online now' note={`${stats.offlineDevices} offline`}/>
        <StatCard icon={Bell} iconClassName='bg-rose-500/15 text-rose-600 dark:text-rose-400' value={stats.activeAlerts} label='Active alerts' note={`${stats.criticalAlerts} critical`} noteClassName='text-rose-600 dark:text-rose-400'/>
        <StatCard icon={ShieldCheck} iconClassName='bg-amber-500/15 text-amber-600 dark:text-amber-400' value={stats.blockedAttacks} label='Blocked attacks' note='Last 7 days'/>
      </div>

      {/* row 2: chart + live activity */}
      <AttacksChart data={overview.attacksPerDay} total={stats.blockedAttacks}/>
      <LiveActivity activity={overview.liveActivity}/>

      {/* row 3: recent alerts + top insight */}
      <RecentAlerts alerts={overview.recentAlerts}/>
      <TopInsight insight={overview.topInsight}/>

    </div>
  )
}

export default Overview
