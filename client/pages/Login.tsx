import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setToken } from "../utils/auth";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const formData = new URLSearchParams();
      formData.append("username", username);
      formData.append("password", password);

      const res = await fetch("/api/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData,
      });

      if (!res.ok) throw new Error("Credenciales inválidas");
      const data = await res.json();
      setToken(data.access_token);
      window.dispatchEvent(new Event("storage")); // Notifica al menú
      navigate("/home"); // Redirige a bienvenida
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5 p-4 bg-white rounded shadow" style={{ maxWidth: "400px" }}>
      <form onSubmit={handleSubmit}>
        {error && <p className="text-danger mb-3">{error}</p>}
        <div className="mb-3">
          <label htmlFor="username" className="form-label font-weight-bold">
            Usuari
          </label>
          <input
            type="text"
            className="form-control"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            minLength={3}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label font-weight-bold">
            Contrasenya
          </label>
          <input
            type="password"
            className="form-control"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
        </div>
        <button type="submit" className="btn btn-success w-100" disabled={loading}>
          {loading ? "Entrant…" : "Iniciar sessió"}
        </button>
      </form>
    </div>
  );
}