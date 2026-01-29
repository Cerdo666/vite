import { useState, useEffect } from "react";
import { getToken, authFetcher } from "../../utils/auth";

interface UserToken {
  username: string;
  role: string;
}

interface Patient {
  username: string;
  name: string;
  birthdate: string; // ISO string
}

export default function PatientForm() {
  const [token] = useState<string | null>(getToken());
  const [patient, setPatient] = useState<Patient | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;

    authFetcher<UserToken>("/api/users/me")
      .then(user => {
        if (user.role !== "patient") {
          throw new Error("Aquest usuari no és un pacient");
        }
        return authFetcher<Patient>(`/api/patients/${user.username}`);
      })
      .then(data => {
        // Convertim birthDate a YYYY-MM-DD
        const dateOnly = data.birthdate.split("T")[0];
        setPatient({ ...data, birthdate: dateOnly });
      })
      .catch(err => setError(err.message));
  }, [token]);

  const handleChange = (field: keyof Patient, value: string) => {
    if (!patient) return;
    setPatient({ ...patient, [field]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patient) return;

    setLoading(true);
    try {
      await authFetcher(`/api/patients/${patient.username}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: patient.name,
          birthDate: patient.birthDate,
        }),
      });
      alert("✅ Dades del pacient actualitzades amb èxit!");
    } catch (err: any) {
      alert("❌ Error actualitzant les dades: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!token) return <p className="text-red-600">⛔ No estàs autenticat</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!patient) return <p>Loading...</p>;

  return (
    <div className="max-w-xl mx-auto mt-10 p-4 border rounded shadow">
      <h2 className="text-xl mb-4 text-center">Editar dades del pacient</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col">
          <label className="mb-1 font-semibold">Nom:</label>
          <input
            type="text"
            value={patient.name}
            onChange={e => handleChange("name", e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 font-semibold">Data de naixement:</label>
          <input
            type="date"
            value={patient.birthdate}
            onChange={e => handleChange("birthdate", e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>

        <button
          type="submit"
          className={`px-4 py-2 rounded text-gren w-full ${
            loading ? "bg-green-300 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
          }`}
          disabled={loading}
        >
          {loading ? "Actualitzant..." : "Actualitzar"}
        </button>
      </form>
    </div>
  );
}