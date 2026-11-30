import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { mockApi } from '@/Service/mockApi'
import type { InsightsResponseType } from '@/Service/mockApi'

export const useInsights = () => {
  return useQuery<InsightsResponseType>({
    queryKey: ['insights'],
    queryFn: () => mockApi.getInsights(),
    refetchInterval: 10000,
  })
}

export const useApplyInsight = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => mockApi.applyInsight(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['insights'] })
      queryClient.invalidateQueries({ queryKey: ['overview'] })
      queryClient.invalidateQueries({ queryKey: ['devices'] })
      queryClient.invalidateQueries({ queryKey: ['alerts'] })
    },
  })
}

export default useInsights