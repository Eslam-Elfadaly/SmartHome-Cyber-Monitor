import { useMutation, useQuery } from "@tanstack/react-query";
import { mockApi } from "@/Service/mockApi";
import type { AlertsType } from "@/mockData/alerts";
import { useQueryClient } from "@tanstack/react-query";
import type { AlertStatus } from "@/mockData/alerts";

type UpdateAlertPayload = {
  id: string
  status: AlertStatus
}

const useAlerts = ()=>{
    return useQuery<AlertsType[]>({
        queryKey: ['alerts'],
        // when the backend is ready: const {data} = await api.get<AlertsType[]>('alerts'); return data;
        queryFn: ()=> mockApi.getAlerts(),
        refetchInterval: 10000, // fake live
    })
}

export const useUpdateAlertStatus = ()=>{
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({id, status}: UpdateAlertPayload)=> mockApi.updateAlertStatus(id, status),
        onSuccess: ()=>{
            queryClient.invalidateQueries({ queryKey: ['alerts'] })
            queryClient.invalidateQueries({ queryKey: ['overview'] })
            queryClient.invalidateQueries({ queryKey: ['devices'] })
        }
        })
}
export default useAlerts
