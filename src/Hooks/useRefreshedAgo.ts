import { useEffect, useState } from 'react'

// seconds since the last successful refresh (ticks every second). null = nothing loaded yet
const useRefreshedAgo = (dataUpdatedAt: number)=>{

  const [now, setNow] = useState<number>(()=> Date.now());

  useEffect(()=>{
    const timer = setInterval(()=> setNow(Date.now()), 1000);
    return ()=> clearInterval(timer);
  }, []);

  return dataUpdatedAt ? Math.max(0, Math.round((now - dataUpdatedAt) / 1000)) : null;
}

export default useRefreshedAgo
