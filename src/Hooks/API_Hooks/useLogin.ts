import { useMutation } from "@tanstack/react-query";
import { mockApi } from "@/Service/mockApi";
import type { AuthUserType } from "@/store/AuthSlice";
import type { LoginFormType } from "@/schemas/loginSchema";

export type LoginResponseType = {
    token: string,
    user: AuthUserType,
}

const useLogin = ()=>{
    return useMutation<LoginResponseType, Error, LoginFormType>({
        // when the backend is ready: const {data} = await api.post<LoginResponseType>('auth/login', values); return data;
        mutationFn: ({email, password})=> mockApi.login(email, password),
    })
}

export default useLogin
