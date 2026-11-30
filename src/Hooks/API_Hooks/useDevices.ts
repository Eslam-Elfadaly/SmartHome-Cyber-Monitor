import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { mockApi } from "@/Service/mockApi";
import type { DevicesType } from "@/mockData/devices";

export const useDevices = () => {
    return useQuery<DevicesType[]>({
        queryKey: ['devices'],
        // when the backend is ready: const {data} = await api.get<DevicesType[]>('devices'); return data;
        queryFn: () => mockApi.getDevices(),
        refetchInterval: 10000, // fake live
    });
};

export const useIsolateDevice = () => {
    const queryClient = useQueryClient();

    return useMutation({
        // when the backend is ready: const {data} = await api.post<DevicesType>(`devices/${id}/isolate`); return data;
        mutationFn: (id: string) => mockApi.isolateDevice(id),
        onSuccess: (updatedDevice) => {
            queryClient.invalidateQueries({ queryKey: ['devices'] });
            queryClient.invalidateQueries({ queryKey: ['overview'] });
            toast.success(`${updatedDevice.name} has been isolated`);
        },
        onError: () => {
            toast.error('Failed to isolate device. Please try again.');
        },
    });
};

export const useUnisolateDevice = () => {
    const queryClient = useQueryClient();

    return useMutation({
        // when the backend is ready: const {data} = await api.post<DevicesType>(`devices/${id}/unisolate`); return data;
        mutationFn: (id: string) => mockApi.unisolateDevice(id),
        onSuccess: (updatedDevice) => {
            queryClient.invalidateQueries({ queryKey: ['devices'] });
            queryClient.invalidateQueries({ queryKey: ['overview'] });
            toast.success(`${updatedDevice.name} has been unisolated`);
        },
        onError: () => {
            toast.error('Failed to unisolate device. Please try again.');
        },
    });
};

export default useDevices;