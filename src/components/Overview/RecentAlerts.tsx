import { Link } from 'react-router'
import type { AlertsType } from '@/mockData/alerts'
import SeverityBadge from '@/components/SeverityBadge'
import { timeAgo } from '@/lib/timeAgo'

function RecentAlerts({alerts}: {alerts: AlertsType[]}) {

  return (
    <section className='p-6 rounded-3xl bg-card border border-border'>

      <div className='flex items-center justify-between'>
        <h2 className='text-lg font-bold'>Recent alerts</h2>
        <Link to='/alerts' className='text-sm font-semibold text-primary hover:underline'>View all</Link>
      </div>

      {alerts.length === 0 ? (
        <p className='mt-6 text-foreground/60'>No active alerts.</p>
      ) : (
        <ul className='mt-4 flex flex-col'>
          {alerts.map((alert)=>(
            <li key={alert.id} className='flex items-center gap-4 py-3'>
              <div className='w-24 shrink-0'>
                <SeverityBadge severity={alert.severity}/>
              </div>
              <div className='min-w-0 flex-1'>
                <p className='font-semibold truncate'>{alert.title}</p>
                <p className='text-[13px] text-foreground/60 truncate'>{alert.deviceName}</p>
              </div>
              <span className='shrink-0 text-[13px] text-foreground/60'>{timeAgo(alert.createdAt)}</span>
            </li>
          ))}
        </ul>
      )}

    </section>
  )
}

export default RecentAlerts
