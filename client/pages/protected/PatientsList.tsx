import { useState } from "react";
import useSWR from "swr";
import { authFetcher } from "../../utils/auth";
import { Table, Button, Form, Alert, Spinner, Modal } from "react-bootstrap";
import { Pencil, Trash } from "react-bootstrap-icons";   

interface Patient {
  username: string;
  name: string;
  birthdate: string;
}

export default function PatientsList() {
  const { data: patients, mutate, error, isLoading } = useSWR<Patient[]>("/api/patients", authFetcher);

  // Crear
  const [newPatient, setNewPatient] = useState({ username: "", name: "", birthdate: "" });
  const [createError, setCreateError] = useState<string | null>(null);
  const [createSuccess, setCreateSuccess] = useState(false);
  const [creating, setCreating] = useState(false);

  // Editar
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);

  // Eliminar
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [patientToDelete, setPatientToDelete] = useState<string | null>(null);

  // Búsqueda
  const [search, setSearch] = useState("");

  if (error) return <Alert variant="danger" className="mt-5">Error carregant pacients: {error.message}</Alert>;
  if (isLoading) return <div className="text-center mt-5"><Spinner animation="border" /> Carregant pacients...</div>;

  const filtered = (patients || []).filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.username.toLowerCase().includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

  // Crear
  const handleCreate = async () => {
    if (!newPatient.username || !newPatient.name || !newPatient.birthdate) {
      setCreateError("Tots els camps són obligatoris");
      return;
    }

    setCreateError(null);
    setCreateSuccess(false);
    setCreating(true);

    try {
      await authFetcher("/api/patients", {
        method: "POST",
        body: JSON.stringify({
          username: newPatient.username.trim(),
          name: newPatient.name.trim(),
          birthDate: newPatient.birthdate,
        }),
      });

      setCreateSuccess(true);
      setNewPatient({ username: "", name: "", birthdate: "" });
      mutate();
    } catch (err: any) {
      setCreateError(err.message || "Error al crear (username ja existeix?)");
    } finally {
      setCreating(false);
    }
  };

  // Editar
  const openEditModal = (p: Patient) => {
    setEditingPatient({ ...p });
    setShowEditModal(true);
  };

  const handleEdit = async () => {
    if (!editingPatient) return;
    try {
      await authFetcher(`/api/patients/${editingPatient.username}`, {
        method: "PATCH",
        body: JSON.stringify({
          name: editingPatient.name,
          birthDate: editingPatient.birthdate,
        }),
      });
      setShowEditModal(false);
      mutate();
      alert("Pacient actualitzat correctament!");
    } catch (err: any) {
      alert("Error al actualitzar: " + err.message);
    }
  };

  // Eliminar
  const openDeleteModal = (username: string) => {
    setPatientToDelete(username);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    if (!patientToDelete) return;
    try {
      await authFetcher(`/api/patients/${patientToDelete}`, { method: "DELETE" });
      mutate();
      alert("Pacient eliminat correctament!");
    } catch (err: any) {
      alert("Error al eliminar: " + err.message);
    } finally {
      setShowDeleteModal(false);
      setPatientToDelete(null);
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Llistat de Pacients</h1>

      <Form.Group className="mb-3">
        <Form.Control
          placeholder="Cerca per nom o username..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Form.Group>

      <Table striped bordered hover responsive className="shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>Username</th>
            <th>Nom</th>
            <th>Data de Naixement</th>
            <th>Accions</th>
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr>
              <td colSpan={4} className="text-center text-muted py-4">
                No hi ha pacients. Crea'n un!
              </td>
            </tr>
          ) : (
            sorted.map((p) => (
              <tr key={p.username}>
                <td>{p.username}</td>
                <td>{p.name}</td>
                <td>{p.birthdate.split("T")[0]}</td>
                <td>
                  <Button variant="warning" size="sm" className="me-2" onClick={() => openEditModal(p)}>
                    <Pencil />
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => openDeleteModal(p.username)}>
                    <Trash />
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {/* Formulario Crear */}
      <div className="card mt-5 shadow">
        <div className="card-header bg-success text-white">
          <h5 className="mb-0">Crear Nou Pacient</h5>
        </div>
        <div className="card-body">
          {createError && <Alert variant="danger">{createError}</Alert>}
          {createSuccess && <Alert variant="success">Pacient creat correctament!</Alert>}

          <div className="row g-3">
            <div className="col-md-4">
              <Form.Label>Username</Form.Label>
              <Form.Control value={newPatient.username} onChange={(e) => setNewPatient({ ...newPatient, username: e.target.value })} />
            </div>
            <div className="col-md-4">
              <Form.Label>Nom</Form.Label>
              <Form.Control value={newPatient.name} onChange={(e) => setNewPatient({ ...newPatient, name: e.target.value })} />
            </div>
            <div className="col-md-4">
              <Form.Label>Data de naixement</Form.Label>
              <Form.Control type="date" value={newPatient.birthdate} onChange={(e) => setNewPatient({ ...newPatient, birthdate: e.target.value })} />
            </div>
          </div>

          <Button variant="success" className="mt-4 w-100" onClick={handleCreate} disabled={creating}>
            {creating ? "Creant..." : "Crear Pacient"}
          </Button>
        </div>
      </div>

      {/* Modal Editar */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
        <Modal.Header closeButton><Modal.Title>Editar Pacient</Modal.Title></Modal.Header>
        <Modal.Body>
          {editingPatient && (
            <>
              <Form.Group className="mb-3">
                <Form.Label>Nom</Form.Label>
                <Form.Control value={editingPatient.name} onChange={(e) => setEditingPatient({ ...editingPatient, name: e.target.value })} />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Data de naixement</Form.Label>
                <Form.Control type="date" value={editingPatient.birthdate.split("T")[0]} onChange={(e) => setEditingPatient({ ...editingPatient, birthdate: e.target.value })} />
              </Form.Group>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>Cancel·lar</Button>
          <Button variant="primary" onClick={handleEdit}>Guardar</Button>
        </Modal.Footer>
      </Modal>

      {/* Modal Eliminar */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton><Modal.Title>Eliminar Pacient</Modal.Title></Modal.Header>
        <Modal.Body>Segur que vols eliminar aquest pacient?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>Cancel·lar</Button>
          <Button variant="danger" onClick={handleDelete}>Eliminar</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}