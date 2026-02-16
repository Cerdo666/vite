import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, removeToken } from '../utils/auth';
import xtecLogo from '../assets/xtec.svg';

export default function Home() {
  const [user, setUser] = useState<{ username: string; role: string } | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadUser() {
      const data = await getCurrentUser();
      setUser(data);
    }
    loadUser();
  }, []);

  const handleLogout = () => {
    removeToken();
    navigate('/login');
  };

  if (!user) return <p className="text-center mt-5">Loading...</p>;

  return (
    <div className="container text-center mt-5">
      <img src={xtecLogo} alt="xtec.dev Logo" className="mb-4" width="100" />
      <h1>Benvingut, {user.username}!</h1>
      <p>El teu rol: {user.role}</p>
      <button onClick={handleLogout} className="btn btn-danger mt-3">Logout</button>
    </div>
  );
}