import { useQuery } from "@tanstack/react-query";
import { mockApi } from "@/Service/mockApi";
import type { OverviewType } from "@/Service/mockApi";

const useOverview = ()=>{
    return useQuery<OverviewType>({
        queryKey: ['overview'],
        // when the backend is ready: const {data} = await api.get<OverviewType>('overview'); return data;
        queryFn: ()=> mockApi.getOverview(),
        refetchInterval: 10000, // fake live
    })
}

export default useOverview
