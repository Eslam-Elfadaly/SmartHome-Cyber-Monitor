import type { AttackKind, AttacksType } from "@/mockData/attacks";
import { mockApi } from "@/Service/mockApi";
import { useQuery } from "@tanstack/react-query";



const useAttacks = ()=>{
    return useQuery<{attacks: AttacksType[], totals: Record<AttackKind, number>}>({
        queryKey:['attacks'],
        queryFn: ()=> mockApi.getAttacks(),
        refetchInterval: 10000
    })
}


export default useAttacks