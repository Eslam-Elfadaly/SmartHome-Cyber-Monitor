import { useIsFetching } from '@tanstack/react-query'
import useAlerts from '@/Hooks/API_Hooks/useAlerts'
import useRefreshedAgo from '@/Hooks/useRefreshedAgo'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

// "Live · refreshed 10 s ago"
function LiveBadge() {

  const {dataUpdatedAt} = useAlerts();
  const isFetching = useIsFetching() > 0;
  const seconds = useRefreshedAgo(dataUpdatedAt);

  return (
    <Badge variant='outline' className='h-11.5 gap-2.5 px-4 rounded-full bg-card border-border text-[13px] font-normal text-foreground/70'>
      <span className={cn('size-2 rounded-full bg-primary', isFetching && 'animate-pulse')}/>
      {seconds === null ? 'Live · connecting' : `Live · refreshed ${seconds} s ago`}
    </Badge>
  )
}

export default LiveBadge
