import { BrowserRouter,Navigate, Outlet,Route,Routes } from "react-router";
import { AppLayout } from "@/layouts/AppLayout";
import { AuthLayout } from "@/layouts/AuthLayout";
import { LoginPage } from "@/pages/auth/LoginPage";
import { UsersPage } from "@/pages/users/UsersPage";
import { useAuthStore } from "@/store/auth.store";

function ProtectedRoute(){
    const accessToken = useAuthStore((state)=>state.accessToken)
    return accessToken ? <Outlet/>: <Navigate to ='/login' replace/>
}

function PublicOnlyRoute(){
    const accessToken = useAuthStore((state)=>state.accessToken)
    return accessToken ?  <Navigate to ='/users' replace/>:<Outlet/>
}

export function AppRouter(){
    return(
        <BrowserRouter>
            <Routes>
                <Route element={<PublicOnlyRoute/>}>
                <Route element={<AuthLayout/>}/>
                <Route path='/login' element={<LoginPage/>} />
                </Route>
            
                <Route element={<ProtectedRoute/>}>
                <Route element={<AppLayout/>}/>
                <Route path='/' element={<Navigate to ='/users' replace />}/>
                <Route path='/users' element={<UsersPage/>} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}