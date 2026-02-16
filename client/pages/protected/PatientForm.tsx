import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { getToken, authFetcher } from "../../utils/auth";
import { Alert } from "react-bootstrap";

const schema = yup.object({
  name: yup.string().required("El nom és obligatori").max(100),
  birthdate: yup.string().required("La data és obligatòria"),
});

export default function PatientForm() {
  const [token] = useState(getToken());
  const [patient, setPatient] = useState<any>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (!token) return;

    authFetcher<{ username: string; role: string }>("/api/users/me")
      .then(user => {
        if (user.role !== "patient") throw new Error("Només els pacients poden editar les seves dades");
        return authFetcher(`/api/patients/${user.username}`);
      })
      .then((data: any) => {
        setPatient(data);
        setValue("name", data.name);
        setValue("birthdate", data.birthdate.split("T")[0]);
      })
      .catch(err => setApiError(err.message || "No s'han pogut carregar les dades"));
  }, [token, setValue]);

  const onSubmit = async (data: any) => {
    try {
      await authFetcher(`/api/patients/${patient.username}`, {
        method: "PATCH",
        body: JSON.stringify({
          name: data.name,
          birthDate: data.birthdate,   
        }),
      });
      setSuccess(true);
      setApiError(null);
    } catch (err: any) {
      setApiError(err.message || "Error al actualitzar les dades");
    }
  };

  if (apiError) return <Alert variant="danger" className="mt-5 text-center">{apiError}</Alert>;
  if (!patient) return <div className="text-center mt-5">Carregant dades del pacient...</div>;

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <div className="card shadow">
        <div className="card-header bg-primary text-white text-center">
          <h4>Editar les meves dades</h4>
        </div>
        <div className="card-body">
          {success && <Alert variant="success">Dades actualitzades correctament!</Alert>}

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label className="form-label">Nom complet</label>
              <input {...register("name")} className="form-control" />
              {errors.name && <small className="text-danger">{errors.name.message}</small>}
            </div>

            <div className="mb-3">
              <label className="form-label">Data de naixement</label>
              <input type="date" {...register("birthdate")} className="form-control" />
              {errors.birthdate && <small className="text-danger">{errors.birthdate.message}</small>}
            </div>

            <button type="submit" className="btn btn-success w-100" disabled={isSubmitting}>
              {isSubmitting ? "Actualitzant..." : "Actualitzar dades"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}