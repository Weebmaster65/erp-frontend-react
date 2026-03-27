import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, Plus, RefreshCw, Users as UsersIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getUsers } from "@/services/users.service";
import type { User } from "@/types/user.types";

function getRoleLabel(user: User) {
  const roles = user.roles?.length ? user.roles : user.roleIds ?? [];

  if (!roles.length) return "Sin roles";

  return roles
    .map((role) => (typeof role === "string" ? role : role.name))
    .join(", ");
}

function UsersTableSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="h-10 w-full rounded-xl" />
      <Skeleton className="h-10 w-full rounded-xl" />
      <Skeleton className="h-10 w-full rounded-xl" />
      <Skeleton className="h-10 w-full rounded-xl" />
    </div>
  );
}

export function UsersPage() {
  const usersQuery = useQuery({
    queryKey: ["users", { limit: 20 }],
    queryFn: () => getUsers({ limit: 20 }),
  });

  const users = usersQuery.data?.items ?? [];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold">Usuarios</h1>
            <p className="mt-1 text-sm text-slate-500">
              Primera versión con TanStack Query.
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => usersQuery.refetch()}
              disabled={usersQuery.isFetching}
            >
              <RefreshCw className={`mr-2 h-4 w-4 ${usersQuery.isFetching ? "animate-spin" : ""}`} />
              Recargar
            </Button>

            <Button disabled>
              <Plus className="mr-2 h-4 w-4" />
              Nuevo usuario
            </Button>
          </div>
        </div>
      </section>

      <Card className="rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle>Listado</CardTitle>
          <CardDescription>
            Ya usando query cache y refetch controlado.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {usersQuery.isPending ? (
            <UsersTableSkeleton />
          ) : usersQuery.isError ? (
            <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-red-300 bg-red-50 px-6 py-10 text-center">
              <AlertTriangle className="mb-4 h-10 w-10 text-red-600" />
              <h3 className="text-lg font-semibold text-slate-900">
                No se pudo cargar la lista de usuarios
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
                Revisa la conexión con tu backend o la sesión actual.
              </p>
              <Button className="mt-5" variant="outline" onClick={() => usersQuery.refetch()}>
                Intentar de nuevo
              </Button>
            </div>
          ) : users.length === 0 ? (
            <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
              <UsersIcon className="mb-4 h-10 w-10 text-slate-500" />
              <h3 className="text-lg font-semibold text-slate-900">
                No hay usuarios disponibles
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">
                El backend respondió correctamente, pero la colección viene vacía.
              </p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="bg-slate-50">
                    <tr className="border-b text-left">
                      <th className="px-4 py-3">Nombre</th>
                      <th className="px-4 py-3">Email</th>
                      <th className="px-4 py-3">Roles</th>
                      <th className="px-4 py-3">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b">
                        <td className="px-4 py-3 font-medium text-slate-900">{user.name}</td>
                        <td className="px-4 py-3 text-slate-600">{user.email}</td>
                        <td className="px-4 py-3 text-slate-600">{getRoleLabel(user)}</td>
                        <td className="px-4 py-3">
                          <Badge
                            className={
                              user.active
                                ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"
                                : "bg-slate-100 text-slate-600 hover:bg-slate-100"
                            }
                          >
                            {user.active ? "Activo" : "Inactivo"}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}