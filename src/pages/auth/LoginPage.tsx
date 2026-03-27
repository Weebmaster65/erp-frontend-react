import { useState } from "react";
import { useNavigate } from "react-router";
import { login } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";

export function LoginPage() {
    const navigate = useNavigate();
    const setSession = useAuthStore((state) => state.setSession);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError('');
        setLoading(true);

        // Basic validation
        if (!email.trim() || !password.trim()) {
            setError('Por favor complete todos los campos');
            setLoading(false);
            return;
        }

        try {
            const response = await login({ email, password });
            setSession(response.accessToken, response.refreshToken);
            navigate('/users', { replace: true });
        } catch (err) {
            // You can handle different error types here
            setError('No fue posible iniciar sesión. Verifique sus credenciales.');
            console.error('Login error:', err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="rounded-2xl bg-white p-8 text-slate-900 shadow-xl max-w-md mx-auto">
            <h1 className="text-2xl font-bold mb-2">
                Iniciar sesión
            </h1>
            <p className="text-slate-600">
                Accede al ERP con React y backend en Node
            </p>
            
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                    <input 
                        type="email"
                        placeholder="Correo electrónico"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                        disabled={loading}
                        required
                    />
                </div>

                <div>
                    <input 
                        type="password"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                        disabled={loading}
                        required
                    />
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
                        {error}
                    </div>
                )}

                <button 
                    type="submit" 
                    disabled={loading} 
                    className="w-full bg-slate-900 hover:bg-slate-800 px-4 py-3 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? 'Ingresando...' : 'Entrar'}
                </button>
            </form>
        </div>
    );
}