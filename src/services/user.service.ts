import { api } from "@/lib/http";
import type { UsersResponse, ToggleUserActiveRequest,CreateUserRequest,UpdateUserRequest, User } from "@/types/user.types";

interface GetUserParams{
    limit?: number;
    cursor?: string|null;
}

export async function getUsers(params:GetUserParams={}){
    const {data} = await api.get<UsersResponse>('/users',{
        params:{
            limit:params.limit ?? 20,
            ...(params.cursor?{cursor: params.cursor}:{})
        }
    })
    return data

}

export async function createSecureServer(payload: CreateUserRequest){
    const {data} = await api.post<{ok:boolean, user:User}>('/users',payload )
    return data;
}

export async function updateUser(id:string, payload:UpdateUserRequest){
    const{data}=await api.patch<{ok:boolean}>(`/users/${id}`,payload)
    return data;
}

export async function toggleUserActive(id:string, payload:ToggleUserActiveRequest){
    const{data}=await api.patch<{ok:boolean}>(`/users/${id}/active`,payload)
    return data;
}
