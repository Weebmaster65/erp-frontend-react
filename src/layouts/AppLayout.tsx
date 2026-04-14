import { NavLink, Outlet, useNavigate } from "react-router";
import { useAuthStore } from "@/store/auth.store";

export function AppLayout() {
    const navigate = useNavigate()
    const clearSession = useAuthStore((state) => state.clearSession)

    function handleLogout() {
        clearSession()
        navigate('/login', { replace: true })
    }

    return (
        <div className="min-h-screen bg-slate-100">
            <header className="border-b bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                    <div className="font-semibold">
                        ERP con REACT ⚛️
                    </div>
                    <div className="flex items-center gap-4">
                        <NavLink to='/users' className="text-sm font-medium">
                            Usuarios
                        </NavLink>

                        <button onClick={handleLogout} className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white">
                            Salir
                        </button>
                    </div>
                </div>
            </header>
            <main className="mx-auto max-w-7xl px-6 py-8">
                <Outlet />
            </main>
        </div>
    );
}