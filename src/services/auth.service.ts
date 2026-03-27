import { api } from "@/lib/http"
import type { LoginRequest, LoginResponse } from "@/types/auth.types.ts"

export async function login(payload:LoginRequest){
    const {data} = await api.post<LoginResponse>('/auth/login',payload)
    return data
}