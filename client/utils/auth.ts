// Guardar/recuperar token
export const getToken = () => localStorage.getItem("access_token");
export const setToken = (token: string) => localStorage.setItem("access_token", token);
export const removeToken = () => localStorage.removeItem("access_token");

// Fetcher para API con JWT
export const authFetcher = <T>(url: string, options?: RequestInit): Promise<T> => {
  const token = getToken();
  if (!token) throw new Error("No autenticado");
  return fetch(url, {
    ...options,
    headers: {
      ...options?.headers,
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  }).then(res => {
    if (!res.ok) throw new Error("Error en la consulta");
    return res.json() as Promise<T>;
  });
};

// Obtener usuario actual
export const getCurrentUser = async (): Promise<{ username: string; role: string } | null> => {
  try {
    return await authFetcher<{ username: string; role: string }>("/api/users/me");
  } catch {
    return null;
  }
};