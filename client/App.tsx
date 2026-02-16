import { Routes, Route } from "react-router-dom";
import MapPage from "./pages/Map";           // Mapa público (visitor)
import AboutUs from "./pages/AboutUs";
import Login from "./pages/Login";
import Home from "./pages/Home";             // Bienvenida protegida
import UserInfo from "./pages/protected/UserInfo";
import PatientForm from "./pages/protected/PatientForm";
import PatientsList from "./pages/protected/PatientsList"; // Nueva: lista pacientes
import ProtectedRoute from "./components/ProtectedRoute";
import Menu from "./components/Menu";

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Menu />

      <main className="flex-grow-1">
        <Routes>
          {/* Rutas públicas */}
          <Route path="/" element={<MapPage />} />          // Mapa como home principal
          <Route path="/about" element={<AboutUs />} />
          <Route path="/login" element={<Login />} />

          {/* Rutas protegidas */}
          <Route element={<ProtectedRoute />}>
            <Route path="/home" element={<Home />} />       // Bienvenida con logout
            <Route path="/user" element={<UserInfo />} />   // Info token (opcional)
            <Route path="/patient" element={<PatientForm />} />  // Edición paciente
            <Route path="/patients" element={<PatientsList />} />  // Lista/CRUD pacientes
          </Route>
        </Routes>
      </main>

      <footer className="bg-dark text-white text-center py-3 mt-auto">
        <p>XTEC.DEV || CC-BY-SA 4.0</p>
      </footer>
    </div>
  );
}