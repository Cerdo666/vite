import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import { getToken, removeToken, getCurrentUser } from "../utils/auth";

export default function Menu() {
  const [loggedIn, setLoggedIn] = useState(!!getToken());
  const [role, setRole] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleStorageChange = () => setLoggedIn(!!getToken());
    window.addEventListener("storage", handleStorageChange);

    async function loadRole() {
      const user = await getCurrentUser();
      setRole(user?.role || null);
    }
    if (loggedIn) loadRole();

    return () => window.removeEventListener("storage", handleStorageChange);
  }, [loggedIn]);

  const handleLogout = () => {
    removeToken();
    setLoggedIn(false);
    setRole(null);
    navigate("/login");
  };

  return (
    <Navbar bg="primary" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/">Clinic Manager</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Mapa Centros</Nav.Link>  // Público
            <Nav.Link as={Link} to="/about">About Us</Nav.Link>  // Público
            {loggedIn && <Nav.Link as={Link} to="/home">Home</Nav.Link>}  // Protegido
            {loggedIn && role === 'patient' && <Nav.Link as={Link} to="/patient">Mis Datos</Nav.Link>}
            {loggedIn && ['admin', 'doctor'].includes(role || '') && <Nav.Link as={Link} to="/patients">Pacientes</Nav.Link>}
          </Nav>
          <Nav>
            {!loggedIn && <Nav.Link as={Link} to="/login">Login</Nav.Link>}
            {loggedIn && <Nav.Link onClick={handleLogout}>Logout</Nav.Link>}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}