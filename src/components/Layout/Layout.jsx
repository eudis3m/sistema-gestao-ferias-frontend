// src/components/Layout/Layout.jsx
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div>
      <nav style={{ background: '#f0f0f0', padding: '1rem' }}>
        <ul style={{ display: 'flex', gap: '1rem', listStyle: 'none', margin: 0 }}>
          <li><Link to="/dashboard">Dashboard</Link></li>
          <li><Link to="/leave-requests">Pedidos de Férias</Link></li>
          <li><Link to="/calendar">Calendário</Link></li>
          {user?.role === 'ADMIN' && (
            <li><Link to="/users">Colaboradores</Link></li>
          )}
          <li style={{ marginLeft: 'auto' }}>
            <span>Olá, {user?.name} ({user?.role})</span>
            <button onClick={handleLogout} style={{ marginLeft: '1rem' }}>Sair</button>
          </li>
        </ul>
      </nav>
      <main style={{ padding: '1rem' }}>
        <Outlet /> {/* aqui as páginas filhas são renderizadas */}
      </main>
    </div>
  );
};

export default Layout;